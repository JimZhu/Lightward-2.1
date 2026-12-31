import UIKit
import WebKit
import CoreLocation
import MapKit
import Security

@main
final class AppDelegate: UIResponder, UIApplicationDelegate {}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession,
               options connectionOptions: UIScene.ConnectionOptions) {
        guard let scene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: scene)
        window.rootViewController = MapController()
        window.makeKeyAndVisible()
        self.window = window
    }
}

// UIKit tracks division changes when the query is made during layout.
final class MapSurface: UIView {
    var update: (([String: Any]) -> Void)?

    override func layoutSubviews() {
        super.layoutSubviews()
        var safe = safeAreaLayoutGuide.layoutFrame
        var fold = CGRect.zero
        var sideBar = false
        var cameraBottom: CGFloat = 0
        var reservedTop: CGFloat = 0
        var reservedBottom: CGFloat = 0
        if #available(iOS 27.1, *) {
            fold = reservedRegions(kind: .division).first?.frame ?? .zero
            let edge = traitCollection.verticalBarEdge
            sideBar = edge == (effectiveUserInterfaceLayoutDirection == .rightToLeft ? .leading : .trailing)
            if sideBar, let scene = window?.windowScene, let status = scene.statusBarManager?.statusBarFrame {
                let frame = convert(status, from: scene.coordinateSpace).intersection(bounds)
                if !frame.isEmpty && frame.maxX > bounds.maxX - 64 {
                    reservedTop = frame.maxY
                }
            }
            // The camera and the vertical status bar can end at different heights.
            // Keep the map edge to edge and constrain only the controls nearby.
            let occlusions = reservedRegions(kind: .occlusion)
            for area in occlusions where area.frame.intersects(bounds) && area.frame.midY < bounds.midY {
                cameraBottom = max(cameraBottom, area.frame.maxY)
            }
            var rightInset = bounds.maxX - safe.maxX
            for area in occlusions where sideBar && area.frame.minX >= bounds.maxX - 80 {
                let rect = area.frame
                rightInset = max(rightInset, bounds.maxX - rect.minX)
                if rect.midY < bounds.midY {
                    reservedTop = max(reservedTop, rect.maxY)
                } else {
                    reservedBottom = max(reservedBottom, bounds.maxY - rect.minY)
                }
            }
            safe.size.width = max(0, bounds.maxX - rightInset - safe.minX)
            for area in occlusions where area.frame.intersects(safe) {
                let rect = area.frame
                if rect.midY < bounds.midY {
                    safe = safe.divided(atDistance: max(0, rect.maxY - safe.minY), from: .minYEdge).remainder
                } else {
                    safe.size.height = max(0, rect.minY - safe.minY)
                }
            }
        }
        update?(["w": bounds.width, "h": bounds.height, "top": safe.minY,
                 "cameraBottom": cameraBottom,
                 "sideBar": sideBar, "reservedTop": reservedTop, "reservedBottom": reservedBottom,
                 "left": safe.minX, "bottom": bounds.height - safe.maxY, "right": bounds.width - safe.maxX,
                 "regular": traitCollection.horizontalSizeClass == .regular,
                 "x": fold.minX, "y": fold.minY, "fw": fold.width, "fh": fold.height,
                 "reduce": UIAccessibility.isReduceMotionEnabled,
                 "solid": UIAccessibility.isReduceTransparencyEnabled])
    }
}

// Local files can taint a canvas. Expose only the bundled JPEGs used by route cards.
final class RoutePhoto: NSObject, WKScriptMessageHandlerWithReply {
    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.webView?.url?.isFileURL == true,
              let name = message.body as? String, name.hasSuffix(".jpg"), !name.contains("/"),
              let file = Bundle.main.url(forResource: name, withExtension: nil, subdirectory: "Web/assets"),
              let data = try? Data(contentsOf: file) else {
            replyHandler(nil, nil)
            return
        }
        replyHandler("data:image/jpeg;base64," + data.base64EncodedString(), nil)
    }
}

