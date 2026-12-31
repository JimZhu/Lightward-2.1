// The map and panel stay mounted while UIKit changes the window and division region.
const library = document.querySelector("#library");
const panelToggle = document.querySelector("#panel-toggle");
const panelDivider = document.querySelector("#panel-divider");
const panelRestore = document.querySelector("#panel-restore");
const mapBox = map.getContainer();
const controls = document.querySelector(".topbar");
const root = document.documentElement;
const filters = document.querySelector(".segments");
library.insertBefore(filters, routeBuilder);
const toolsPanel = document.createElement("div");
toolsPanel.className = "map-tools";
mapStage.append(toolsPanel);
toolsPanel.append(controls, routeSwitcher, collectionMapFilter, document.querySelector(".map-layer-switch"), document.querySelector(".map-info-bar"));
// Keep the original MapLibre controls (including their listeners and disabled states).
const rail = document.createElement("nav");
rail.className = "action-rail";
rail.setAttribute("aria-label","地图快捷操作");
const zoomGroup = bottomRightControls.querySelector(".maplibregl-ctrl-group");
rail.append(controls.querySelector(".top-actions"), zoomGroup, orbitControls);
mapStage.append(rail);
let device = {};
let panelStops = [];
let panelAnimation;
let panelBounds;
let widthRange, widthDrag;
const panelRatios = {};
for (const key of ["landscape", "portrait"]) {
  try {
    const ratio = Number(localStorage.getItem("lightward.panel." + key));
    if (ratio > 0 && ratio < 1) panelRatios[key] = ratio;
  } catch { /* The current session still supports resizing without storage. */ }
}
let gesture = null;
let trackingRoute = false;
let lastLayout = "";
let lastMapLayout = "";
let panelOverlap = 0;
let frame = 0;
const motion = () => !device.reduce && !matchMedia("(prefers-reduced-motion: reduce)").matches;

async function requestAssistant(options) {
  const bridge = window.webkit?.messageHandlers?.muse;
  if (!bridge) throw new Error("布局预览不连接 Muse。请在手机 App 中打开「我的页面 → 设置」。");
  const reply = await bridge.postMessage(Muse.request(JSON.parse(options.body)));
  if (reply.missingKey) throw new Error("请先在「我的页面 → 设置 → Muse」中添加 Meta API 密钥。");
  if (reply.status !== 200) throw new Error(Muse.failure(reply.status));
  const result = Muse.parse(reply.payload);
  if (result.error) throw new Error(result.error);
  return Response.json(result);
}

function setupAssistantSettings(panel, service) {
  const bridge = window.webkit?.messageHandlers?.[service];
  const button = panel.querySelector("[data-" + service + "-settings]");
  const status = panel.querySelector("[data-" + service + "-status]");
  if (!bridge) {
    status.textContent = "请在手机 App 内配置";
    button.disabled = true;
    return;
  }
  async function update(action) {
    button.disabled = true;
    try {
      const saved = await bridge.postMessage({action});
      status.textContent = saved ? "已保存密钥 · 按需联网" : "未配置密钥";
      button.textContent = saved ? "管理密钥" : "添加密钥";
    } catch (error) {
      status.textContent = error.message || "请重试";
    } finally {
      button.disabled = false;
    }
  }
  button.addEventListener("click", () => update("configure"));
  update("status");
}

function routeInsets() {
  const padding = map.getPadding();
  const w = mapBox.clientWidth - padding.left - padding.right - panelOverlap;
  const h = mapBox.clientHeight - padding.top - padding.bottom;
  const barBottom = Math.max(...[controls, routeSwitcher, collectionMapFilter, toolsPanel.querySelector(".map-layer-switch")]
    .filter(item => item.offsetHeight).map(item => item.offsetTop + item.offsetHeight));
  return { left: Math.min(30, Math.floor(w * .12)), right: panelOverlap + Math.min(panelToggle.hidden ? 30 : 52, Math.floor(w * .25)),
    top: Math.min(barBottom + 22, Math.floor(h * .56)), bottom: Math.min(panelRestore.hidden ? 70 : 100, Math.floor(h * .2)) };
}

