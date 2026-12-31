// MapKit owns gestures, pins and camera while active. The web layer keeps
// ownership of the catalog, routes, dialogs and folding layout.
const AppleLayer = (() => {
  const bridge = window.webkit?.messageHandlers?.appleMap;
  let active = false, switching = false, camera = null;
  let pendingFlight = null;
  let padding = [0, 0, 0, 0];
  let panel = null, movingPanel = null;
  let lastLayout = "", lastScene = "", pending = 0;
  const edges = p => [p.top, p.left, p.bottom, p.right];
  const coordinate = ({lat,lng}) => ({lat,lng});
  const controlSelector = [
    ".topbar", ".search-popover", ".map-layer-switch", ".route-switcher", ".collection-map-filter",
    ".action-rail", "#panel-toggle", "#panel-restore", "#panel-divider"
  ].join(",");

  function geometry() {
    const controls = [];
    if (document.querySelector("dialog[open]")) {
      controls.push([0, 0, root.clientWidth, root.clientHeight]);
    } else {
      // Animated offsetHeight can still be the previous stop. Protect the
      // destination and the area swept by the sheet until it settles.
      for (const box of [panel, movingPanel]) {
        if (box) controls.push([box.x, box.y, box.w, box.h]);
      }
      for (const el of document.querySelectorAll(controlSelector)) {
        if (el.inert || el.hidden || getComputedStyle(el).visibility !== "visible") continue;
        const r = el.getBoundingClientRect();
        if (r.width && r.height) controls.push([r.x, r.y, r.width, r.height]);
      }
    }
    const vv = window.visualViewport;
    if (vv.offsetLeft || vv.offsetTop) {
      for (const box of controls) {
        box[0] -= vv.offsetLeft;
        box[1] -= vv.offsetTop;
      }
    }
    return {controls, padding, viewport:[root.clientWidth, root.clientHeight]};
  }

  function scene() {
    const route = activeRouteSpots();
    const selected = new Set(route.map(spot => spot.id));
    const pins = filteredSpots().map(({id, name, category, lat, lng}) => ({
      id, name, category, lat, lng, active:id === state.activeId || selected.has(id)
    }));
    if (searchMarker) pins.push({id:"@search", name:searchMarker.getElement().textContent,
      category:"search", active:true, ...coordinate(searchMarker.getLngLat())});
    return {pins, route:userData.settings.showRouteLines === false ? [] : route.map(coordinate)};
  }

  function post(action, body) {
    if (!active || switching) return;
    bridge.postMessage({action, ...body}).catch(error => console.warn("Apple Maps", error));
  }

  function layout(nextPadding, nextPanel = panel) {
    if (nextPadding) padding = edges(nextPadding);
    panel = nextPanel;
    if (!active || switching) return;
    const data = geometry();
    const key = JSON.stringify(data);
    if (key === lastLayout) return;
    lastLayout = key;
    post("layout", data);
  }

  function refresh() {
    if (!active || pending) return;
    pending = requestAnimationFrame(() => {
      pending = 0;
      if (!active || switching) return;
      const data = scene();
      const key = JSON.stringify(data);
      if (key === lastScene) return;
      lastScene = key;
      post("draw", data);
    });
  }

  async function switchTo(layer) {
    if (!bridge) {
      window.alert("苹果地图需要在 iPhone 或 iPad 的 Lightward App 中使用。当前预览仍可使用 OpenStreet Map 和卫星地图。");
      return false;
    }
    const enabled = layer !== "street";
    switching = true;
    try {
      if (enabled && active) {
        // Keep the live camera, annotations and user location on style changes.
        if (!await bridge.postMessage({action:"style", layer})) throw new Error("MapKit unavailable");
        return true;
      }
      map.stop();
      if (enabled) {
        const center = map.getCenter();
        const initial = {lat:center.lat, lng:center.lng, zoom:map.getZoom()};
        const content = scene();
        const bounds = geometry();
        const ok = await bridge.postMessage({action:"show", layer, ...initial, ...bounds, ...content});
        if (!ok) throw new Error("MapKit unavailable");
        lastScene = JSON.stringify(content);
        lastLayout = JSON.stringify(bounds);
        camera = initial;
      } else {
        const result = await bridge.postMessage({action:"hide"});
        if (Number.isFinite(result?.lat) && Number.isFinite(result.lng) && Number.isFinite(result.zoom)) {
          map.jumpTo({center:[result.lng, result.lat], zoom:result.zoom, bearing:0, pitch:0});
        }
        camera = null;
      }
      active = enabled;
      root.classList.toggle("apple-map", enabled);
      mapBox.inert = enabled;
      return true;
    } catch (error) {
      console.warn("Apple Maps", error);
      window.alert("切换地图失败，请稍后重试。");
      return false;
    } finally {
      switching = false;
      if (active) {
        layout();
        refresh();
      }
      if (pendingFlight) {
        const flight = pendingFlight;
        pendingFlight = null;
        flyToPlace(flight);
      }
    }
  }

  function install() {
    if (!bridge) return;
    const observer = new MutationObserver(() => layout());
    for (const el of document.querySelectorAll(controlSelector + ",dialog")) {
      observer.observe(el, {attributeFilter:["class","open","hidden","inert"]});
    }
    const sizes = new ResizeObserver(() => layout());
    for (const el of toolsPanel.querySelectorAll(".topbar,.search-popover,.route-switcher,.collection-map-filter,.map-layer-switch")) {
      sizes.observe(el);
    }
    // A separate group avoids inheriting disabled states from the hidden globe.
    const nativeZoom = zoomGroup.cloneNode(true);
    nativeZoom.classList.add("apple-zoom");
    zoomGroup.classList.add("globe-zoom");
    nativeZoom.querySelectorAll("button").forEach(button => {
      button.disabled = false;
      button.addEventListener("click", () => {
        trackingRoute = false;
        post("zoom", {step:button.classList.contains("maplibregl-ctrl-zoom-in") ? 1 : -1});
      });
    });
    zoomGroup.after(nativeZoom);
  }

  function handle(event, data) {
    if (!active) return;
    if (event === "appleCamera") {
      if ([data.lat,data.lng,data.zoom].every(Number.isFinite)) camera = data;
    } else if (event === "appleSpot" && spotById(data.id)) {
      if (state.isRoutePlanning) toggleRouteSpot(data.id);
      else selectSpot(data.id, true);
    } else if (event === "appleRoute") {
      openRouteDetail();
    } else if (event === "appleTap") {
      isSearchPopoverOpen = false;
      searchEl.blur();
      renderSearchPopover();
    } else if (event === "applePan") {
      trackingRoute = false;
    }
  }

  return {
    get available() { return !!bridge; },
    get active() { return active; },
    get switching() { return switching; },
    get camera() { return camera; },
    install, layout, refresh, switchTo, handle,
    protectPanel(box) {
      movingPanel = box;
      layout();
    },
    fly(options) {
      // A location fix may arrive before the new map acknowledges the switch.
      if (switching) {
        pendingFlight = options;
        return;
      }
      if (!active) return map.flyTo(options);
      const {center,zoom,duration} = options;
      camera = {lng:center[0], lat:center[1], zoom};
      post("move", {...camera, offsetX:options.offset?.[0] ?? 0, animated:duration > 0});
    },
    fit(points, extra, animated) {
      post("fit", {points:points.map(coordinate), extra:edges(extra), animated});
    }
  };
})();

function flyToPlace(options) {
  AppleLayer.fly(panelOverlap ? {...options, offset:[-panelOverlap / 2, 0]} : options);
}