final class AssistantBridge: NSObject, WKScriptMessageHandlerWithReply, URLSessionTaskDelegate {
    enum Service: String { case muse, doubao }
    private let service: Service
    private var isSearch: Bool { service == .doubao }
    private var provider: String { isSearch ? "火山方舟" : "Meta" }
    init(_ service: Service) { self.service = service }
    weak var presenter: UIViewController?
    private var busy = false
    private var item: [String: Any] {
        [kSecClass as String: kSecClassGenericPassword,
         kSecAttrService as String: Bundle.main.bundleIdentifier! + "." + service.rawValue,
         kSecAttrAccount as String: isSearch ? "Ark API" : "Meta Model API"]
    }

    private func readKey() -> String? {
        var query = item
        query[kSecReturnData as String] = true
        var value: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &value) == errSecSuccess,
              let data = value as? Data else { return nil }
        return String(data: data, encoding: .utf8)
    }

    private func saveKey(_ key: String) -> Bool {
        let attributes: [String: Any] = [kSecValueData as String: Data(key.utf8),
            kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly]
        let status = SecItemUpdate(item as CFDictionary, attributes as CFDictionary)
        if status == errSecItemNotFound {
            return SecItemAdd(item.merging(attributes) { _, new in new } as CFDictionary, nil) == errSecSuccess
        }
        return status == errSecSuccess
    }

    @MainActor private func configure(_ reply: @escaping (Any?, String?) -> Void) {
        guard let presenter, presenter.presentedViewController == nil else {
            reply(nil, "请先关闭其他弹窗。")
            return
        }
        let saved = readKey() != nil
        let alert = UIAlertController(title: isSearch ? "豆包 · 地点搜索" : "Meta · Muse Spark 1.3",
            message: isSearch
                ? "输入火山方舟 API 密钥，仅保存在本机钥匙串。搜索时将问题和内置点位简表发给火山方舟，候选地名由苹果地图查询。可能产生 API 费用。"
                : "输入 Meta Model API 密钥，仅保存在本机钥匙串。问一问会向 Meta 发送问题和当前点位资料（含坐标），并可能产生 API 费用。",
            preferredStyle: .alert)
        alert.addTextField { field in
            field.placeholder = saved ? "输入新密钥" : self.provider + " API Key"
            field.isSecureTextEntry = true
            field.autocorrectionType = .no
            field.autocapitalizationType = .none
        }
        alert.addAction(UIAlertAction(title: "取消", style: .cancel) { _ in reply(saved, nil) })
        if saved {
            alert.addAction(UIAlertAction(title: "删除密钥", style: .destructive) { _ in
                let ok = SecItemDelete(self.item as CFDictionary) == errSecSuccess
                reply(!ok, ok ? nil : "删除失败。")
            })
        }
        alert.addAction(UIAlertAction(title: "保存", style: .default) { [weak alert] _ in
            guard let key = alert?.textFields?.first?.text?.trimmingCharacters(in: .whitespacesAndNewlines),
                  !key.isEmpty, key.utf8.allSatisfy({ (33...126).contains($0) }) else {
                reply(nil, "请输入完整的 " + self.provider + " API 密钥。")
                return
            }
            let ok = self.saveKey(key)
            reply(ok, ok ? nil : "无法写入本机钥匙串。")
        })
        presenter.present(alert, animated: true)
    }

    func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
                    newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
        completionHandler(nil)
    }

    @MainActor func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage,
                                         replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.webView?.url?.isFileURL == true,
              let body = message.body as? [String: Any] else { replyHandler(nil, "来源无效。"); return }
        if body["action"] as? String == "configure" { configure(replyHandler); return }
        if body["action"] as? String == "status" { replyHandler(readKey() != nil, nil); return }
        if isSearch, body["action"] as? String == "places" {
            guard let query = body["query"] as? String, !query.isEmpty, query.count <= 180 else {
                replyHandler(nil, "地名格式错误。"); return
            }
            Task { @MainActor in
                let request = MKLocalSearch.Request()
                request.naturalLanguageQuery = query
                do {
                    let response = try await MKLocalSearch(request: request).start()
                    let places: [[String: Any]] = response.mapItems.prefix(5).compactMap { item in
                        let coordinate: CLLocationCoordinate2D
                        let address: String?
                        if #available(iOS 26.0, *) {
                            coordinate = item.location.coordinate
                            address = item.address?.fullAddress
                        } else {
                            coordinate = item.placemark.coordinate
                            address = item.placemark.title
                        }
                        guard let name = item.name, !name.isEmpty,
                              CLLocationCoordinate2DIsValid(coordinate) else { return nil }
                        return ["name": name, "address": address ?? "",
                                "lat": coordinate.latitude, "lng": coordinate.longitude]
                    }
                    replyHandler(places, nil)
                } catch {
                    replyHandler([], nil)
                }
            }
            return
        }
        guard let key = readKey() else { replyHandler(["missingKey": true], nil); return }
        guard !busy else { replyHandler(nil, provider + " 正在回答，请稍后再试。"); return }
        guard let input = body["input"] as? String, input.utf8.count <= 100000,
              let instructions = body["instructions"] as? String, instructions.utf8.count <= 5000 else {
            replyHandler(nil, "问题内容过长。"); return
        }
        let endpoint = isSearch ? "https://ark.cn-beijing.volces.com/api/v3/responses" : "https://api.meta.ai/v1/responses"
        var request = URLRequest(url: URL(string: endpoint)!, timeoutInterval: 60)
        request.httpMethod = "POST"
        request.setValue("Bearer " + key, forHTTPHeaderField: "Authorization")
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        var parameters: [String: Any] = [
            "tools": [["type": "web_search"]], "store": false, "max_output_tokens": 2500
        ]
        if isSearch {
            parameters["model"] = "doubao-seed-2-1-pro-260915"
            parameters["thinking"] = ["type": "disabled"]
            parameters["input"] = [["role":"system", "content":instructions], ["role":"user", "content":input]]
        } else {
            parameters["model"] = "muse-spark-1.3"
            parameters["instructions"] = instructions
            parameters["input"] = input
        }
        request.httpBody = try? JSONSerialization.data(withJSONObject: parameters)
        busy = true
        Task { @MainActor in
            let session = URLSession(configuration: .ephemeral)
            defer { session.finishTasksAndInvalidate(); busy = false }
            do {
                let (data, response) = try await session.data(for: request, delegate: self)
                let status = (response as? HTTPURLResponse)?.statusCode ?? 0
                guard status == 200 else { replyHandler(["status": status], nil); return }
                let payload = try JSONSerialization.jsonObject(with: data)
                replyHandler(["status": status, "payload": payload], nil)
            } catch {
                replyHandler(nil, "未能连接 " + provider + "，请检查网络后重试。")
            }
        }
    }
}