function rect(x, y, w, h) { return { x, y, w: Math.max(1, w), h: Math.max(1, h) }; }

function planLayout(width, height, info, ratios = {}, drag = null) {
  const sx = width / (info.w || width);
  const sy = height / (info.h || height);
  const left = (info.left || 0) * sx, top = (info.top || 0) * sy;
  const inset = (info.right || 0) * sx, bottom = height - (info.bottom || 0) * sy;
  const railHeight = 5 * 44 + 3 * 8;
  const railBottom = Math.max(height - bottom, (info.reservedBottom || 0) * sy) + 14;
  const railTop = Math.max(top, (info.reservedTop || 0) * sy) + 10;
  const belowStatus = info.sideBar && info.reservedTop > 0 && height - railBottom - railTop >= railHeight;
  const railRight = belowStatus ? Math.max(10, (inset - 44) / 2) : inset + 10;
  const right = width - railRight - 44 - 10;
  const safe = rect(left, top, right - left, bottom - top);
  const x = info.x * sx, y = info.y * sy;
  const endX = x + info.fw * sx, endY = y + info.fh * sy;
  const compactLandscape = !info.sideBar && width > height && safe.h < 480;
  const roomy = !compactLandscape && (info.regular || safe.h >= 450);
  let mapArea, panel, mode, range = null;
  if (info.fh > info.fw && x > left + 235 && endX < right - 235) {
    mode = "book";
    mapArea = rect(left, top, x - left, safe.h);
    panel = rect(endX, top, right - endX, safe.h);
  } else if (info.fw > info.fh && y > top + 145 && endY < bottom - 145) {
    mode = "table";
    mapArea = rect(left, top, safe.w, y - top);
    panel = rect(left, endY, safe.w, bottom - endY);
  } else if (safe.w >= (info.regular ? 530 : 590) || (safe.w >= 510 && !roomy)) {
    mode = "wide";
    // Leave space for the search and route controls on a portrait inner screen.
    let side = roomy ? Math.min(480, safe.w - 260, Math.max(310, safe.w * .505))
                       : Math.min(390, safe.w - 254, Math.max(288, safe.w * .46));
    if (roomy) {
      const key = width >= height ? "landscape" : "portrait";
      range = {key, total:safe.w, min:264, max:Math.min(safe.w - 254, safe.w * .66)};
      // Preview the drag only in its original viewport. A fold can interrupt
      // the pointer sequence before WebKit delivers pointercancel.
      const ratio = drag?.key === key && drag.total === safe.w ? drag.ratio : ratios[key];
      if (ratio) side = Math.max(range.min, Math.min(range.max, ratio * safe.w));
    }
    mapArea = rect(left, top, safe.w - side, safe.h);
    panel = rect(right - side, top, side, safe.h);
  } else {
    mode = "phone";
    mapArea = {...safe};
    const panelWidth = !info.sideBar && state.panelStop === 2 ? width - inset - left : safe.w;
    panel = rect(left, top + 70, panelWidth, safe.h - 70);
  }
  const modal = mode === "table" || mode === "book" ? panel : rect(left,top,width-inset-left,safe.h);
  // Stops are measured upwards from the safe bottom, independently of the hinge.
  let full = panel.h;
  if (mode === "wide" || mode === "book") {
    // Keep the drag handle below both the camera and the system pull-down edge.
    const camera = (info.cameraBottom || 0) * sy;
    const panelTop = compactLandscape ? Math.max(top + 6, camera, 12)
      : camera > 0 ? Math.max(top, 28, camera) : Math.max(top + 8, 34);
    full = Math.max(1, bottom - panelTop);
  }
  const tallSide = roomy && (mode === "wide" || mode === "book");
  const half = Math.min(full * (compactLandscape ? .86 : .76), tallSide ? panel.h * .69
    : Math.max(Math.min(258, panel.h * .62), panel.h * .53));
  const stops = [0, half, full];
  const visible = stops[state.panelStop];
  const extent = visible || half;
  panel = rect(panel.x, bottom - extent, panel.w, extent);
  if (mode === "phone") mapArea.h = safe.h - visible;
  // In tabletop posture keep all five controls on one side of the hinge.
  const start = Math.max(mode === "table" ? endY + 6 : 0, belowStatus ? railTop : top + 8);
  const end = height - (belowStatus ? railBottom : height - bottom + 14);
  const dock = rect(right + 10, Math.max(start,end - railHeight), 44, Math.min(railHeight,end - start));
  return { mode, panel, mapArea, modal, dock, stops, range, scrollRail: dock.h < railHeight };
}

