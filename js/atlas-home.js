/* 地圖目錄（index.html）：整頁是一張地圖。每個世界一個畫面，不混在一起：
   現實世界：世界底圖，地方標在真實位置上。每個虛構世界（一本小說／一個項目）：自己的海圖，裡面每張地圖是一座島。
   左上「世界」切換（世界多了會變成清單），換世界時有翻頁式的換場。
   點一下（清單或地圖上的點）：鏡頭飛過去、右側卡片換成那張地圖；再點一下或按 Enter：飛進去打開。
   清單分組可以折疊（記在 localStorage），地圖多了也找得到。
   面板與按鈕沿用 css/map-kit.css 與 css/skins.css；畫面風格與地圖共用 localStorage「mapkit.skin」。
   資料：js/catalog.js（手寫文字）、js/catalog-data.js（tools/build-catalog.js 產生的輪廓與數字）。不載入任何地方包。 */
(function (global) {
  "use strict";
  var CAT = global.MapKitCatalog, DATA = global.MapKitCatalogData;
  var root = document.getElementById("app");
  if (!root || !CAT || !DATA) return;

  var REDUCED = !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var NAV_KEY = "mapkit.nav", SKIN_KEY = "mapkit.skin", FOLD_KEY = "mapkit.home.fold";
  var NS = "http://www.w3.org/2000/svg";
  var CK3 = {
    id: "ck3", label: "古典海圖", desc: "預設：深海、羊皮紙與金框", swatch: ["#1b2e35", "#e6dcc8", "#c9a45c"],
    land: "#e6dcc8", sea: "#1b2e35", seaDeep: "#0f1c21", seaShallow: "#4f8088", sel: "#ffe08a",
    coastLine: { color: "#1c130b" }, grid: { color: "#d8e6e8", op: 0.09 }, zones: null
  };
  var CK3_ZONES = ["#e6dcc8", "#d6c39b", "#cbb084", "#e0cfa8", "#c4a678"];
  var SKINS = [CK3].concat(((global.MapKitSkins && global.MapKitSkins.items) || []).filter(function (s) { return s && s.id && s.id !== "ck3"; }));
  var skinById = {};
  SKINS.forEach(function (s) { skinById[s.id] = s; });

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] != null && attrs[k] !== false) n.setAttribute(k, attrs[k] === true ? "" : String(attrs[k]));
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function sv(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { if (attrs[k] != null) n.setAttribute(k, String(attrs[k])); });
    return n;
  }
  function store(key, val) { try { if (val === undefined) return JSON.parse(global.localStorage.getItem(key) || "null"); global.localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }
  var query = {};
  try { query = new URLSearchParams(location.search); } catch (e) { query = { get: function () { return null; } }; }

  /* ---------- data: worlds → groups → items ---------- */
  var W = DATA.world.w, H = DATA.world.h, PJ = DATA.world.projection;
  var worlds = (CAT.worlds && CAT.worlds.length ? CAT.worlds : [{ id: "earth", kind: "real", label: "現實世界" }]).slice();
  var worldById = {};
  worlds.forEach(function (w) { worldById[w.id] = w; });
  var REAL = (worlds.filter(function (w) { return w.kind === "real"; })[0] || worlds[0]).id;
  var groups = CAT.groups || [];
  var groupById = {};
  groups.forEach(function (g) { groupById[g.id] = g; if (!worldById[g.world]) g.world = REAL; });
  /* entries come from each map's own config.js (collected by tools/build-catalog.js), already sorted */
  var items = (DATA.entries || []).map(function (e) {
    return { id: e.id, href: e.href, group: e.group, name: e.name, sub: e.sub, desc: e.desc, tags: e.tags, d: e };
  });
  var byId = {};
  items.forEach(function (it) {
    it.world = (groupById[it.group] && groupById[it.group].world) || it.world || REAL;
    if (!worldById[it.world]) it.world = REAL;
    it.fiction = worldById[it.world].kind === "fiction";
    byId[it.id] = it;
  });
  function worldItems(w) {
    var out = [];
    groups.forEach(function (g) { if (g.world === w) items.forEach(function (it) { if (it.group === g.id) out.push(it); }); });
    items.forEach(function (it) { if (it.world === w && !groupById[it.group]) out.push(it); });
    return out;
  }
  /* worlds with no map yet are left out of the switcher */
  worlds = worlds.filter(function (w) { return worldItems(w.id).length; });
  items.forEach(function (it) { if (!it.fiction && it.d.at) it.at = it.d.at; });
  var detailCount = items.filter(function (it) { return !it.fiction && it.id !== "world"; }).length;

  /* Each fictional world gets its own sea chart: one island per map in a loose grid (at least 3 × 2 cells). */
  var CELL_W = 300, CELL_H = 230, ISLE_W = 210, ISLE_H = 150;
  var SCENE = {};
  worlds.forEach(function (w) {
    if (w.kind !== "fiction") { SCENE[w.id] = { w: W, h: H }; return; }
    var list = worldItems(w.id);
    var cols = Math.max(1, Math.min(list.length, Math.ceil(Math.sqrt(list.length * 1.5)))), rowsN = Math.max(1, Math.ceil(list.length / cols));
    /* 50 units on top for the chart title, 70 at the bottom for the compass rose, so neither covers an island */
    var FW = Math.max(3, cols) * CELL_W, FH = Math.max(2, rowsN) * CELL_H + 120;
    var ox = (FW - cols * CELL_W) / 2, oy = (FH - 120 - rowsN * CELL_H) / 2 + 50;
    list.forEach(function (it, i) {
      var c = i % cols, r = Math.floor(i / cols);
      var cx = ox + (c + 0.5) * CELL_W + (r % 2 ? CELL_W * 0.12 : -CELL_W * 0.04), cy = oy + (r + 0.5) * CELL_H + (c % 2 ? 12 : -8);
      it.cell = { cx: cx, cy: cy };
      it.at = [cx, cy];
    });
    SCENE[w.id] = { w: FW, h: FH };
  });

  /* ---------- DOM: map ---------- */
  root.innerHTML = "";
  root.className = "home is-intro";
  var sea = el("div", { class: "home-sea", "aria-hidden": "true" });
  var svg = sv("svg", { class: "home-map", role: "img", "aria-label": "地圖集：每張地圖的位置" });
  var cam = sv("g", { class: "home-cam" });
  var scenes = {};
  var placePaths = {}, isles = {}, marks = {};
  function buildReal(g) {
    var PK = Math.cos((PJ.standardParallel || 0) * Math.PI / 180), PS = W / ((PJ.lonMax - PJ.lonMin) * PK);
    function proj(lon, lat) { return [(lon - PJ.lonMin) * PK * PS, (PJ.latMax - lat) * PS]; }
    var gd = "";
    for (var lon = -150; lon <= 180; lon += 30) { var a = proj(lon, PJ.latMax), b = proj(lon, PJ.latMin); gd += "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + "V" + b[1].toFixed(1); }
    for (var lat = -30; lat <= 60; lat += 30) { gd += "M0 " + proj(PJ.lonMin, lat)[1].toFixed(1) + "H" + W; }
    var grat = sv("g", { class: "home-grat" });
    grat.appendChild(sv("path", { d: gd }));
    g.appendChild(grat);
    g.appendChild(sv("path", { class: "home-glow g1", d: DATA.world.d }));
    g.appendChild(sv("path", { class: "home-glow g2", d: DATA.world.d }));
    g.appendChild(sv("path", { class: "home-land", d: DATA.world.d }));
    Object.keys(DATA.world.places || {}).forEach(function (id) {
      placePaths[id] = sv("path", { class: "home-place", d: DATA.world.places[id] });
      g.appendChild(placePaths[id]);
    });
  }
  /* a portolan chart: rhumb lines from a compass rose, the world's name on top, one island per map */
  function buildChart(g, w) {
    var sc = SCENE[w.id], rose = [sc.w - 64, sc.h - 46], rh = "", L = Math.hypot(sc.w, sc.h);
    for (var k = 0; k < 16; k++) {
      var ang = k * Math.PI / 8;
      rh += "M" + rose[0] + " " + rose[1] + "L" + (rose[0] + Math.cos(ang) * L).toFixed(1) + " " + (rose[1] + Math.sin(ang) * L).toFixed(1);
    }
    var chart = sv("g", { class: "home-chart" });
    chart.appendChild(sv("rect", { class: "chart-edge", x: 6, y: 6, width: sc.w - 12, height: sc.h - 12, rx: 3 }));
    chart.appendChild(sv("path", { class: "rhumb", d: rh }));
    var roseG = sv("g", { class: "chart-rose", transform: "translate(" + rose[0] + "," + rose[1] + ") scale(0.72)" });
    roseG.appendChild(sv("circle", { r: 30 }));
    roseG.appendChild(sv("circle", { r: 22 }));
    roseG.appendChild(sv("path", { class: "pts", d: "M0 -40L6 -6L40 0L6 6L0 40L-6 6L-40 0L-6 -6Z" }));
    roseG.appendChild(sv("path", { class: "pts2", d: "M0 -24L3 -3L24 0L3 3L0 24L-3 3L-24 0L-3 -3Z", transform: "rotate(45)" }));
    var nTxt = sv("text", { class: "chart-n", y: -46, "text-anchor": "middle" });
    nTxt.textContent = "北";
    roseG.appendChild(nTxt);
    chart.appendChild(roseG);
    var cap = sv("text", { class: "chart-title", x: sc.w / 2, y: 40, "text-anchor": "middle" });
    cap.textContent = w.label;
    chart.appendChild(cap);
    g.appendChild(chart);
    worldItems(w.id).forEach(function (it) {
      var t = it.d.thumb;
      if (!t || !it.cell) return;
      var s = Math.min(ISLE_W / t.w, ISLE_H / t.h);
      var ig = sv("g", { class: "home-isle", "data-id": it.id, transform: "translate(" + (it.cell.cx - t.w * s / 2).toFixed(1) + "," + (it.cell.cy - t.h * s / 2).toFixed(1) + ") scale(" + s.toFixed(4) + ")" });
      var all = t.paths.join("");
      ig.appendChild(sv("path", { class: "home-glow g1", d: all }));
      ig.appendChild(sv("path", { class: "home-glow g2", d: all }));
      t.paths.forEach(function (d) { ig.appendChild(sv("path", { class: "home-land", d: d })); });
      ig.addEventListener("click", function (ev) { ev.stopPropagation(); select(it.id); });
      ig.addEventListener("pointerenter", function () { peek(it.id); });
      ig.addEventListener("pointerleave", function () { peek(null); });
      isles[it.id] = ig;
      g.appendChild(ig);
    });
  }
  function buildMarks(g, w) {
    var layer = sv("g", { class: "home-marks" });
    worldItems(w.id).forEach(function (it, i) {
      if (!it.at) return;
      var mg = sv("g", { class: "home-mark", "data-id": it.id, style: "--i:" + i });
      var inner = sv("g", { class: "mk-in" });
      inner.appendChild(sv("circle", { class: "hit", r: 16 }));
      inner.appendChild(sv("circle", { class: "ring", r: 8 }));
      inner.appendChild(sv("path", { class: "dia", d: it.fiction ? "M0 -6.5L1.9 -1.9L6.5 0L1.9 1.9L0 6.5L-1.9 1.9L-6.5 0L-1.9 -1.9Z" : "M0 -6L6 0L0 6L-6 0Z" }));
      var name = sv("text", { class: "nm" });
      name.textContent = it.name;
      var sub = sv("text", { class: "sub" });
      sub.textContent = it.d.regions + " " + it.d.noun;
      inner.appendChild(name);
      inner.appendChild(sub);
      mg.appendChild(inner);
      mg.addEventListener("pointerenter", function () { peek(it.id); });
      mg.addEventListener("pointerleave", function () { peek(null); });
      mg.addEventListener("click", function (ev) { ev.stopPropagation(); select(it.id); });
      layer.appendChild(mg);
      marks[it.id] = { g: mg, inner: inner, name: name, sub: sub, it: it };
    });
    g.appendChild(layer);
  }
  worlds.forEach(function (w) {
    var g = sv("g", { class: "home-scene is-hidden" + (w.kind === "fiction" ? " scene-fiction" : " scene-real"), "data-world": w.id });
    if (w.kind === "fiction") buildChart(g, w); else buildReal(g);
    buildMarks(g, w);
    scenes[w.id] = g;
    cam.appendChild(g);
  });
  svg.appendChild(cam);
  /* Clicking open sea: the real world goes back to the world map card; a fictional chart pulls back to show every island. */
  svg.addEventListener("click", function () {
    if (state.leaving || state.switching) return;
    if (worldById[state.world].kind === "real" && byId.world) { if (state.sel !== "world") select("world"); }
    else flyTo(fitView(), 900);
  });
  var vignette = el("div", { class: "map-vignette", "aria-hidden": "true" });

  /* ---------- DOM: left panel (title, world picker, foldable list) ---------- */
  var index = el("nav", { class: "hud home-index", "aria-label": "地圖清單" });
  index.appendChild(el("div", { class: "home-kicker", text: CAT.kicker || "map-kit" }));
  index.appendChild(el("h1", { text: CAT.title || "地圖集" }));
  index.appendChild(el("div", { class: "home-orn", "aria-hidden": "true" }, [el("i")]));
  if (CAT.lead) index.appendChild(el("p", { class: "home-lead", text: CAT.lead }));
  function thumbSvg(cls, viewW, viewH, d) {
    var s = sv("svg", { class: cls, viewBox: "0 0 " + viewW + " " + Math.round(viewH), preserveAspectRatio: "xMidYMid meet", "aria-hidden": "true" });
    s.appendChild(sv("path", { d: d }));
    return s;
  }
  function miniSvg(it) {
    if (it.id === "world") return thumbSvg("mini", W, H, DATA.world.d);
    if (it.d.thumb) return thumbSvg("mini", it.d.thumb.w, it.d.thumb.h, it.d.thumb.paths.join(""));
    return null;
  }
  function worldMini(w) {
    if (w.kind !== "fiction") return thumbSvg("mini", W, H, DATA.world.d);
    var first = worldItems(w.id).filter(function (it) { return it.d.thumb; })[0];
    return first ? miniSvg(first) : el("span", { class: "mini" });
  }
  function worldSub(w) {
    var n = worldItems(w.id).length;
    return (w.kind === "fiction" ? "虛構" + (w.sub ? " · " + w.sub : "") : "真實地理") + " · " + n + " 張地圖";
  }
  /* World picker: the current world as a button; the menu lists every world, the real one first. */
  var picker = el("div", { class: "home-picker" });
  var worldBtn = el("button", { class: "home-world-btn", type: "button", "aria-haspopup": "listbox", "aria-expanded": "false", title: "換一個世界（[ ]）" });
  var worldMenu = el("div", { class: "hud home-world-menu", role: "listbox", "aria-label": "世界", hidden: true });
  picker.appendChild(worldBtn);
  picker.appendChild(worldMenu);
  index.appendChild(picker);
  function openMenu(on) {
    worldMenu.hidden = !on;
    worldBtn.setAttribute("aria-expanded", on ? "true" : "false");
    if (on) renderMenu();
  }
  worldBtn.addEventListener("click", function (ev) { ev.stopPropagation(); openMenu(worldMenu.hidden); });
  worldMenu.addEventListener("click", function (ev) { ev.stopPropagation(); });
  document.addEventListener("click", function () { if (!worldMenu.hidden) openMenu(false); });
  function renderMenu() {
    worldMenu.innerHTML = "";
    [["real", "現實"], ["fiction", "虛構世界"]].forEach(function (k) {
      var ws = worlds.filter(function (w) { return (w.kind === "fiction") === (k[0] === "fiction"); });
      if (!ws.length) return;
      worldMenu.appendChild(el("div", { class: "home-world-sec", text: k[1] + (k[0] === "fiction" ? "　" + ws.length : "") }));
      ws.forEach(function (w) {
        var b = el("button", { class: "home-world-opt", type: "button", role: "option", "aria-selected": w.id === state.world ? "true" : "false" });
        b.appendChild(worldMini(w));
        var t = el("span", { class: "home-row-name" });
        t.appendChild(el("b", { text: w.label }));
        t.appendChild(el("small", { text: worldSub(w) }));
        b.appendChild(t);
        b.addEventListener("click", function () { openMenu(false); switchWorld(w.id); });
        worldMenu.appendChild(b);
      });
    });
  }
  var worldLead = el("p", { class: "home-realm-lead" });
  index.appendChild(worldLead);
  var listTools = el("div", { class: "home-list-tools" });
  var foldAllBtn = el("button", { class: "text-btn", type: "button" });
  foldAllBtn.addEventListener("click", function () {
    var gs = groups.filter(function (g) { return g.world === state.world; });
    var anyOpen = gs.some(function (g) { return !fold[g.id]; });
    gs.forEach(function (g) { fold[g.id] = anyOpen; });
    store(FOLD_KEY, fold);
    renderList();
  });
  listTools.appendChild(foldAllBtn);
  index.appendChild(listTools);
  var list = el("div", { class: "home-list" });
  index.appendChild(list);
  var rows = {};
  var fold = store(FOLD_KEY) || {};
  function makeRow(it) {
    var row = el("button", { class: "home-row", type: "button", "aria-pressed": it.id === state.sel ? "true" : "false", "data-id": it.id });
    row.appendChild(miniSvg(it) || el("span"));
    var nm = el("span", { class: "home-row-name" });
    nm.appendChild(el("b", { text: it.name }));
    nm.appendChild(el("small", { text: it.sub || "" }));
    row.appendChild(nm);
    var n = el("span", { class: "home-row-n" });
    n.appendChild(el("b", { text: String(it.d.regions) }));
    n.appendChild(document.createTextNode(it.d.noun));
    row.appendChild(n);
    row.addEventListener("pointerenter", function () { peek(it.id); });
    row.addEventListener("pointerleave", function () { peek(null); });
    row.addEventListener("focus", function () { peek(it.id); });
    row.addEventListener("blur", function () { peek(null); });
    row.addEventListener("click", function () { select(it.id); });
    return row;
  }
  /* Groups of the current world; a folded group keeps its header (name, count) and hides its rows. */
  function renderList() {
    list.innerHTML = "";
    rows = {};
    var gs = groups.filter(function (g) { return g.world === state.world; });
    gs.forEach(function (g) {
      var inG = items.filter(function (it) { return it.group === g.id; });
      if (!inG.length) return;
      var open = !fold[g.id];
      var box = el("section", { class: "home-group" + (open ? "" : " is-folded") });
      var head = el("button", { class: "home-group-head", type: "button", "aria-expanded": open ? "true" : "false" });
      head.appendChild(el("span", { class: "home-chev", "aria-hidden": "true" }));
      head.appendChild(el("span", { class: "home-group-name", text: g.label }));
      head.appendChild(el("span", { class: "home-group-n", text: String(inG.length) }));
      if (!open && inG.some(function (it) { return it.id === state.sel; })) head.appendChild(el("span", { class: "home-group-sel", text: "· " + byId[state.sel].name }));
      head.addEventListener("click", function () {
        fold[g.id] = !fold[g.id];
        store(FOLD_KEY, fold);
        renderList();
      });
      box.appendChild(head);
      var body = el("div", { class: "home-group-body" });
      inG.forEach(function (it) { var r = makeRow(it); rows[it.id] = r; body.appendChild(r); });
      box.appendChild(body);
      list.appendChild(box);
    });
    foldAllBtn.textContent = gs.some(function (g) { return !fold[g.id]; }) ? "全部收起" : "全部展開";
    listTools.hidden = gs.length < 2;
    syncMarks();
  }
  var foot = el("div", { class: "home-foot" });
  var keys = el("div", { class: "home-keys" });
  [["點一下", "介紹"], ["再點一下", "打開"], ["↑↓", "切換"], ["Enter", "打開"], ["[ ]", "換世界"], ["Esc", "全圖"]].forEach(function (kk) {
    var s = el("span");
    s.appendChild(el("kbd", { text: kk[0] }));
    s.appendChild(document.createTextNode(" " + kk[1]));
    keys.appendChild(s);
  });
  foot.appendChild(keys);
  var ft = el("div");
  ft.appendChild(document.createTextNode("© RakinCYF · "));
  ft.appendChild(el("a", { href: "about/index.html", text: "授權與資料聲明" }));
  ft.appendChild(document.createTextNode(" · "));
  ft.appendChild(el("a", { href: "https://github.com/rakin-cheung/MapBook", target: "_blank", rel: "noopener", text: "GitHub" }));
  ft.appendChild(document.createTextNode(" · "));
  ft.appendChild(el("a", { href: "https://github.com/rakin-cheung/MapBook/issues", target: "_blank", rel: "noopener", text: "建議／修正" }));
  foot.appendChild(ft);
  index.appendChild(foot);

  /* right: card */
  var card = el("aside", { class: "hud inspector home-card", "aria-live": "polite" });
  var cardBody = el("div", { class: "home-card-body" });
  card.appendChild(cardBody);

  /* bottom: skins */
  var skinBar = el("div", { class: "hud home-skins", role: "toolbar", "aria-label": "畫面風格" });
  skinBar.appendChild(el("span", { class: "mk-layerbar-title", text: "風格" }));
  var skinBtns = {};
  SKINS.forEach(function (s) {
    var b = el("button", { class: "chip", type: "button", "aria-pressed": "false", title: s.desc || s.label });
    var sw = el("span", { class: "skin-swatch", "aria-hidden": "true" });
    (s.swatch || []).forEach(function (c) { sw.appendChild(el("i", { style: "background:" + c })); });
    b.appendChild(sw);
    b.appendChild(document.createTextNode(s.label));
    b.addEventListener("click", function () { applySkin(s.id, true); });
    skinBtns[s.id] = b;
    skinBar.appendChild(b);
  });
  var veil = el("div", { class: "mk-veil", "aria-hidden": "true" });
  [sea, svg, vignette, index, card, skinBar, veil].forEach(function (n) { root.appendChild(n); });

  /* ---------- camera: scene units → screen px ---------- */
  var state = { world: REAL, sel: null, peek: null, skin: "ck3", zones: CK3_ZONES, leaving: false, switching: false, last: {} };
  var view = { s: 1, tx: 0, ty: 0 }, tween = 0;
  function clearBox() {
    var w = global.innerWidth, h = global.innerHeight, x0 = 0, x1 = w, y1 = h;
    if (w > 760) {
      x0 = index.getBoundingClientRect().right + 8;
      x1 = card.getBoundingClientRect().left - 8;
      y1 = h - 52;
    }
    return { x: x0, y: 8, w: Math.max(200, x1 - x0), h: Math.max(160, y1 - 8) };
  }
  function fitView(wid) {
    var sc = SCENE[wid || state.world], B = clearBox(), s = Math.min(B.w / sc.w, B.h / sc.h) * 0.96;
    return { s: s, tx: B.x + (B.w - sc.w * s) / 2, ty: B.y + (B.h - sc.h * s) / 2 };
  }
  function viewFor(id) {
    var it = byId[id];
    if (!it) return fitView();
    var f = fitView(it.world);
    if (!it.at || id === "world") return f;
    var B = clearBox(), s;
    /* a small chart stays whole (just highlight); a big one zooms so about three islands fit across */
    if (it.fiction) { s = Math.max(f.s, Math.min(B.w / CELL_W, B.h / CELL_H) * 0.3); if (s === f.s) return f; }
    else s = f.s * (it.zoom || 3.1);
    return { s: s, tx: B.x + B.w / 2 - it.at[0] * s, ty: B.y + B.h / 2 - it.at[1] * s };
  }
  function apply(v) {
    view = v;
    cam.setAttribute("transform", "translate(" + v.tx.toFixed(2) + "," + v.ty.toFixed(2) + ") scale(" + v.s.toFixed(5) + ")");
    var inv = (1 / v.s).toFixed(5);
    Object.keys(marks).forEach(function (id) {
      var m = marks[id];
      if (m.it.world !== state.world) return;
      m.g.setAttribute("transform", "translate(" + m.it.at[0] + "," + m.it.at[1] + ")");
      m.inner.setAttribute("transform", "scale(" + inv + ")");
    });
  }
  function ease(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
  /* Fly: zoom on a log scale, the point under the clear-box centre moves linearly. */
  function flyTo(to, ms, done) {
    if (tween) cancelAnimationFrame(tween);
    if (REDUCED || !ms) { apply(to); layoutLabels(); if (done) done(); return; }
    var from = view, B = clearBox(), cx = B.x + B.w / 2, cy = B.y + B.h / 2;
    var p0 = [(cx - from.tx) / from.s, (cy - from.ty) / from.s], p1 = [(cx - to.tx) / to.s, (cy - to.ty) / to.s];
    var l0 = Math.log(from.s), l1 = Math.log(to.s), t0 = 0;
    function step(now) {
      if (!t0) t0 = now;
      var u = Math.min(1, (now - t0) / ms), e = ease(u);
      var s = Math.exp(l0 + (l1 - l0) * e), px = p0[0] + (p1[0] - p0[0]) * e, py = p0[1] + (p1[1] - p0[1]) * e;
      apply({ s: s, tx: cx - px * s, ty: cy - py * s });
      if (u < 1) tween = requestAnimationFrame(step);
      else { tween = 0; apply(to); layoutLabels(); if (done) done(); }
    }
    tween = requestAnimationFrame(step);
  }
  function zoomed(v, f) {
    var B = clearBox(), cx = B.x + B.w / 2, cy = B.y + B.h / 2, px = (cx - v.tx) / v.s, py = (cy - v.ty) / v.s, s = v.s * f;
    return { s: s, tx: cx - px * s, ty: cy - py * s };
  }
  /* Labels are screen-sized: put each beside its marker, avoiding every marker and earlier labels. */
  function layoutLabels() {
    var ids = Object.keys(marks).filter(function (id) { return marks[id].it.world === state.world; });
    var placed = ids.map(function (id) {
      var at = marks[id].it.at;
      return [at[0] * view.s + view.tx - 7, at[1] * view.s + view.ty - 7, 14, 14];
    });
    ids.sort(function (a, b) {
      var pa = a === state.sel ? 0 : a === state.peek ? 1 : 2, pb = b === state.sel ? 0 : b === state.peek ? 1 : 2;
      return pa - pb;
    });
    ids.forEach(function (id) {
      var m = marks[id], x = m.it.at[0] * view.s + view.tx, y = m.it.at[1] * view.s + view.ty;
      var showSub = id === state.sel || id === state.peek;
      var w = Math.max(m.it.name.length * 14 + 6, showSub ? String(m.sub.textContent).length * 9 : 0), h = showSub ? 28 : 16;
      var cands = [
        { dx: 11, dy: -2, anchor: "start", box: [x + 9, y - 13, w, h] },
        { dx: -11, dy: -2, anchor: "end", box: [x - 9 - w, y - 13, w, h] },
        { dx: 0, dy: -14, anchor: "middle", box: [x - w / 2, y - 14 - h, w, h] },
        { dx: 0, dy: 22, anchor: "middle", box: [x - w / 2, y + 9, w, h] },
        { dx: 8, dy: -12, anchor: "start", box: [x + 6, y - 24, w, h] },
        { dx: 8, dy: 20, anchor: "start", box: [x + 6, y + 8, w, h] },
        { dx: -8, dy: -12, anchor: "end", box: [x - 6 - w, y - 24, w, h] },
        { dx: -8, dy: 20, anchor: "end", box: [x - 6 - w, y + 8, w, h] }
      ];
      var pick = cands[0];
      for (var i = 0; i < cands.length; i++) {
        var bx = cands[i].box;
        var hit = placed.some(function (p) { return bx[0] < p[0] + p[2] && bx[0] + bx[2] > p[0] && bx[1] < p[1] + p[3] && bx[1] + bx[3] > p[1]; });
        if (!hit) { pick = cands[i]; break; }
      }
      placed.push(pick.box);
      m.name.setAttribute("x", pick.dx); m.name.setAttribute("y", pick.dy); m.name.setAttribute("text-anchor", pick.anchor);
      m.sub.setAttribute("x", pick.dx); m.sub.setAttribute("y", pick.dy + 13); m.sub.setAttribute("text-anchor", pick.anchor);
      m.sub.style.display = showSub ? "" : "none";
    });
  }

  /* ---------- world, peek, select, open ---------- */
  function toggleSel(map) {
    Object.keys(map).forEach(function (id) {
      map[id].classList.toggle("is-sel", id === state.sel);
      map[id].classList.toggle("is-peek", id === state.peek && id !== state.sel);
    });
  }
  function syncMarks() {
    Object.keys(marks).forEach(function (id) {
      marks[id].g.classList.toggle("is-sel", id === state.sel);
      marks[id].g.classList.toggle("is-peek", id === state.peek && id !== state.sel);
    });
    toggleSel(placePaths);
    toggleSel(isles);
    Object.keys(rows).forEach(function (id) {
      rows[id].setAttribute("aria-pressed", id === state.sel ? "true" : "false");
      rows[id].classList.toggle("is-peek", id === state.peek && id !== state.sel);
    });
    svg.classList.toggle("has-sel", !!state.sel && state.sel !== "world");
  }
  function syncWorld() {
    var w = worldById[state.world];
    root.classList.toggle("realm-fiction", w.kind === "fiction");
    Object.keys(scenes).forEach(function (id) { scenes[id].classList.toggle("is-hidden", id !== state.world); });
    worldBtn.innerHTML = "";
    worldBtn.appendChild(worldMini(w));
    var t = el("span", { class: "home-row-name" });
    t.appendChild(el("b", { text: w.label }));
    t.appendChild(el("small", { text: worldSub(w) }));
    worldBtn.appendChild(t);
    worldBtn.appendChild(el("span", { class: "home-world-n", text: worlds.length + " 個世界" }));
    worldBtn.appendChild(el("span", { class: "home-chev", "aria-hidden": "true" }));
    worldBtn.disabled = worlds.length < 2;
    worldLead.textContent = w.lead || "";
  }
  function peek(id) {
    if (state.leaving || state.switching || state.peek === id) return;
    state.peek = id;
    syncMarks();
    layoutLabels();
  }
  /* Changing world turns the page: the current scene pulls back and fades, the other one drops in. */
  function switchWorld(wid, toId) {
    if (!worldById[wid] || !scenes[wid] || state.leaving || state.switching) return;
    var first = worldItems(wid)[0];
    var target = toId || state.last[wid] || (first && first.id);
    if (wid === state.world) { if (toId) select(toId); return; }
    if (!target) return;
    state.switching = true;
    state.peek = null;
    var from = state.world;
    function swap() {
      state.world = wid;
      state.sel = target;
      state.last[wid] = target;
      syncWorld();
      renderList();
      revealRow(target);
      renderCard();
      syncUrl();
      var to = viewFor(target);
      scenes[wid].classList.add("is-out");
      apply(zoomed(to, 0.72));
      /* if anything cancels the flight, the switch must still end */
      var end = setTimeout(function () { state.switching = false; }, 1100);
      requestAnimationFrame(function () {
        scenes[wid].classList.remove("is-out");
        flyTo(to, 900, function () { clearTimeout(end); state.switching = false; });
      });
    }
    if (REDUCED) { swap(); return; }
    scenes[from].classList.add("is-out");
    flyTo(zoomed(view, 0.78), 380, function () {
      scenes[from].classList.remove("is-out");
      swap();
    });
  }
  function revealRow(id) {
    var it = byId[id];
    if (it && fold[it.group]) { fold[it.group] = false; store(FOLD_KEY, fold); renderList(); }
    if (rows[id]) rows[id].scrollIntoView({ block: "nearest" });
  }
  function select(id, opt) {
    opt = opt || {};
    var it = byId[id];
    if (!it || state.leaving || state.switching) return;
    if (it.world !== state.world) { switchWorld(it.world, id); return; }
    if (state.sel === id && !opt.force) { open(id); return; }
    state.sel = id;
    state.last[it.world] = id;
    syncMarks();
    renderCard();
    revealRow(id);
    flyTo(viewFor(id), opt.instant ? 0 : 1100);
    syncUrl();
  }
  function syncUrl() {
    try {
      var p = new URLSearchParams(location.search);
      p.delete("realm");
      if (state.world !== REAL) p.set("world", state.world); else p.delete("world");
      if (state.sel && state.sel !== "world") p.set("sel", state.sel); else p.delete("sel");
      var qs = p.toString();
      history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    } catch (e) {}
  }
  function hrefOf(it) { return it.href || "places/" + it.id + "/index.html"; }
  function open(id) {
    var it = byId[id];
    if (!it || state.leaving) return;
    var href = hrefOf(it);
    try { global.sessionStorage.setItem(NAV_KEY, JSON.stringify({ kind: "enter", from: "index", to: id, id: "", t: Date.now() })); } catch (e) {}
    if (REDUCED) { location.href = href; return; }
    state.leaving = true;
    root.classList.add("is-leaving");
    var gone = false;
    function go() { if (gone) return; gone = true; location.href = href; }
    setTimeout(go, 2200);
    var v = viewFor(id);
    flyTo(v, Math.abs(Math.log(view.s / v.s)) > 0.05 ? 700 : 0, function () {
      setTimeout(function () { veil.classList.add("is-on"); }, 260);
      flyTo(zoomed(v, id === "world" ? 1.8 : 3.2), 620, function () { setTimeout(go, 120); });
    });
  }

  /* ---------- card ---------- */
  function tile(label, value) {
    var t = el("div", { class: "tile" });
    t.appendChild(el("span", { class: "lbl", text: label }));
    var v = el("span", { class: "val" });
    var m = String(value).match(/^([\d,.–]+)\s*(.*)$/);
    if (m) { v.appendChild(el("b", { class: "num", text: m[1] })); if (m[2]) v.appendChild(el("span", { class: "unit", text: m[2] })); }
    else v.appendChild(document.createTextNode(String(value)));
    t.appendChild(v);
    return t;
  }
  function getVar(name) { return getComputedStyle(root).getPropertyValue(name).trim() || "#ffe08a"; }
  function stageSvg(it) {
    var s;
    if (it.id === "world") {
      s = sv("svg", { viewBox: "0 0 " + W + " " + H.toFixed(0), preserveAspectRatio: "xMidYMid meet", "aria-hidden": "true" });
      s.appendChild(sv("path", { class: "halo", d: DATA.world.d }));
      s.appendChild(sv("path", { d: DATA.world.d, fill: state.zones[0], style: "--i:0" }));
      Object.keys(DATA.world.places || {}).forEach(function (id, i) {
        s.appendChild(sv("path", { d: DATA.world.places[id], fill: getVar("--home-sel"), "fill-opacity": "0.55", style: "--i:" + (i + 4) }));
      });
      return s;
    }
    var t = it.d.thumb;
    if (!t) return null;
    s = sv("svg", { viewBox: "0 0 " + t.w + " " + t.h, preserveAspectRatio: "xMidYMid meet", "aria-hidden": "true" });
    s.appendChild(sv("path", { class: "halo", d: t.paths.join("") }));
    t.paths.forEach(function (d, i) { s.appendChild(sv("path", { d: d, fill: state.zones[(i * 7) % state.zones.length], style: "--i:" + Math.min(i, 40) })); });
    return s;
  }
  function renderCard() {
    var it = byId[state.sel];
    if (!it) return;
    cardBody.innerHTML = "";
    card.classList.remove("is-swap");
    void card.offsetWidth;
    card.classList.add("is-swap");
    card.scrollTop = 0;
    var head = el("div", { class: "panel-head" });
    var crest = el("div", { class: "crest", title: it.name });
    var mini = miniSvg(it);
    if (mini) crest.appendChild(mini);
    head.appendChild(crest);
    var txt = el("div", { class: "panel-head-text" });
    txt.appendChild(el("span", { class: "kicker", text: [(worldById[it.world] || {}).label, (groupById[it.group] || {}).label].filter(Boolean).join(" · ") }));
    txt.appendChild(el("h2", { text: it.name }));
    if (it.sub) txt.appendChild(el("p", { class: "home-sub", text: it.sub }));
    head.appendChild(txt);
    cardBody.appendChild(head);
    var stage = el("div", { class: "home-stage" });
    var ss = stageSvg(it);
    if (ss) stage.appendChild(ss);
    stage.appendChild(el("span", { class: "stage-badge" + (it.fiction ? " is-fiction" : ""), text: it.fiction ? "虛構" : it.d.regions + " " + it.d.noun }));
    cardBody.appendChild(stage);
    var tiles = el("div", { class: "tiles" });
    tiles.appendChild(tile(it.d.noun, it.d.regions));
    tiles.appendChild(tile("地圖模式", it.d.modes + " 種"));
    if (it.d.issues) tiles.appendChild(tile("議題", it.d.issues + " 個"));
    if (it.id === "world") tiles.appendChild(tile("詳細地圖", detailCount + " 張"));
    if (it.d.years) tiles.appendChild(tile("歷年資料", it.d.years[0] + "–" + it.d.years[1]));
    if (tiles.childNodes.length % 2) tiles.lastChild.classList.add("is-wide");
    cardBody.appendChild(tiles);
    if (it.desc) cardBody.appendChild(el("p", { class: "home-desc", text: it.desc }));
    if (it.tags && it.tags.length) {
      var chips = el("div", { class: "chips" });
      it.tags.forEach(function (t) { chips.appendChild(el("span", { class: "chip", text: t })); });
      cardBody.appendChild(chips);
    }
    var btn = el("button", { class: "mk-enter", type: "button" });
    btn.appendChild(document.createTextNode("打開" + it.name + (it.id === "world" ? "" : "地圖") + " "));
    btn.appendChild(el("span", { "aria-hidden": "true", text: "→" }));
    btn.addEventListener("click", function () { open(it.id); });
    cardBody.appendChild(btn);
    cardBody.appendChild(el("p", { class: "mk-enter-hint", text: "再點一下清單或地圖上的位置，或按 Enter" }));
    var file = el("div", { class: "home-file", title: "這張地圖的所有檔案都在這個資料夾" });
    file.appendChild(el("code", { text: "places/" + it.id + "/" }));
    cardBody.appendChild(file);
  }

  /* ---------- skins (shared with every map page) ---------- */
  function rgba(hex, op) {
    var m = String(hex || "").match(/^#?([0-9a-f]{6})$/i);
    if (!m) return hex;
    var n = parseInt(m[1], 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + op + ")";
  }
  function applySkin(id, save) {
    var s = skinById[id] || CK3;
    SKINS.forEach(function (x) { root.classList.remove("skin-" + x.id); });
    root.classList.add("skin-" + s.id);
    root.classList.toggle("mk-skinned", s.id !== "ck3");
    var st = root.style;
    st.setProperty("--home-sea", s.sea || CK3.sea);
    st.setProperty("--home-deep", s.seaDeep || CK3.seaDeep);
    st.setProperty("--home-shallow", s.seaShallow || CK3.seaShallow);
    st.setProperty("--home-land", s.land || CK3.land);
    /* dark land (night): the skin's own coast colour would vanish, so outline in its highlight colour */
    var lm = String(s.land || CK3.land).match(/^#?([0-9a-f]{6})$/i), ln = lm ? parseInt(lm[1], 16) : 0xffffff;
    var lum = lm ? (0.3 * (ln >> 16) + 0.59 * ((ln >> 8) & 255) + 0.11 * (ln & 255)) / 255 : 1;
    st.setProperty("--home-coast", lum < 0.25 ? rgba(s.sel || CK3.sel, 0.5) : (s.coastLine && s.coastLine.color) || CK3.coastLine.color);
    st.setProperty("--home-sel", s.sel || CK3.sel);
    var gr = s.grid || CK3.grid;
    st.setProperty("--home-grid", rgba(gr.color, Math.min(0.4, (gr.op || 0.1) * 1.6)));
    state.skin = s.id;
    state.zones = s.zones && s.zones.length ? s.zones : CK3_ZONES;
    Object.keys(skinBtns).forEach(function (k) { skinBtns[k].setAttribute("aria-pressed", k === s.id ? "true" : "false"); });
    if (save) { try { global.localStorage.setItem(SKIN_KEY, s.id); } catch (e) {} }
    if (state.sel) renderCard();
  }

  /* ---------- keyboard ---------- */
  function visibleOrder() {
    return worldItems(state.world).filter(function (it) { return !fold[it.group] || it.id === state.sel; }).map(function (it) { return it.id; });
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.ctrlKey || ev.metaKey || ev.altKey || state.leaving) return;
    if (ev.key === "Escape" && !worldMenu.hidden) { openMenu(false); return; }
    var order = visibleOrder(), i = order.indexOf(state.sel);
    if (ev.key === "ArrowDown" || ev.key === "ArrowRight") { if (order.length) { ev.preventDefault(); select(order[(i + 1) % order.length]); } }
    else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") { if (order.length) { ev.preventDefault(); select(order[(i - 1 + order.length) % order.length]); } }
    else if (ev.key === "Enter" && document.activeElement && document.activeElement.tagName !== "BUTTON" && state.sel) { ev.preventDefault(); open(state.sel); }
    else if (ev.key === "[" || ev.key === "]" || ev.key === "PageUp" || ev.key === "PageDown") {
      if (worlds.length < 2) return;
      var wi = worlds.map(function (w) { return w.id; }).indexOf(state.world), dir = ev.key === "[" || ev.key === "PageUp" ? -1 : 1;
      ev.preventDefault();
      switchWorld(worlds[(wi + dir + worlds.length) % worlds.length].id);
    }
    else if (ev.key === "Escape" || ev.key === "0" || ev.key === "Home") {
      if (worldById[state.world].kind === "real" && byId.world) select("world"); else flyTo(fitView(), 900);
    }
  });
  var resizeT = 0;
  global.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { apply(viewFor(state.sel)); layoutLabels(); }, 120);
  });
  /* Back button from a map: the page may come back from the cache with the leaving state still on. */
  global.addEventListener("pageshow", function (ev) {
    if (!ev.persisted) return;
    state.leaving = false;
    root.classList.remove("is-leaving");
    veil.classList.remove("is-on");
    apply(viewFor(state.sel));
    layoutLabels();
  });

  /* ---------- start ---------- */
  var startSkin = (query.get && query.get("skin")) || null;
  try { startSkin = startSkin || global.localStorage.getItem(SKIN_KEY); } catch (e) {}
  applySkin(skinById[startSkin] ? startSkin : "ck3", !!(query.get && query.get("skin")));
  var nav = null;
  try {
    nav = JSON.parse(global.sessionStorage.getItem(NAV_KEY) || "null");
    global.sessionStorage.removeItem(NAV_KEY);
    if (!nav || nav.to !== "index" || Date.now() - nav.t > 60000) nav = null;
  } catch (e) { nav = null; }
  var qWorld = query.get && query.get("world");
  var first = (nav && byId[nav.from] && nav.from) || (query.get && byId[query.get("sel")] && query.get("sel"));
  if (!first && scenes[qWorld] && worldItems(qWorld)[0]) first = worldItems(qWorld)[0].id;
  if (!first) first = byId.world ? "world" : items[0].id;
  state.sel = first;
  state.world = byId[first].world;
  state.last[state.world] = first;
  syncWorld();
  renderList();
  renderCard();
  requestAnimationFrame(function () {
    var target = viewFor(first);
    if (nav && !REDUCED) {
      /* came back from a map: start close over it in the dark, then pull out */
      apply(zoomed(target, 3.2));
      veil.classList.add("is-on", "is-instant");
      root.classList.remove("is-intro");
      requestAnimationFrame(function () {
        veil.classList.remove("is-instant");
        veil.classList.remove("is-on");
        flyTo(target, 1100);
      });
    } else {
      apply(zoomed(fitView(), 0.92));
      layoutLabels();
      requestAnimationFrame(function () {
        root.classList.remove("is-intro");
        flyTo(target, first === "world" ? 900 : 1300);
      });
    }
  });
  global.MapKitHome = { select: select, open: open, applySkin: applySkin, switchWorld: switchWorld, state: state };
})(window);