final class MapController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler, CLLocationManagerDelegate {
    private let browser = MapBrowser(frame: .zero, configuration: WKWebViewConfiguration())
    private let appleMap = AppleMap()
    private let location = CLLocationManager()
    private var wantsLocation = false
    private var waitingForFix = false
    private var fixTimeout: Task<Void, Never>?
    private var bestFix: CLLocation?
    private var refining = false
    private var ready = false
    private var previous: NSDictionary?
    private let entry = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web")!

    override func loadView() {
        let surface = MapSurface()
        surface.update = { [weak self] data in
            guard let self, self.ready, self.previous != data as NSDictionary else { return }
            self.previous = data as NSDictionary
            self.send("viewport", data)
        }
        view = surface
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        browser.frame = view.bounds
        browser.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        browser.scrollView.contentInsetAdjustmentBehavior = .never
        browser.scrollView.bounces = false
        browser.navigationDelegate = self
        browser.uiDelegate = self
        if #unavailable(iOS 18.4) {
            browser.configuration.userContentController.addUserScript(WKUserScript(
                source: "window.legacyAppleMaps = true;", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        browser.configuration.userContentController.add(self, name: "storm")
        appleMap.browser = browser
        appleMap.event = { [weak self] event, data in self?.send(event, data) }
        appleMap.onMapChange = { [weak self] in self?.resumeLocation() }
        appleMap.onLocation = { [weak self] fix in self?.receive(fix) }
        appleMap.onLocationError = { [weak self] error in self?.handleLocationError(error) }
        browser.configuration.userContentController.addScriptMessageHandler(appleMap, contentWorld: .page, name: "appleMap")
        for service in [AssistantBridge.Service.muse, .doubao] {
            let bridge = AssistantBridge(service)
            bridge.presenter = self
            browser.configuration.userContentController.addScriptMessageHandler(bridge, contentWorld: .page, name: service.rawValue)
        }
        browser.configuration.userContentController.addScriptMessageHandler(RoutePhoto(), contentWorld: .page, name: "routePhoto")
        view.addSubview(browser)
        location.delegate = self
        location.desiredAccuracy = kCLLocationAccuracyBest
        location.distanceFilter = kCLDistanceFilterNone
        browser.loadFileURL(entry, allowingReadAccessTo: entry.deletingLastPathComponent())
        NotificationCenter.default.addObserver(self, selector: #selector(refreshLayout),
            name: UIAccessibility.reduceMotionStatusDidChangeNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(refreshLayout),
            name: UIAccessibility.reduceTransparencyStatusDidChangeNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(pauseLocation),
            name: UIApplication.didEnterBackgroundNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(resumeLocation),
            name: UIApplication.didBecomeActiveNotification, object: nil)
    }

    @objc private func refreshLayout() { view.setNeedsLayout() }

    private func send(_ event: String, _ data: [String: Any]) {
        browser.callAsyncJavaScript("window.stormEvent(event, data)", arguments: ["event": event, "data": data],
                                    in: nil, in: .page, completionHandler: nil)
    }

    func webView(_ webView: WKWebView, didStartProvisionalNavigation navigation: WKNavigation!) {
        ready = false
        appleMap.hide()
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        previous = nil
        ready = true
        refreshLayout()
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        wantsLocation = false
        pauseLocation()
        appleMap.hide()
        ready = false
        webView.reload()
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = action.request.url
        if url?.isFileURL == true && url?.path == entry.path {
            decisionHandler(.allow)
            return
        }
        decisionHandler(.cancel)
        if let url, url.scheme == "https", action.navigationType == .linkActivated {
            UIApplication.shared.open(url)
        }
    }

    func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                 initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping () -> Void) {
        let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "好", style: .default) { _ in completionHandler() })
        present(alert, animated: true)
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.frameInfo.isMainFrame, browser.url?.isFileURL == true,
              let body = message.body as? [String: String] else { return }
        switch body["action"] {
        case "ready":
            ready = true
            previous = nil
            refreshLayout()
        case "locate":
            wantsLocation = true
            waitingForFix = true
            startLocation()
        case "openRoute":
            guard let raw = body["url"], let url = URL(string: raw), url.scheme == "https",
                  ["maps.apple.com", "www.google.com", "uri.amap.com"].contains(url.host ?? "") else { return }
            if url.host == "uri.amap.com", let rawApp = body["amap"], let app = URL(string: rawApp),
               app.scheme == "iosamap", app.host == "path" {
                UIApplication.shared.open(app) { opened in
                    if !opened { UIApplication.shared.open(url) }
                }
            } else {
                UIApplication.shared.open(url)
            }
        case "shareRouteLink":
            guard let text = body["text"], !text.isEmpty else { return }
            share(text)
        case "share":
            guard let raw = body["png"], let data = Data(base64Encoded: raw),
                  let image = UIImage(data: data) else { return }
            share(image)
        default: break
        }
    }

    private func share(_ item: Any) {
        guard presentedViewController == nil else { return }
        let sheet = UIActivityViewController(activityItems: [item], applicationActivities: nil)
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX,
            y: view.bounds.midY, width: 1, height: 1)
        present(sheet, animated: true)
    }

    @objc private func pauseLocation() {
        fixTimeout?.cancel()
        bestFix = nil
        appleMap.showsUserLocation = false
        location.stopUpdatingLocation()
    }

    @objc private func resumeLocation() {
        if wantsLocation && UIApplication.shared.applicationState == .active { startLocation() }
    }

    private func startLocation() {
        fixTimeout?.cancel()
        bestFix = nil
        switch location.authorizationStatus {
        case .notDetermined:
            location.requestWhenInUseAuthorization()
        case .authorizedAlways, .authorizedWhenInUse:
            // Use the same source for the visible blue dot and the camera.
            location.stopUpdatingLocation()
            refining = waitingForFix && location.accuracyAuthorization == .fullAccuracy
            if appleMap.isVisible {
                // A stationary device may not emit another update on a repeat tap.
                if refining, let fix = appleMap.userLocation, abs(fix.timestamp.timeIntervalSinceNow) > 3 {
                    appleMap.showsUserLocation = false
                }
                appleMap.showsUserLocation = true
                if waitingForFix, let fix = appleMap.userLocation { receive(fix) }
            } else {
                location.startUpdatingLocation()
            }
            guard waitingForFix else { return }
            fixTimeout = Task { @MainActor [weak self] in
                try? await Task.sleep(for: .seconds(4))
                guard !Task.isCancelled, self?.waitingForFix == true else { return }
                self?.refining = false
                if let fix = self?.bestFix {
                    self?.publish(fix)
                    return
                }
                try? await Task.sleep(for: .seconds(14))
                guard !Task.isCancelled, let self, self.waitingForFix else { return }
                self.locationError("暂时没有收到位置。请到信号较好的地方再点一次定位。")
            }
        case .denied, .restricted:
            locationError("请在“设置 → 隐私与安全性 → 定位服务”中开启定位，并允许 Lightward 在使用 App 时访问位置。", permission: true)
        @unknown default:
            locationError("暂时无法获取位置，请稍后重试。")
        }
    }

    private func receive(_ fix: CLLocation) {
        guard wantsLocation, UIApplication.shared.applicationState == .active,
              CLLocationCoordinate2DIsValid(fix.coordinate), fix.horizontalAccuracy >= 0 else { return }
        let precise = location.accuracyAuthorization == .fullAccuracy
        let age = abs(fix.timestamp.timeIntervalSinceNow)
        guard !precise || age <= (waitingForFix ? 3 : 10) else { return }
        // Give GPS a short chance to improve the initial network estimate.
        if refining && fix.horizontalAccuracy > 15 {
            if fix.horizontalAccuracy <= (bestFix?.horizontalAccuracy ?? .infinity) { bestFix = fix }
            return
        }
        publish(fix)
    }

    private func publish(_ fix: CLLocation) {
        fixTimeout?.cancel()
        bestFix = nil
        refining = false
        let center = waitingForFix
        waitingForFix = false
        send("position", ["lat": fix.coordinate.latitude, "lng": fix.coordinate.longitude,
                          "accuracy": fix.horizontalAccuracy, "center": center])
    }

    private func locationError(_ message: String, permission: Bool = false) {
        pauseLocation()
        let showAlert = waitingForFix
        wantsLocation = false
        waitingForFix = false
        send("locationError", ["permission": permission, "message": message])
        guard showAlert, presentedViewController == nil else { return }
        let alert = UIAlertController(title: "无法定位", message: message, preferredStyle: .alert)
        alert.addAction(UIAlertAction(title: "关闭", style: .cancel))
        if permission, let url = URL(string: UIApplication.openSettingsURLString) {
            alert.addAction(UIAlertAction(title: "打开设置", style: .default) { [weak self] _ in
                self?.wantsLocation = true
                self?.waitingForFix = true
                UIApplication.shared.open(url)
            })
        }
        present(alert, animated: true)
    }

    func locationManagerDidChangeAuthorization(_ manager: CLLocationManager) {
        resumeLocation()
    }

    func locationManager(_ manager: CLLocationManager, didUpdateLocations locations: [CLLocation]) {
        guard !appleMap.isVisible, let fix = locations.last else { return }
        receive(fix)
    }

    func locationManager(_ manager: CLLocationManager, didFailWithError error: Error) {
        if !appleMap.isVisible { handleLocationError(error) }
    }

    private func handleLocationError(_ error: Error) {
        guard wantsLocation, UIApplication.shared.applicationState == .active else { return }
        switch (error as? CLError)?.code {
        case .locationUnknown: break // Core Location retries transient failures.
        case .denied: locationError("请检查系统定位服务和 Lightward 的定位权限。", permission: true)
        case .network: locationError("定位网络连接失败，请检查网络后重试。")
        default: locationError("暂时无法获取位置，请稍后重试。")
        }
    }
}