function position(el, box) {
  Object.assign(el.style, {left: box.x + "px", top: box.y + "px", width: box.w + "px",
    height: box.h + "px", bottom: "auto", right: "auto"});
}

function layout(animatePanel = false) {
  const w = root.clientWidth, h = root.clientHeight;
  if (!w || !h) return;
  const {mode, panel, mapArea: area, modal, dock, scrollRail, stops, range} = planLayout(w, h, device, panelRatios, state.panelStop ? widthDrag : null);
  panelStops = stops;
  const side = mode === "wide" || mode === "book";
  const collapsed = state.panelStop === 0;
  widthRange = collapsed ? null : range;
  if (widthDrag && (widthDrag.key !== widthRange?.key || widthDrag.total !== widthRange?.total)) {
    endWidthDrag();
  }
  const expanded = state.panelStop === 2;
  const mapRight = collapsed && side ? panel.x + panel.w : area.x + area.w;
  const mapBottom = collapsed ? panel.y + panel.h : area.y + area.h;
  // Reserve the same toolbar space even at the widest divider position.
  const singlePhone = mode === "phone" && !device.sideBar;
  const toolsWidth = singlePhone ? modal.w : range ? range.total - range.max : area.w;
  const toolsHeight = mapBottom - area.y - (collapsed && !side ? 44 : 0);
  const current = state.isDetailOpen ? detailEl : library;
  const oldMode = root.dataset.mode;
  const before = oldMode && oldMode !== mode ? current.getBoundingClientRect() : null;
  const previousLayout = lastLayout;
  lastLayout = JSON.stringify([w, h, mode, area, panel, dock, stops, expanded, state.isDetailOpen, collapsed]);
  if (gesture && previousLayout === lastLayout) return;
  if (previousLayout !== lastLayout) {
    panelAnimation?.cancel();
    cancelAnimationFrame(scrollMomentum);
    root.classList.remove("sheet-full", "sheet-dragging");
    if (gesture) {
      cancelAnimationFrame(gesture.frame);
      gesture.current.style.removeProperty("opacity");
      gesture.current.style.removeProperty("visibility");
    }
    gesture = null;
  }
  panelBounds = panel;
  root.dataset.mode = mode;
  root.classList.toggle("single-phone", singlePhone);
  root.classList.toggle("compact-landscape", mode === "wide" && !range);
  rail.inert = singlePhone && expanded;
  root.classList.toggle("solid", !!device.solid);
  root.classList.toggle("panel-collapsed", collapsed);
  panelToggle.hidden = !side;
  panelRestore.hidden = !collapsed;
  if (!panelRestore.hidden) {
    const name = state.isDetailOpen ? "展开点位详情" : "展开点位列表";
    panelRestore.setAttribute("aria-label", name);
    panelRestore.title = name;
    const center = side ? panel.x + panel.w / 2 : area.x + area.w / 2;
    position(panelRestore, rect(center - 48, mapBottom - 44, 96, 44));
  }
  panelToggle.title = collapsed ? "展开信息栏" : "收起信息栏";
  panelToggle.setAttribute("aria-label", panelToggle.title);
  panelToggle.setAttribute("aria-expanded", String(!collapsed));
  if (side) {
    const centerY = collapsed ? area.y + area.h / 2 : panel.y + panel.h / 2;
    position(panelToggle, rect(mapRight - (widthRange ? 64 : 44), centerY - 22, 44, 44));
  }
  panelDivider.hidden = !widthRange;
  if (widthRange) {
    position(panelDivider, rect(panel.x - 20, panel.y + 32, 36, panel.h - 64));
    const percent = value => Math.round(100 * value / range.total);
    panelDivider.setAttribute("aria-valuemin", percent(range.min));
    panelDivider.setAttribute("aria-valuemax", percent(range.max));
    panelDivider.setAttribute("aria-valuenow", percent(panel.w));
    panelDivider.setAttribute("aria-valuetext", "信息栏 " + percent(panel.w) + "%");
  }
  root.classList.toggle("expanded", !collapsed && expanded && mode === "phone");
  root.classList.toggle("small-pane", panel.w < 555);
  root.classList.toggle("tight-map", toolsHeight < 355);
  root.classList.toggle("thin-map", Math.min(area.w, toolsWidth) < 370);
  root.classList.toggle("small-modal", modal.w < 590);
  root.classList.toggle("short-pane", panel.h < 370);
  root.classList.toggle("narrow-pane", panel.w < 298);
  root.classList.toggle("reduce", !!device.reduce);
  const sheet = rect(panel.x + 7, panel.y + 4, panel.w - 14, panel.h - 10);
  root.style.setProperty("--photo-limit", Math.max(80, Math.min(sheet.h * .42, sheet.h - 166)) + "px");
  for (const el of [detailEl, library]) {
    position(el, sheet);
    const grip = el.querySelector(".grip");
    if (grip) {
      grip.setAttribute("aria-expanded", String(expanded));
      grip.setAttribute("aria-label", (expanded ? "半展开" : "完全展开") + (el === library ? "点位列表" : "点位详情"));
    }
  }
  library.inert = collapsed || state.isDetailOpen;
  detailEl.inert = collapsed || !state.isDetailOpen;
  rail.classList.toggle("scrollable", scrollRail);
  position(rail, dock);
  // Only the search row spans the rail; lower map controls must stay clear of it.
  position(toolsPanel, {...area, w:Math.min(area.w, toolsWidth), h:toolsHeight});
  toolsPanel.style.setProperty("--search-extra", Math.max(0, toolsWidth - area.w) + "px");
  position(mapBox, rect(0, 0, w, h));
  root.style.setProperty("--tools-height", Math.min(toolsHeight, mode === "table" ? area.h : h) + "px");
  for (const [key, val] of Object.entries(modal)) root.style.setProperty("--modal-" + key, val + "px");
  const vv = window.visualViewport;
  const clipped = Math.max(0, h - vv.height - vv.offsetTop);
  root.style.setProperty("--keyboard", clipped + "px");
  if (profileDialog.open) {
    const covered = Math.max(0, profileContent.getBoundingClientRect().bottom - vv.offsetTop - vv.height);
    profileContent.style.setProperty("--profile-occlusion", covered + "px");
  }
  if (clipped > 70 && document.activeElement?.matches("input, textarea")) {
    const field = document.activeElement;
    if (profileDialog.contains(field)) {
      const bounds = field.getBoundingClientRect();
      const top = profileContent.getBoundingClientRect().top;
      const bottom = vv.offsetTop + vv.height;
      if (bounds.bottom > bottom - 8) profileContent.scrollTop += bounds.bottom - bottom + 8;
      else if (bounds.top < top) profileContent.scrollTop += bounds.top - top - 8;
    } else if (field.closest("dialog")) {
      const sheetDialog = field.closest("dialog");
      const popup = mode === "table" && h - clipped - modal.y < 190 ? area : modal;
      const start = Math.max(popup.y, vv.offsetTop);
      sheetDialog.style.setProperty("--modal-y",start+"px");
      sheetDialog.style.setProperty("--modal-h", Math.max(120, Math.min(popup.y + popup.h, h-clipped) - start)+"px");
    }
    if (!profileDialog.contains(field)) field.scrollIntoView({block:"nearest"});
  } else {
    document.querySelectorAll("dialog").forEach(dialog => {
      dialog.style.removeProperty("--modal-h");
      dialog.style.removeProperty("--modal-y");
    });
  }
  // The divider changes an overlay, not the map viewport. Only account for
  // its extra width when the user requests a new destination or route.
  const cameraRight = range ? area.x + range.total - (collapsed ? 0 : range.min) : mapRight;
  panelOverlap = widthRange ? panel.w - range.min : 0;
  const padding = {left: area.x, top: area.y, right: singlePhone ? w - modal.x - modal.w : w - cameraRight, bottom: h - mapBottom};
  AppleLayer.layout(padding, collapsed ? null : panel);
  const mapLayout = JSON.stringify([w, h, mode, padding, expanded, state.isDetailOpen, collapsed]);
  if (mapLayout === lastMapLayout) return;
  lastMapLayout = mapLayout;
  if (!animatePanel) AppleLayer.protectPanel(null);
  if (!animatePanel && !collapsed && motion() && oldMode && oldMode !== mode) {
    const dx = clamp(before.left - sheet.x, -60, 60);
    const dy = clamp(before.top - sheet.y, side && expanded ? 0 : -64, 64);
    AppleLayer.protectPanel(rect(panel.x + dx, panel.y + dy, panel.w, panel.h));
    trackPanelAnimation(current.animate([{transform:"translate("+dx+"px,"+dy+"px) scale(.975)", opacity:.76},
      {transform:"none", opacity:1}], {duration:330,easing:"cubic-bezier(.16,.85,.3,1)"}));
    mapBox.animate([{transform:"scale(1.035)"},{transform:"scale(1)"}],
      {duration:380, easing:"cubic-bezier(.16,.85,.3,1)"});
  }
  if (!animatePanel) map.resize();
  // Draw edge to edge, but aim flights and route bounds at the unobscured map.
  const previous = map.getPadding();
  if (animatePanel && motion() && !trackingRoute && !map.isMoving()) {
    // A touch can interrupt the transition. Finish the insets before the next gesture.
    map.once("moveend", () => {
      const actual = map.getPadding();
      if (actual.right !== padding.right || actual.bottom !== padding.bottom) map.setPadding(padding);
    });
    map.easeTo({padding, duration:340});
  } else if (Object.keys(padding).some(key => padding[key] !== previous[key])) {
    map.setPadding(padding);
  }
  if (trackingRoute && !state.isDetailOpen && !state.isRoutePlanning && !root.classList.contains("expanded")) {
    if (state.activeRouteId) fitRoute(activeRouteSpots(), false);
    else if (state.favoriteListFilterId) fitRoute(filteredSpots(), false);
  }
}

