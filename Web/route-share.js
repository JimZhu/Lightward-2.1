// Keep the order of the saved route. Adjacent legs share a single stop.
function routeSegments(points, limit) {
  const parts = [];
  for (let i = 0; i < points.length - 1; i += limit - 1) {
    parts.push({start:i, stops:points.slice(i, i + limit)});
  }
  return parts;
}

function routeURL(provider, stops) {
  const first = stops[0], last = stops.at(-1), via = stops.slice(1, -1);
  const coord = p => p.lat + "," + p.lng;
  if (provider === "apple") {
    if (window.legacyAppleMaps) {
      return "https://maps.apple.com/?" + new URLSearchParams({
        saddr:coord(first), daddr:coord(last), dirflg:"d"
      });
    }
    const query = new URLSearchParams({source:coord(first), destination:coord(last), mode:"driving"});
    for (const p of via) query.append("waypoint", coord(p));
    return "https://maps.apple.com/directions?" + query;
  }
  if (provider === "amap") {
    const lngLat = p => p.lng + "," + p.lat;
    const query = new URLSearchParams({
      from:lngLat(first), to:lngLat(last), mode:"car", coordinate:"wgs84", src:"Lightward", callnative:"1"
    });
    if (via.length) query.set("via", lngLat(via[0]));
    return "https://uri.amap.com/navigation?" + query;
  }
  const query = new URLSearchParams({
    api:"1", origin:coord(first), destination:coord(last), travelmode:"driving"
  });
  if (via.length) query.set("waypoints", via.map(coord).join("|"));
  return "https://www.google.com/maps/dir/?" + query;
}

(() => {
  const dialog = document.querySelector("#route-share");
  const options = dialog.querySelector(".share-options");
  const segments = dialog.querySelector("#share-segments");
  const status = dialog.querySelector("#share-status");
  const activeButton = document.querySelector("#share-active-route");
  const detailButton = document.querySelector("#share-detail-route");
  const native = window.webkit?.messageHandlers?.storm;
  const limits = {apple:window.legacyAppleMaps ? 2 : 14, google:5, amap:3};
  let route, points;

  function back() {
    options.hidden = false;
    segments.hidden = true;
    status.textContent = "";
    dialog.scrollTop = 0;
  }

  function open(id) {
    route = userData.routes.find(item => item.id === id);
    if (!route) return;
    points = routeSpots(route);
    if (points.length < 2 || points.length !== route.spotIds.length ||
        points.some(p => !Number.isFinite(p.lat) || !Number.isFinite(p.lng) ||
          Math.abs(p.lat) > 90 || Math.abs(p.lng) > 180)) {
      window.alert("路线中的点位不完整，请重新选择至少两个有效点位。");
      return;
    }
    dialog.querySelector("#share-summary").textContent = route.name + " · " + points.length + " 站";
    back();
    dialog.showModal();
  }

  function launch(provider, stops) {
    const url = routeURL(provider, stops);
    if (native) {
      const message = {action:"openRoute", url};
      // AMap's native scheme accepts GPS coordinates with dev=1.
      if (provider === "amap") {
        const a = stops[0], b = stops.at(-1);
        const params = new URLSearchParams({sourceApplication:"Lightward", dev:"1", t:"0",
          slat:a.lat, slon:a.lng, dlat:b.lat, dlon:b.lng});
        if (stops.length === 3) {
          const mid = stops[1];
          params.set("vian", "1");
          params.set("vialons", mid.lng);
          params.set("vialats", mid.lat);
          params.set("vianames", mid.name.replaceAll("|", " "));
        }
        message.amap = "iosamap://path?" + params.toString().replaceAll("+", "%20");
      }
      native.postMessage(message);
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  }

  for (const button of options.querySelectorAll("[data-provider]")) {
    button.addEventListener("click", () => {
      const provider = button.dataset.provider;
      const parts = routeSegments(points, limits[provider]);
      if (parts.length === 1) return launch(provider, points);
      options.hidden = true;
      segments.hidden = false;
      status.textContent = button.textContent + " · 共 " + parts.length + " 段，按站点顺序分段打开";
      const list = segments.querySelector("nav");
      list.replaceChildren();
      for (const {start, stops} of parts) {
        const item = document.createElement("button");
        item.type = "button";
        item.textContent = (start + 1) + "–" + (start + stops.length) + "  " +
          stops[0].name + " → " + stops.at(-1).name;
        item.onclick = () => launch(provider, stops);
        list.append(item);
      }
      dialog.scrollTop = 0;
    });
  }

  dialog.querySelector("#share-route-link").onclick = async () => {
    const links = routeSegments(points, limits.google).map(({start, stops}) =>
      (start + 1) + "–" + (start + stops.length) + "  " + routeURL("google", stops));
    const text = [route.name + " · " + points.length + " 站", ...links].join("\n");
    if (native) return native.postMessage({action:"shareRouteLink", text});
    try {
      if (navigator.share) await navigator.share({text});
      else {
        await navigator.clipboard.writeText(text);
        status.textContent = "路线链接已复制";
      }
    } catch (error) {
      if (error.name !== "AbortError") status.textContent = text;
    }
  };
  dialog.querySelector("#export-route-image").onclick = () => exportRouteAsImage(route.id);
  dialog.querySelector(".dialog-close").onclick = () => dialog.close();
  dialog.querySelector("#share-back").onclick = back;
  detailButton.prepend(activeButton.querySelector("svg").cloneNode(true));
  activeButton.onclick = () => open(state.activeRouteId);
  detailButton.onclick = () => open(state.routeDetailId);
})();
