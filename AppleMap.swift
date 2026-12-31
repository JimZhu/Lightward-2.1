import MapKit
import WebKit

// The existing panels live in WebKit. Only their visible rectangles should
// intercept touches when the underlying map is native.
final class MapBrowser: WKWebView {
    // Store relative bounds so UIKit can hit-test during a fold/resize,
    // before WebKit has sent its next layout.
    private var controlRects: [CGRect]?

    func setControls(_ boxes: [[Double]], viewport: [Double]) {
        guard viewport.count == 2, viewport[0] > 0, viewport[1] > 0 else { return }
        controlRects = boxes.compactMap {
            guard $0.count == 4, $0[2] > 0, $0[3] > 0 else { return nil }
            return CGRect(x: $0[0] / viewport[0], y: $0[1] / viewport[1],
                          width: $0[2] / viewport[0], height: $0[3] / viewport[1])
        }
    }

    func clearControls() { controlRects = nil }

    override func point(inside point: CGPoint, with event: UIEvent?) -> Bool {
        guard super.point(inside: point, with: event) else { return false }
        guard let controlRects else { return true }
        let relative = CGPoint(x: (point.x - bounds.minX) / bounds.width,
                               y: (point.y - bounds.minY) / bounds.height)
        return controlRects.contains { $0.contains(relative) }
    }
}

private final class MapPin: MKPointAnnotation {
    let id: String
    let category: String
    let prominent: Bool

    init(id: String, name: String, point: CLLocationCoordinate2D, category: String, prominent: Bool) {
        self.id = id
        self.category = category
        self.prominent = prominent
        super.init()
        coordinate = point
        title = name
    }
}

@MainActor
final class AppleMap: NSObject, WKScriptMessageHandlerWithReply, MKMapViewDelegate, UIGestureRecognizerDelegate {
    weak var browser: MapBrowser?
    var event: ((String, [String: Any]) -> Void)?
    var onMapChange: (() -> Void)?
    var onLocation: ((CLLocation) -> Void)?
    var onLocationError: ((Error) -> Void)?
    private var map: MKMapView?
    var isVisible: Bool { map != nil }
    var showsUserLocation: Bool {
        get { map?.showsUserLocation == true }
        set { map?.showsUserLocation = newValue }
    }
    var userLocation: CLLocation? { map?.userLocation.location }
    private var pins: [String: MapPin] = [:]
    private var line: MKPolyline?
    private var inset = UIEdgeInsets.zero
    private var focus: CGPoint {
        guard let map else { return .zero }
        let rect = map.bounds.inset(by: inset)
        return CGPoint(x: rect.midX, y: rect.midY)
    }

    func hide() {
        guard let map else { return }
        browser?.clearControls()
        map.delegate = nil
        map.showsUserLocation = false
        map.removeFromSuperview()
        self.map = nil
        pins.removeAll()
        line = nil
        inset = .zero
        onMapChange?()
    }

    private func configure(_ view: MKMapView, layer: String?) {
        if layer == "satellite" {
            view.preferredConfiguration = MKHybridMapConfiguration(elevationStyle: .flat)
        } else {
            view.preferredConfiguration = MKStandardMapConfiguration(elevationStyle: .flat)
        }
    }