// One geometry for both interactive dragging and spring settling. Below the
// minimum height, slide the sheet out rather than squashing its controls.
function sheetFrame(height, bottom) {
  return {
    top: (bottom - height + 4) + "px",
    height: (Math.max(height, Math.min(160, panelStops[1])) - 10) + "px",
    visibility: "visible",
    opacity: clamp(height / 64, 0, 1)
  };
}

function trackPanelAnimation(animation) {
  panelAnimation = animation;
  animation.onfinish = animation.oncancel = () => {
    if (panelAnimation !== animation) return;
    panelAnimation = null;
    if (!gesture?.dragging) AppleLayer.protectPanel(null);
  };
}

function settlePanel(stop, drag = null) {
  const current = state.isDetailOpen ? detailEl : library;
  const bottom = drag?.bottom ?? (parseFloat(current.style.top) + parseFloat(current.style.height) + 6);
  const start = drag?.height ?? visibleHeight(current, bottom);
  const moveFocus = current.contains(document.activeElement) || document.activeElement === panelRestore;
  panelAnimation?.cancel();
  if (start > panelStops[stop]) {
    AppleLayer.protectPanel(rect(panelBounds.x, bottom - start, panelBounds.w, start));
  }
  state.panelStop = stop;
  current.style.removeProperty("opacity");
  current.style.removeProperty("visibility");
  layout(true);
  if (moveFocus) {
    const target = stop === 0 ? panelRestore : current.querySelector(".grip");
    target?.focus({preventScroll:true});
  }
  const end = panelStops[stop];
  if (!motion() || Math.abs(end - start) < 1) {
    AppleLayer.protectPanel(null);
    return;
  }
  trackPanelAnimation(current.animate([sheetFrame(start, bottom), sheetFrame(end, bottom)], {
    duration:clamp(300 + Math.abs(end-start) * .22, 320, 460),
    easing:stop === 2 && !panelToggle.hidden ? "cubic-bezier(.2,.85,.24,1)" : "cubic-bezier(.2,.85,.24,1.035)"
  }));
}

function visibleHeight(current, bottom) {
  if (panelAnimation?.playState === "running") return bottom - current.getBoundingClientRect().top + 4;
  return panelStops[state.panelStop];
}
function scheduleLayout() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => layout());
}

window.stormEvent = (event, data) => {
  if (event.startsWith("apple")) {
    AppleLayer.handle(event, data);
  } else if (event === "viewport") {
    device = data;
    scheduleLayout();
  } else if (event === "position") {
    updateUserLocation({coords: {latitude:data.lat,longitude:data.lng,accuracy:data.accuracy}}, data.center);
  } else if (event === "locationError") {
    locationFailed(data.message);
  }
};
function commitWidth(ratio) {
  if (!widthRange || widthDrag) return;
  const {key} = widthRange;
  panelRatios[key] = ratio;
  try {
    if (ratio) localStorage.setItem("lightward.panel." + key, String(ratio));
    else localStorage.removeItem("lightward.panel." + key);
  } catch { /* Keep the ratio for this session. */ }
  layout();
}

function endWidthDrag() {
  const drag = widthDrag;
  widthDrag = null;
  cancelAnimationFrame(drag.frame);
  root.classList.remove("resizing-panel");
  if (panelDivider.hasPointerCapture(drag.id)) panelDivider.releasePointerCapture(drag.id);
}