    private func show(in browser: MapBrowser, on surface: UIView, layer: String?) {
        let view = MKMapView(frame: surface.bounds)
        view.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        configure(view, layer: layer)
        view.isPitchEnabled = false
        view.isRotateEnabled = false
        view.showsCompass = false
        view.delegate = self
        let tap = UITapGestureRecognizer(target: self, action: #selector(tapped(_:)))
        tap.cancelsTouchesInView = false
        tap.delegate = self
        view.addGestureRecognizer(tap)
        browser.isOpaque = false
        browser.backgroundColor = .clear
        browser.scrollView.backgroundColor = .clear
        browser.underPageBackgroundColor = .clear
        surface.insertSubview(view, belowSubview: browser)
        map = view
        view.layoutIfNeeded()
        onMapChange?()
    }

    private func point(_ data: [String: Any]) -> CLLocationCoordinate2D? {
        guard let lat = data["lat"] as? Double, let lng = data["lng"] as? Double else { return nil }
        let coord = CLLocationCoordinate2D(latitude: lat, longitude: lng)
        return CLLocationCoordinate2DIsValid(coord) ? coord : nil
    }

    private func camera(_ view: MKMapView) -> [String: Double] {
        let center = view.convert(focus, toCoordinateFrom: view)
        let width = max(1, view.visibleMapRect.width)
        let zoom = log2(MKMapRect.world.width * max(1, view.bounds.width) / (512 * width))
        return ["lat": center.latitude, "lng": center.longitude, "zoom": max(0, min(20, zoom))]
    }

    // Match MapLibre's 512-point zoom convention at the unobscured map center.
    private func move(_ view: MKMapView, to center: CLLocationCoordinate2D, zoom: Double, animated: Bool,
                      offsetX: CGFloat = 0) {
        let scale = MKMapRect.world.width / (512 * pow(2, min(20, max(0, zoom))))
        let p = MKMapPoint(center)
        let rect = MKMapRect(x: p.x - (focus.x + offsetX) * scale, y: p.y - focus.y * scale,
                             width: view.bounds.width * scale, height: view.bounds.height * scale)
        view.setVisibleMapRect(rect, animated: animated && !UIAccessibility.isReduceMotionEnabled)
    }

    private func updateLayout(_ view: MKMapView, _ body: [String: Any]) {
        if let boxes = body["controls"] as? [[Double]], let viewport = body["viewport"] as? [Double] {
            browser?.setControls(boxes, viewport: viewport)
        }
        guard let values = body["padding"] as? [Double], values.count == 4 else { return }
        let next = UIEdgeInsets(top: values[0], left: values[1], bottom: values[2], right: values[3])
        guard next != inset else { return }
        let old = camera(view)
        inset = next
        // Keep Apple's attribution in the visible map, clear of the sheet and rail.
        var margins = next
        margins.bottom = min(next.bottom, max(0, view.bounds.height - next.top - 160))
        view.layoutMargins = margins
        if body["action"] as? String != "show", let center = point(old), let zoom = old["zoom"] {
            move(view, to: center, zoom: zoom, animated: true)
        }
    }

    private func draw(_ view: MKMapView, _ body: [String: Any]) {
        guard let items = body["pins"] as? [[String: Any]] else { return }
        var keep = Set<String>()
        for item in items {
            guard let id = item["id"] as? String, let p = point(item),
                  let name = item["name"] as? String, let category = item["category"] as? String else { continue }
            let active = item["active"] as? Bool == true
            keep.insert(id)
            if let old = pins[id] {
                if old.prominent == active, old.title == name, old.category == category {
                    if old.coordinate.latitude != p.latitude || old.coordinate.longitude != p.longitude { old.coordinate = p }
                    continue
                }
                view.removeAnnotation(old)
            }
            let pin = MapPin(id: id, name: name, point: p, category: category, prominent: active)
            pins[id] = pin
            view.addAnnotation(pin)
        }
        for id in Set(pins.keys).subtracting(keep) {
            if let pin = pins.removeValue(forKey: id) { view.removeAnnotation(pin) }
        }
        if let line { view.removeOverlay(line); self.line = nil }
        let points = (body["route"] as? [[String: Any]] ?? []).compactMap(point)
        if points.count > 1 {
            let path = MKPolyline(coordinates: points, count: points.count)
            line = path
            view.addOverlay(path, level: .aboveRoads)
        }
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard let browser, let surface = browser.superview, message.webView === browser,
              message.frameInfo.isMainFrame, browser.url?.isFileURL == true,
              let body = message.body as? [String: Any], let action = body["action"] as? String else {
            replyHandler(nil, "地图请求无效。"); return
        }
        let layer = body["layer"] as? String
        if action == "show", map == nil { show(in: browser, on: surface, layer: layer) }
        guard let view = map else { replyHandler(false, nil); return }
        let animated = body["animated"] as? Bool == true
        switch action {
        case "hide":
            let result = camera(view)
            hide()
            replyHandler(result, nil)
            return
        case "style": configure(view, layer: layer)
        case "layout": updateLayout(view, body)
        case "draw": draw(view, body)
        case "show", "move":
            if action == "show" { updateLayout(view, body); draw(view, body) }
            if let center = point(body), let zoom = body["zoom"] as? Double {
                move(view, to: center, zoom: zoom, animated: animated, offsetX: body["offsetX"] as? Double ?? 0)
            }
        case "zoom":
            let current = camera(view)
            if let center = point(current), let zoom = current["zoom"], let step = body["step"] as? Double {
                move(view, to: center, zoom: zoom + step, animated: true)
            }
        case "fit":
            let coords = (body["points"] as? [[String: Any]] ?? []).compactMap(point)
            if let first = coords.first {
                let start = MKMapPoint(first)
                let bounds = coords.reduce(MKMapRect(origin: start, size: MKMapSize(width: 1, height: 1))) {
                    $0.union(MKMapRect(origin: MKMapPoint($1), size: MKMapSize(width: 1, height: 1)))
                }
                var edges = inset
                if let pad = body["extra"] as? [Double], pad.count == 4 {
                    edges.top += pad[0]; edges.left += pad[1]; edges.bottom += pad[2]; edges.right += pad[3]
                }
                view.setVisibleMapRect(bounds, edgePadding: edges, animated: animated && !UIAccessibility.isReduceMotionEnabled)
            }
        default: replyHandler(nil, "未知地图操作。"); return
        }
        replyHandler(true, nil)
    }

    func mapView(_ mapView: MKMapView, didUpdate userLocation: MKUserLocation) {
        guard mapView === map, mapView.showsUserLocation, let fix = userLocation.location else { return }
        onLocation?(fix)
    }

    func mapView(_ mapView: MKMapView, didFailToLocateUserWithError error: Error) {
        guard mapView === map, mapView.showsUserLocation else { return }
        onLocationError?(error)
    }

    func mapView(_ mapView: MKMapView, regionDidChangeAnimated animated: Bool) {
        guard mapView === map else { return }
        event?("appleCamera", camera(mapView))
    }

    func mapView(_ mapView: MKMapView, regionWillChangeAnimated animated: Bool) {
        if mapView.gestureRecognizers?.contains(where: { $0.state == .began || $0.state == .changed }) == true {
            event?("applePan", [:])
        }
    }

    func gestureRecognizer(_ gestureRecognizer: UIGestureRecognizer,
                           shouldRecognizeSimultaneouslyWith otherGestureRecognizer: UIGestureRecognizer) -> Bool {
        true
    }

    func mapView(_ mapView: MKMapView, viewFor annotation: MKAnnotation) -> MKAnnotationView? {
        guard let pin = annotation as? MapPin else { return nil }
        let view = mapView.dequeueReusableAnnotationView(withIdentifier: "spot")
            ?? MKAnnotationView(annotation: pin, reuseIdentifier: "spot")
        view.annotation = pin
        let size: CGFloat = pin.prominent ? 24 : 18
        view.bounds = CGRect(x: 0, y: 0, width: size, height: size)
        let colors: [String: UIColor] = ["landscape": .systemGreen, "urban": .systemIndigo,
            "coast": .systemBlue, "desert": .systemOrange, "search": .systemRed]
        view.backgroundColor = colors[pin.category] ?? .systemBlue
        view.layer.cornerRadius = size / 2
        view.layer.borderColor = UIColor.white.cgColor
        view.layer.borderWidth = pin.prominent ? 3 : 2
        view.layer.shadowOpacity = 0.25
        view.layer.shadowOffset = CGSize(width: 0, height: 2)
        view.layer.shadowRadius = 3
        view.displayPriority = pin.prominent ? .required : .defaultHigh
        view.canShowCallout = pin.category == "search"
        view.accessibilityLabel = pin.title
        return view
    }

    func mapView(_ mapView: MKMapView, didSelect view: MKAnnotationView) {
        guard let pin = view.annotation as? MapPin, pin.category != "search" else { return }
        mapView.deselectAnnotation(pin, animated: false)
        event?("appleSpot", ["id": pin.id])
    }

    func mapView(_ mapView: MKMapView, rendererFor overlay: MKOverlay) -> MKOverlayRenderer {
        guard let path = overlay as? MKPolyline else { return MKOverlayRenderer(overlay: overlay) }
        let renderer = MKPolylineRenderer(polyline: path)
        renderer.strokeColor = .label
        renderer.lineWidth = 2
        return renderer
    }

    @objc private func tapped(_ recognizer: UITapGestureRecognizer) {
        guard let map else { return }
        let tap = recognizer.location(in: map)
        event?("appleTap", [:])
        guard let line, let renderer = map.renderer(for: line) as? MKPolylineRenderer,
              let path = renderer.path else { return }
        for pin in pins.values {
            if let view = map.view(for: pin), view.bounds.insetBy(dx: -5, dy: -5).contains(view.convert(tap, from: map)) { return }
        }
        let point = renderer.point(for: MKMapPoint(map.convert(tap, toCoordinateFrom: map)))
        let width = 22 * map.visibleMapRect.width / max(map.bounds.width, 1)
        if path.copy(strokingWithWidth: width, lineCap: .round, lineJoin: .round, miterLimit: 1).contains(point) {
            event?("appleRoute", [:])
        }
    }
}