panelDivider.addEventListener("pointerdown", e => {
  if (!widthRange || !e.isPrimary || e.button !== 0 || gesture || widthDrag) return;
  widthDrag = {...widthRange, id:e.pointerId, x:e.clientX, start:panelBounds.w,
    ratio:panelRatios[widthRange.key]};
  panelDivider.setPointerCapture(e.pointerId);
});

function adjustWidth(e) {
  const drag = widthDrag;
  const dx = drag.x - e.clientX;
  if (!drag.moved && Math.abs(dx) < 3) return;
  drag.moved = true;
  root.classList.add("resizing-panel");
  drag.ratio = clamp(drag.start + dx, drag.min, drag.max) / drag.total;
}

panelDivider.addEventListener("pointermove", e => {
  if (widthDrag?.id !== e.pointerId) return;
  adjustWidth(e);
  if (widthDrag.moved && !widthDrag.frame) {
    widthDrag.frame = requestAnimationFrame(() => {
      widthDrag.frame = 0;
      layout();
    });
  }
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  panelDivider.addEventListener(type, e => {
    const drag = widthDrag;
    if (drag?.id !== e.pointerId) return;
    if (type === "pointerup") adjustWidth(e);
    endWidthDrag();
    if (!drag.moved) return;
    if (type === "pointerup") commitWidth(drag.ratio);
    else layout();
  });
}
window.addEventListener("blur", () => {
  if (!widthDrag) return;
  endWidthDrag();
  layout();
});
panelDivider.addEventListener("dblclick", () => commitWidth(null));
panelDivider.addEventListener("keydown", e => {
  if (!widthRange || widthDrag) return;
  const {min, max, total} = widthRange;
  const widths = {ArrowLeft:panelBounds.w + 12, ArrowRight:panelBounds.w - 12, Home:min, End:max};
  if (!Object.hasOwn(widths, e.key)) return;
  e.preventDefault();
  commitWidth(clamp(widths[e.key], min, max) / total);
});

// A single vertical drag spends its distance on opening the sheet first,
// then on scrolling. Reverse the order on the way down.
const handleSelector = ".grip, #panel-toggle, #panel-restore, #library .rail-head";
let draggedHandle = null;
let scrollMomentum = 0;
let suppressPanelClick = false;

function glideContent(scroller, velocity) {
  let last = performance.now();
  function step(now) {
    const dt = clamp(now - last, 1, 40);
    last = now;
    scroller.scrollTop += velocity * dt;
    velocity *= Math.exp(-dt / 210);
    if (Math.abs(velocity) > .05 && scroller.scrollTop > 0 &&
        scroller.scrollTop < scroller.scrollHeight - scroller.clientHeight - 1) {
      scrollMomentum = requestAnimationFrame(step);
    }
  }
  if (motion() && Math.abs(velocity) > .12) scrollMomentum = requestAnimationFrame(step);
}

mapStage.addEventListener("pointerdown", e => {
  if (!e.isPrimary || e.button !== 0 || widthDrag) return;
  cancelAnimationFrame(scrollMomentum);
  suppressPanelClick = false;
  draggedHandle = null;
  const handle = e.target.closest(handleSelector);
  const current = state.isDetailOpen ? detailEl : library;
  if (!handle && (!current.contains(e.target) ||
      e.target.closest("input,textarea,select,[contenteditable],.favorite-menu,.route-selected-list"))) return;
  const scroller = handle ? null : current.querySelector(state.isDetailOpen ? ".detail-scroll" : ".spot-list");
  const bottom = parseFloat(current.style.top) + parseFloat(current.style.height) + 6;
  const height = visibleHeight(current, bottom);
  gesture = {handle, current, bottom, height, start:height, id:e.pointerId,
    scroller, scroll: state.panelStop === 2 ? scroller?.scrollTop || 0 : 0,
    wasFull:state.panelStop === 2,
    x:e.clientX, y:e.clientY, lastY:e.clientY, time:e.timeStamp, velocity:0};
  handle?.setPointerCapture(e.pointerId);
});

function moveSheet(g, distance) {
  const total = g.start + g.scroll + distance;
  g.height = clamp(total, 0, panelStops[2]);
  g.contentY = Math.max(0, total - panelStops[2]);
}

function paintDrag() {
  const g = gesture;
  if (!g?.dragging) return;
  g.frame = 0;
  if (g.height !== g.paintedHeight) {
    Object.assign(g.current.style, sheetFrame(g.height, g.bottom));
    g.paintedHeight = g.height;
    root.classList.toggle("sheet-full", g.height === panelStops[2]);
  }
  if (g.scroller) {
    if (g.current.scrollTop) g.current.scrollTop = 0;
    g.scroller.scrollTop = g.contentY;
  }
}

mapStage.addEventListener("pointermove", e => {
  const g = gesture;
  if (g?.id !== e.pointerId) return;
  const distance = g.y - e.clientY;
  if (!g.dragging) {
    const dx = Math.abs(e.clientX - g.x);
    if (!g.handle && dx > 6 && dx > Math.abs(distance)) { gesture = null; return; }
    if (Math.abs(distance) < 5 || Math.abs(distance) < dx) return;
    g.dragging = true;
    root.classList.add("sheet-dragging");
    if (!g.handle) {
      suppressPanelClick = true;
      g.current.setPointerCapture(e.pointerId);
    }
    panelAnimation?.cancel();
    // Reserve the drag path once, not on every pointer move.
    AppleLayer.protectPanel(rect(panelBounds.x, g.bottom - panelStops[2], panelBounds.w, panelStops[2]));
    draggedHandle = g.handle;
  }
  const dt = e.timeStamp - g.time;
  if (dt > 0) {
    const v = clamp((g.lastY - e.clientY) / dt, -3, 3);
    g.velocity = dt > 90 ? v : g.velocity * .55 + v * .45;
    g.time = e.timeStamp;
    g.lastY = e.clientY;
  }
  moveSheet(g, distance);
  if (!g.frame) g.frame = requestAnimationFrame(paintDrag);
});

function finishGesture(e) {
  const g = gesture;
  if (g?.id !== e.pointerId) return;
  // On touch, the original card loses its implicit capture when the sheet
  // takes over. That transfer is not the end of the swipe.
  if (e.type === "lostpointercapture" && e.target !== (g.handle || g.current)) return;
  cancelAnimationFrame(g.frame);
  if (g.dragging && e.type === "pointerup") {
    moveSheet(g, g.y - e.clientY);
    paintDrag();
  }
  gesture = null;
  root.classList.remove("sheet-dragging", "sheet-full");
  if (e.type !== "pointerup") {
    if (g.dragging) settlePanel(state.panelStop, g);
    return;
  }
  if (!g.dragging) {
    const dx = e.clientX - g.x;
    if (g.handle && !panelToggle.hidden && Math.abs(dx) > 24) {
      draggedHandle = g.handle;
      settlePanel(dx > 0 ? 0 : 1);
    }
    return;
  }
  const velocity = e.timeStamp - g.time > 85 ? 0 : g.velocity;
  const scrolling = g.scroller && g.height === panelStops[2];
  const stop = scrolling ? 2 : nearestPanelStop(panelStops, state.panelStop, g.height, velocity);
  settlePanel(stop, g);
  if (scrolling) {
    g.scroller.scrollTop = g.contentY;
    const fraction = g.wasFull ? 1 : clamp(g.contentY / 200, 0, .55);
    glideContent(g.scroller, velocity * fraction);
  }
}

function nearestPanelStop(stops, from, height, velocity) {
  const projected = height + clamp(velocity * 135, -130, 130);
  const nearest = stops.reduce((best, value, i) =>
    Math.abs(value - projected) < Math.abs(stops[best] - projected) ? i : best, 0);
  if (nearest === from && Math.abs(velocity) > .45) return clamp(from + Math.sign(velocity), 0, 2);
  return nearest;
}

for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  mapStage.addEventListener(type, finishGesture);
}
mapStage.addEventListener("click", e => {
  const handle = e.target.closest(handleSelector);
  if (!handle || (e.detail && draggedHandle === handle)) return;
  if (handle === panelToggle) settlePanel(state.panelStop ? 0 : 1);
  else if (handle === panelRestore) settlePanel(1);
  else if (handle.matches(".grip")) settlePanel(state.panelStop === 2 ? 1 : 2);
});
document.addEventListener("click", e => {
  if (suppressPanelClick && e.detail && e.target.closest("#library,#detail")) {
    suppressPanelClick = false;
    e.preventDefault();
    e.stopImmediatePropagation();
    return;
  }
  if (state.isRoutePlanning && e.target.closest(".spot-card, .spot-marker")) return;
  if (e.target.closest("[data-close-detail], .spot-card, .spot-marker, [data-search-spot], #route-generate, [data-save-ai-route], [data-map-locate]")) {
    if (state.panelStop === 2) state.panelStop = 1;
    scheduleLayout();
  }
  if (e.target.closest("[data-search-spot], [data-save-ai-route]")) searchEl.blur();
}, true);
map.on("movestart", e => { if (e.originalEvent) trackingRoute = false; });
const panelObserver = new MutationObserver(scheduleLayout);
for (const el of [detailEl,routeBuilder,routeSwitcher,collectionMapFilter]) {
  panelObserver.observe(el,{attributeFilter:["class"],childList:el===detailEl});
}
window.addEventListener("resize",scheduleLayout);
document.addEventListener("focusin",scheduleLayout);
document.addEventListener("focusout",scheduleLayout);
window.visualViewport.addEventListener("resize",scheduleLayout);
window.visualViewport.addEventListener("scroll",scheduleLayout);
if (window.parent !== window && !window.webkit?.messageHandlers?.storm) {
  window.addEventListener("message", e => {
    if (e.source === window.parent && e.data?.type === "storm-preview" && e.data.viewport) {
      window.stormEvent("viewport",e.data.viewport);
    }
  });
  window.parent.postMessage({type:"storm-ready"}, "*");
}
AppleLayer.install();
layout();
// Select once per launch, never on rotation or subsequent viewport updates.
if (AppleLayer.available) setMapLayer("apple");
window.webkit?.messageHandlers?.storm?.postMessage({action:"ready"});
