/* Map kit engine: project lon/lat, full-window SVG map, HUD, pan/zoom.
   Place data comes from MapKitPlace.* scripts. Do not hard-code a country here. */
(function (global) {
  "use strict";

  var DEFAULT_RAMP = ["#F0E2D0", "#D2A57A", "#A86A3C", "#6E3D1C", "#3A1E0C"];
  var LAND = "#e6dcc8";
  var PORT_FILL = "#0072B2";
  var SEA = "#1b2e35";
  var SEL_STROKE = "#FFE08A";
  var MAX_ZOOM = 10;
  var OUT_PAD = 1.2;
  var URL_SYNC_MS = 250;
  var CMP_B = "#4fb8cf";
  /* Project layout: every map is a folder places/<id>/ whose page is index.html; the catalog is index.html at the root.
     The root is found from this script's own address (<root>/js/map-kit.js), so links work from any page and on file://
     (where a folder URL would show a file listing, so links always name index.html). */
  var SCRIPT_SRC = (global.document && global.document.currentScript && global.document.currentScript.src) || "";
  var ROOT_URL = SCRIPT_SRC ? SCRIPT_SRC.replace(/js\/map-kit\.js(?:[?#].*)?$/, "") : "../../";
  function pageHref(id) {
    return ROOT_URL + (id === "index" ? "index.html" : "places/" + encodeURIComponent(id) + "/index.html");
  }

  function place() { return global.MapKitPlace || {}; }
  /* js/icons.js names its images from the project root ("icons/cut/…"); pages live in places/<id>/, so resolve them once. */
  var iconSet = null;
  function rootPath(src) { return !src || /^(?:[a-z]+:|\/|\.\.?\/)/i.test(src) ? src : ROOT_URL + src; }
  function icons() {
    if (iconSet || !global.MapKitIcons) return iconSet || {};
    iconSet = {};
    Object.keys(global.MapKitIcons).forEach(function (k) {
      var v = global.MapKitIcons[k];
      if (k === "buttons" && v) {
        var b = {};
        Object.keys(v).forEach(function (n) { b[n] = rootPath(v[n]); });
        iconSet[k] = b;
      } else if (v && typeof v === "object" && v.imageSrc) {
        iconSet[k] = Object.assign({}, v, { imageSrc: rootPath(v.imageSrc) });
      } else iconSet[k] = v;
    });
    return iconSet;
  }
  /* Visual skins (js/skins.js). Optional: without it the engine keeps its built-in CK3 look. */
  function skinDefs() { return (global.MapKitSkins && global.MapKitSkins.items) || []; }

  function hexToRgb(hex) {
    var h = String(hex || "#888").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbToHex(c) {
    return "#" + c.map(function (n) {
      n = Math.max(0, Math.min(255, Math.round(n)));
      return (n < 16 ? "0" : "") + n.toString(16);
    }).join("");
  }
  /* Skin colour treatment for data fills: keeps hue and class order, only shifts saturation/lightness or washes toward paper. */
  function toneColor(hex, t) {
    if (!t || !/^#?[0-9a-f]{3,6}$/i.test(String(hex))) return hex;
    var c = hexToRgb(hex).map(function (n) { return n / 255; });
    var max = Math.max(c[0], c[1], c[2]), min = Math.min(c[0], c[1], c[2]);
    var l = (max + min) / 2, s = 0, h = 0, d = max - min;
    if (d) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === c[0]) h = (c[1] - c[2]) / d + (c[1] < c[2] ? 6 : 0);
      else if (max === c[1]) h = (c[2] - c[0]) / d + 2;
      else h = (c[0] - c[1]) / d + 4;
      h /= 6;
    }
    s = Math.max(0, Math.min(1, s * (t.sat == null ? 1 : t.sat)));
    if (t.light) l = t.light > 0 ? l + (1 - l) * t.light : l * (1 + t.light);
    function hue(p, q, x) {
      if (x < 0) x += 1;
      if (x > 1) x -= 1;
      if (x < 1 / 6) return p + (q - p) * 6 * x;
      if (x < 1 / 2) return q;
      if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
      return p;
    }
    var out;
    if (!s) out = [l, l, l];
    else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
      out = [hue(p, q, h + 1 / 3), hue(p, q, h), hue(p, q, h - 1 / 3)];
    }
    out = out.map(function (n) { return n * 255; });
    if (t.mix && t.mixAmt) {
      var m = hexToRgb(t.mix);
      out = out.map(function (n, i) { return n + (m[i] - n) * t.mixAmt; });
    }
    return rgbToHex(out);
  }

  function project(lon, lat, proj) {
    var cos = Math.cos((proj.standardParallel * Math.PI) / 180);
    var scale = proj.innerWidth / ((proj.lonMax - proj.lonMin) * cos);
    var x = proj.pad[0] + (lon - proj.lonMin) * cos * scale;
    var y = proj.pad[1] + (proj.latMax - lat) * scale;
    return [x, y];
  }

  function viewSize(proj) {
    var cos = Math.cos((proj.standardParallel * Math.PI) / 180);
    var scale = proj.innerWidth / ((proj.lonMax - proj.lonMin) * cos);
    var innerH = (proj.latMax - proj.latMin) * scale;
    return {
      w: proj.innerWidth + proj.pad[0] + proj.pad[2],
      h: innerH + proj.pad[1] + proj.pad[3],
      scale: scale,
      cos: cos
    };
  }

  function ringToD(ring, proj) {
    if (!ring || ring.length < 4) return "";
    var p0 = project(ring[0][0], ring[0][1], proj);
    var d = "M" + p0[0].toFixed(1) + "," + p0[1].toFixed(1);
    for (var i = 1; i < ring.length; i++) {
      var p = project(ring[i][0], ring[i][1], proj);
      d += "L" + p[0].toFixed(1) + "," + p[1].toFixed(1);
    }
    return d + "Z";
  }

  var pathDCache = typeof WeakMap === "function" ? new WeakMap() : null;
  function cachedPathD(obj, proj, build) {
    if (pathDCache && obj) {
      var hit = pathDCache.get(obj);
      if (hit && hit.proj === proj) return hit.d;
    }
    var d = build();
    if (pathDCache && obj) pathDCache.set(obj, { proj: proj, d: d });
    return d;
  }
  function geomToD(geom, proj) {
    if (!geom) return "";
    return cachedPathD(geom, proj, function () {
      var i, j, d = "";
      if (geom.type === "Polygon") {
        for (i = 0; i < geom.coordinates.length; i++) d += ringToD(geom.coordinates[i], proj);
        return d;
      }
      if (geom.type === "MultiPolygon") {
        for (i = 0; i < geom.coordinates.length; i++) {
          for (j = 0; j < geom.coordinates[i].length; j++) d += ringToD(geom.coordinates[i][j], proj);
        }
        return d;
      }
      return "";
    });
  }

  function lineToD(coords, proj) {
    if (!coords || coords.length < 2) return "";
    return cachedPathD(coords, proj, function () {
      var p0 = project(coords[0][0], coords[0][1], proj);
      var d = "M" + p0[0].toFixed(1) + "," + p0[1].toFixed(1);
      var i, p;
      for (i = 1; i < coords.length; i++) {
        p = project(coords[i][0], coords[i][1], proj);
        d += "L" + p[0].toFixed(1) + "," + p[1].toFixed(1);
      }
      return d;
    });
  }

  /* Fisher–Jenks natural breaks: returns k+1 bounds [min, ..., max]. */
  function jenksBreaks(values, k) {
    var data = values.slice().sort(function (a, b) { return a - b; });
    var n = data.length, i, j, m;
    if (!n) return [];
    var uniq = data.filter(function (v, idx) { return idx === 0 || v !== data[idx - 1]; }).length;
    k = Math.max(1, Math.min(k, uniq));
    var lower = [], variance = [];
    for (i = 0; i <= n; i++) {
      lower.push(new Array(k + 1).fill(0));
      variance.push(new Array(k + 1).fill(i === 0 ? 0 : Infinity));
    }
    for (j = 1; j <= k; j++) { lower[1][j] = 1; variance[1][j] = 0; }
    for (m = 2; m <= n; m++) {
      var s1 = 0, s2 = 0, w = 0, v = 0;
      for (var l = 1; l <= m; l++) {
        var i3 = m - l + 1, val = data[i3 - 1];
        s2 += val * val; s1 += val; w++;
        v = s2 - (s1 * s1) / w;
        if (i3 > 1) {
          for (j = 2; j <= k; j++) {
            if (variance[m][j] >= v + variance[i3 - 1][j - 1]) {
              lower[m][j] = i3;
              variance[m][j] = v + variance[i3 - 1][j - 1];
            }
          }
        }
      }
      lower[m][1] = 1;
      variance[m][1] = v;
    }
    var breaks = new Array(k + 1);
    breaks[k] = data[n - 1];
    breaks[0] = data[0];
    var idx = n;
    for (j = k; j >= 2; j--) {
      idx = lower[idx][j] - 1;
      breaks[j - 1] = data[idx - 1];
    }
    return breaks;
  }

  function pickColors(ramp, k) {
    if (k <= 1) return [ramp[Math.floor((ramp.length - 1) / 2) + 1] || ramp[ramp.length - 1]];
    var out = [];
    for (var i = 0; i < k; i++) out.push(ramp[Math.round(i * (ramp.length - 1) / (k - 1))]);
    return out;
  }

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") n.textContent = attrs[k];
        else if (attrs[k] !== null && attrs[k] !== undefined && attrs[k] !== false) {
          n.setAttribute(k, attrs[k] === true ? "" : String(attrs[k]));
        }
      });
    }
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function svgEl(tag, attrs) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") n.textContent = attrs[k];
        else if (k === "href") n.setAttributeNS("http://www.w3.org/1999/xlink", "href", attrs[k]);
        else if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, String(attrs[k]));
      });
    }
    return n;
  }

  function fmtInt(n) { return Math.round(n).toLocaleString("zh-Hant"); }

  function fmtPct(n) {
    if (n == null || !isFinite(n)) return "—";
    var x = n * 100;
    if (x > 0 && x < 0.05) return "<0.1%";
    return x.toFixed(1) + "%";
  }

  function btnIco(name, px) {
    px = px || 24;
    var src = (icons().buttons || {})[name];
    if (!src) return null;
    return el("img", { class: "btn-ico", src: src, alt: "", width: String(px), height: String(px) });
  }

  function labelChip(label, iconName, px) {
    var btn = el("button", { class: "chip", type: "button" });
    var ico = iconName ? btnIco(iconName, px || 24) : null;
    if (ico) btn.appendChild(ico);
    btn.appendChild(document.createTextNode(label));
    return btn;
  }

  function joinPath() {
    var parts = Array.prototype.slice.call(arguments).filter(Boolean);
    return parts.join("/").replace(/\/{2,}/g, "/");
  }

  /* Tileable value noise rendered once to a data URL, so any place (real or invented) gets paper and sea texture without asset files. */
  function noiseTexture(px, seed, octaves, tint, contrast) {
    var c = document.createElement("canvas");
    c.width = c.height = px;
    var ctx = c.getContext && c.getContext("2d");
    if (!ctx) return null;
    var s = seed >>> 0;
    function rnd() {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    var layers = octaves.map(function (o) {
      var n = o[0], grid = new Float32Array(n * n);
      for (var i = 0; i < grid.length; i++) grid[i] = rnd();
      return { n: n, w: o[1], grid: grid };
    });
    var img = ctx.createImageData(px, px), d = img.data, x, y, k;
    for (y = 0; y < px; y++) {
      for (x = 0; x < px; x++) {
        var v = 0;
        for (k = 0; k < layers.length; k++) {
          var L = layers[k], gx = x / px * L.n, gy = y / px * L.n;
          var x0 = Math.floor(gx), y0 = Math.floor(gy);
          var fx = gx - x0, fy = gy - y0;
          fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
          var x1 = (x0 + 1) % L.n, y1 = (y0 + 1) % L.n;
          var a = L.grid[y0 * L.n + x0], b = L.grid[y0 * L.n + x1];
          var c2 = L.grid[y1 * L.n + x0], e = L.grid[y1 * L.n + x1];
          v += L.w * ((a + (b - a) * fx) * (1 - fy) + (c2 + (e - c2) * fx) * fy);
        }
        var i4 = (y * px + x) * 4;
        var dv = Math.max(0, Math.min(1, 0.5 + (v - 0.5) * contrast));
        d[i4] = tint[0]; d[i4 + 1] = tint[1]; d[i4 + 2] = tint[2];
        d[i4 + 3] = Math.round(dv * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    try { return c.toDataURL("image/png"); } catch (err) { return null; }
  }

  function drawIcon(parent, id, x, y, size, extraClass, tone) {
    var spec = icons()[id] || {};
    tone = tone || {};
    var g = svgEl("g", {
      class: "mk-icon mk-icon-" + id + (extraClass ? " " + extraClass : ""),
      "data-icon": id,
      transform: "translate(" + x + "," + y + ")",
      "pointer-events": "none"
    });
    if (spec.imageSrc) {
      var r = size / 2;
      g.appendChild(svgEl("circle", { cy: size * 0.07, r: r, fill: "#0b0703", "fill-opacity": 0.45 }));
      g.appendChild(svgEl("circle", { r: r, fill: tone.disc || "#efe4c8", stroke: tone.ring || "#3a2812", "stroke-width": size * (tone.ringW || 0.075) }));
      g.appendChild(svgEl("circle", { r: r * 0.8, fill: "none", stroke: tone.inner || "#b48a45", "stroke-width": size * 0.03, "stroke-opacity": 0.7 }));
      /* cut PNGs carry ~20% transparent margin plus a sticker rim; oversize so the glyph fills the token */
      var half = size * 0.56;
      var img = svgEl("image", { x: -half, y: -half, width: half * 2, height: half * 2, href: spec.imageSrc });
      img.setAttributeNS("http://www.w3.org/1999/xlink", "href", spec.imageSrc);
      g.appendChild(img);
    } else {
      var s = size / 24;
      var inner = svgEl("g", { transform: "translate(" + (-12 * s) + "," + (-12 * s) + ") scale(" + s + ")" });
      (spec.shapes || []).forEach(function (sh) {
        var node;
        if (sh.type === "circle") {
          node = svgEl("circle", { cx: sh.cx, cy: sh.cy, r: sh.r, fill: sh.fill || spec.fill });
        } else {
          var attrs = { d: sh.d, fill: sh.fill == null ? (spec.fill || "#ccc") : sh.fill };
          if (sh.stroke) attrs.stroke = sh.stroke;
          if (sh["stroke-width"]) attrs["stroke-width"] = sh["stroke-width"];
          if (sh["stroke-linecap"]) attrs["stroke-linecap"] = sh["stroke-linecap"];
          node = svgEl("path", attrs);
        }
        inner.appendChild(node);
      });
      /* light halo so icons read on any fill */
      var halo = svgEl("circle", { r: size * 0.62, fill: "none", stroke: spec.stroke || "#f3ead8", "stroke-width": 1.2, "stroke-opacity": 0.85, "pointer-events": "none" });
      g.appendChild(halo);
      g.appendChild(inner);
      if (tone.ring) {
        g.appendChild(svgEl("circle", { r: size * 0.47, fill: "none", stroke: tone.ring, "stroke-width": size * (tone.ringW || 0.075) * 1.2 }));
        g.appendChild(svgEl("circle", { r: size * 0.38, fill: "none", stroke: tone.inner, "stroke-width": size * 0.03, "stroke-opacity": 0.8 }));
      }
    }
    parent.appendChild(g);
    return g;
  }

  function tokenIcon(id, px, tone) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "mk-icon mk-token");
    svg.setAttribute("viewBox", "-14 -14 28 28");
    svg.setAttribute("width", String(px || 22));
    svg.setAttribute("height", String(px || 22));
    drawIcon(svg, id, 0, 0, 24, null, tone);
    return svg;
  }

  function htmlIcon(id, px) {
    px = px || 22;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "mk-icon mk-icon-" + id);
    svg.setAttribute("data-icon", id);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(px));
    svg.setAttribute("height", String(px));
    var spec = icons()[id] || {};
    if (spec.imageSrc) {
      var img = document.createElementNS("http://www.w3.org/2000/svg", "image");
      img.setAttribute("href", spec.imageSrc);
      img.setAttribute("width", "24");
      img.setAttribute("height", "24");
      svg.appendChild(img);
      return svg;
    }
    (spec.shapes || []).forEach(function (sh) {
      var node;
      if (sh.type === "circle") {
        node = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        node.setAttribute("cx", sh.cx); node.setAttribute("cy", sh.cy); node.setAttribute("r", sh.r);
        node.setAttribute("fill", sh.fill || spec.fill);
      } else {
        node = document.createElementNS("http://www.w3.org/2000/svg", "path");
        node.setAttribute("d", sh.d);
        node.setAttribute("fill", sh.fill == null ? (spec.fill || "#ccc") : sh.fill);
        if (sh.stroke) node.setAttribute("stroke", sh.stroke);
        if (sh["stroke-width"]) node.setAttribute("stroke-width", sh["stroke-width"]);
        if (sh["stroke-linecap"]) node.setAttribute("stroke-linecap", sh["stroke-linecap"]);
      }
      svg.appendChild(node);
    });
    return svg;
  }

  function boot(rootId) {
    var data = place();
    var root = document.getElementById(rootId);
    if (!root || !data.config) {
      if (root) root.textContent = "找不到地方資料。請確認已載入 places/<id>/ 的腳本。";
      return;
    }

    var cfg = data.config;
    /* Opt-in atlas UI (see the "Opt-in atlas features" block below). Absent keys keep the classic layout. */
    var UI = cfg.ui || {};
    var FLY = UI.camera === "fly";
    /* config.maxZoom (optional, > 1): a world map needs to zoom much further than a country map. One page boots once. */
    if (typeof cfg.maxZoom === "number" && cfg.maxZoom > 1) MAX_ZOOM = cfg.maxZoom;
    var proj = cfg.projection;
    var size = viewSize(proj);
    var theme = cfg.theme || {};
    /* Built-in look (CK3). Skins in js/skins.js override any of these keys; nested objects are replaced whole. */
    var CK3_SKIN = {
      id: "ck3", label: "古典海圖", desc: "預設：深海、羊皮紙與金框",
      swatch: ["#1b2e35", "#e6dcc8", "#c9a45c"],
      land: theme.land || LAND, sea: theme.sea || SEA,
      seaDeep: theme.seaDeep || "#0f1c21", seaShallow: theme.seaShallow || "#4f8088",
      seaGlow: "#6f9ea4", seaGlowAmt: 0.12,
      seaTex: [150, 200, 205], seaNoise: [[3, 0.5], [7, 0.3], [40, 0.2]], seaContrast: 2.0, seaTexOp: 0.16,
      paperTint: [92, 62, 30], paperNoise: [[4, 0.3], [9, 0.25], [32, 0.25], [128, 0.2]], paperContrast: 1.7, paperOp: 0.34,
      waves: { kind: "ck3", color: "#d9ecee", op: 0.13 },
      grid: { color: "#d8e6e8", op: 0.09, w: 0.6 },
      glow: [[26, 0.16], [14, 0.2], [6, 0.32]],
      rings: { color: "#e3f1ee", ops: [0.34, 0.2, 0.1] },
      coastHi: { color: "#efe2bf", op: 0.4, w: 3.2 },
      coastLine: { color: "#1c130b", w: 1.5, op: 0.9 },
      regionStroke: { color: "#2a1d12", op: 0.72, w: 0.9 },
      bevel: true, sel: "#FFE08A", hover: "#FFF3C4",
      tones: null, tone: null, zones: null, deco: []
    };
    var SKINS = [CK3_SKIN].concat(skinDefs().filter(function (s) { return s && s.id && s.id !== "ck3"; }));
    var skinById = {};
    SKINS.forEach(function (s) { skinById[s.id] = s; });
    var SK = CK3_SKIN, SEA_DEEP, SEA_SHALLOW, PAPER_TEX, SEA_TEX, texCache = {};
    function setSkinVars(id) {
      SK = Object.assign({}, CK3_SKIN, skinById[id] || CK3_SKIN);
      LAND = SK.land; SEA = SK.sea; SEA_DEEP = SK.seaDeep; SEA_SHALLOW = SK.seaShallow; SEL_STROKE = SK.sel;
      if (!texCache[SK.id]) {
        texCache[SK.id] = {
          paper: noiseTexture(256, 7, SK.paperNoise, SK.paperTint, SK.paperContrast),
          sea: noiseTexture(256, 23, SK.seaNoise, SK.seaTex, SK.seaContrast)
        };
      }
      PAPER_TEX = texCache[SK.id].paper;
      SEA_TEX = texCache[SK.id].sea;
    }
    setSkinVars("ck3");
    var geomById = {};
    (data.geometry && data.geometry.features || []).forEach(function (f) {
      geomById[f.properties.id] = f;
    });
    var regions = (data.indicators && data.indicators.regions) || [];
    var regionById = {};
    regions.forEach(function (r) { regionById[r.id] = r; });
    /* Hinterland outside this place's regions: drawn as muted land, never selectable or coloured by metrics. */
    var contextLand = data.contextLand || {};
    var contextLandFeats = contextLand.features || [];
    var contextFadeCache = null;
    var points = (data.points && data.points.items) || [];
    var nationalRt = (data.points && data.points.nationalTotal) || 0;
    var PT_UNIT = (data.points && data.points.unit) || "千R/T";
    var PT_YEAR = (data.points && data.points.year) || "";
    var LINE_LABELS = Object.assign({ hsr: "高速鐵路", main: "鐵路幹線", branch: "鐵路支線", subway: "地鐵", light_rail: "輕鐵", expressway: "高速公路", national: "國道" }, cfg.lineLabels || {});
    /* One importance language for every facility: crimson = national gateway, blue = regional, grey = local. */
    var TONES;
    function buildTones() {
      TONES = Object.assign({
        gateway: { ring: "#7a1a12", inner: "#e6c17a", disc: "#f7ecd2", ringW: 0.1 },
        regional: { ring: "#1d4a68", inner: "#8fb9cf", disc: "#e9eee8" },
        local: { ring: "#6a6255", inner: "#b3a892", disc: "#d9d0bd", ringW: 0.06 }
      }, theme.tones || {}, SK.tones || {});
    }
    buildTones();
    var portTiers = (cfg.portTiers || []).slice().sort(function (a, b) { return b.min - a.min; });
    function portTier(pt) {
      for (var i = 0; i < portTiers.length; i++) if ((pt.rt || 0) >= portTiers[i].min) return portTiers[i];
      return null;
    }
    /* Skins may give airports their own tones (airGateway / airLocal) so a port-only accent stays port-only. */
    function airportTone(ap) {
      return ap.category === "international" ? (TONES.airGateway || TONES.gateway) : (TONES.airLocal || TONES.local);
    }
    var airports = (data.airports && data.airports.items) || [];
    var airportById = {};
    airports.forEach(function (a) { airportById[a.id] = a; });
    var railways = (data.railways && data.railways.items) || [];
    var railwayById = {};
    railways.forEach(function (a) { railwayById[a.id] = a; });
    var metro = (data.metro && data.metro.items) || [];
    var metroById = {};
    metro.forEach(function (a) {
      metroById[a.id] = a;
      if (!railwayById[a.id]) railwayById[a.id] = a;
    });
    var roads = (data.roads && data.roads.items) || [];
    var roadById = {};
    roads.forEach(function (a) { roadById[a.id] = a; });
    var base = cfg.basePath || "";
    var query = {};
    try { query = new URLSearchParams(location.search); } catch (e) { query = { get: function () { return null; } }; }

    /* Metrics: place data supplies values per region; the engine only classifies, colours and formats. */
    var metricsDef = data.metrics || {};
    var regionNoun = metricsDef.regionNoun || "地區";
    var metricItems = (metricsDef.items || []).slice();
    var metricById = {};
    /* Issues (議題) are question-led views; each may bring its own categorical metric. */
    var issueDef = data.issues || {};
    var issues = issueDef.items || [];
    var issueById = {};
    issues.forEach(function (it) {
      issueById[it.id] = it;
      if (it.metric) {
        it.metric.id = it.metric.id || "issue-" + it.id;
        it.metric.hidden = true;
        it.metric.label = it.metric.label || it.label;
        metricItems.push(it.metric);
        it.colorView = it.metric.id;
      }
    });
    function normCell(x) {
      if (typeof x === "string") return { cat: x, status: null };
      if (typeof x === "number" && isFinite(x)) return x === 0 ? { v: 0, status: "zero" } : { v: x };
      if (x == null || typeof x !== "object") return { status: "missing" };
      if (typeof x.v === "number" && isFinite(x.v)) return { v: x.v, extra: x.extra, status: x.v === 0 ? "zero" : null, why: x.why, year: x.year, q: x.quality };
      return { status: x.status || "missing", why: x.why, extra: x.extra, year: x.year };
    }
    /* ---------- time (data.history): yearly series per metric, opt-in ----------
       P.history = { years: [..], nationalLabel, items: { <key>: { years?, values: { <regionId>: [..] }, national: [..], breaks: [{ year, note }], basis, src } } }
       A metric links to it with history: true (key = metric id) or history: "<key>". */
    var HISTORY = data.history && data.history.items ? data.history : null;
    function histOf(m) {
      if (!HISTORY || m.categories || m.overview || !m.history) return null;
      var key = m.history === true ? m.id : m.history;
      var it = HISTORY.items[key];
      if (!it) return null;
      var years = it.years || HISTORY.years || [];
      var avail = {};
      years.forEach(function (y, i) {
        avail[y] = Object.keys(it.values || {}).some(function (rid) { return regionById[rid] && it.values[rid][i] != null; });
      });
      return {
        key: key, years: years, values: it.values || {}, national: it.national || null, breaks: it.breaks || [],
        basis: it.basis || "", src: it.src || null, avail: avail,
        yearsWithData: years.filter(function (y) { return avail[y]; })
      };
    }
    /* One set of class breaks across every year, so a colour means the same value whichever year is shown. */
    function poolBreaks(m) {
      var all = [];
      Object.keys(m._hist.values).forEach(function (rid) {
        if (!regionById[rid]) return;
        m._hist.values[rid].forEach(function (v) { if (typeof v === "number" && isFinite(v) && v !== 0) all.push(v); });
      });
      regions.forEach(function (r) { var c = m._cells[r.id]; if (c && c.status == null) all.push(c.v); });
      if (all.length < 4) return null;
      all.sort(function (a, b) { return a - b; });
      var sample = all.length > 400 ? [] : all;
      if (all.length > 400) for (var i = 0; i < 400; i++) sample.push(all[Math.round(i * (all.length - 1) / 399)]);
      var b = jenksBreaks(sample, m.classes || 5);
      b[0] = all[0]; b[b.length - 1] = all[all.length - 1];
      return b;
    }
    var QUALITY_TEXT = { prelim: "暫定", estimate: "推估", canon: "原文", inferred: "推測", fiction: "虛構" };
    function qualityOf(m, c) {
      var q = (c && c.q) || (m && m.quality);
      return QUALITY_TEXT[q] ? q : null;
    }
    function classifyCategories(m) {
      var idx = {};
      m.categories.forEach(function (c, i) { idx[c.id] = i; });
      m._colors = m.categories.map(function (c) { return c.color; });
      m._counts = m.categories.map(function () { return 0; });
      m._status = { zero: 0, missing: 0, suppressed: 0 };
      m._ranked = [];
      regions.forEach(function (r) {
        var c = m._cells[r.id];
        if (c.cat != null && idx[c.cat] == null) c.status = "missing";
        if (c.status) { m._status[c.status]++; c.cls = c.status; return; }
        c.cls = idx[c.cat];
        m._counts[c.cls]++;
      });
    }
    function classify(m) {
      if (m.categories) { classifyCategories(m); return; }
      var okIds = regions.filter(function (r) { return m._cells[r.id].status == null; }).map(function (r) { return r.id; });
      var vals = okIds.map(function (id) { return m._cells[id].v; });
      m._breaks = m._poolBreaks || jenksBreaks(vals, m.classes || 5);
      m._newest = 0;
      okIds.forEach(function (id) { var y = m._cells[id].year; if (y > m._newest) m._newest = y; });
      var k = Math.max(1, m._breaks.length - 1);
      m._colors = pickColors(m.ramp || DEFAULT_RAMP, k);
      m._counts = new Array(k).fill(0);
      m._status = { zero: 0, missing: 0, suppressed: 0 };
      regions.forEach(function (r) {
        var c = m._cells[r.id];
        if (c.status) { m._status[c.status] = (m._status[c.status] || 0) + 1; c.cls = c.status; return; }
        var i = 0;
        while (i < k - 1 && c.v > m._breaks[i + 1]) i++;
        c.cls = i;
        m._counts[i]++;
      });
      m._ranked = okIds.slice().sort(function (a, b) { return m._cells[b].v - m._cells[a].v; });
    }
    metricItems.forEach(function (m) {
      metricById[m.id] = m;
      var raw = m.values;
      if (!raw && m.field) {
        raw = {};
        regions.forEach(function (r) { raw[r.id] = r[m.field]; });
      }
      m._cells = {};
      regions.forEach(function (r) { m._cells[r.id] = normCell(raw ? raw[r.id] : undefined); });
      m._latestCells = m._cells;
      m._hist = histOf(m);
      if (m._hist) m._poolBreaks = poolBreaks(m);
      if (!m.overview) classify(m);
      if (m._colors) m._baseColors = m._colors.slice();
    });
    var histMetrics = metricItems.filter(function (m) { return m._hist; });
    /* state.year: null = each region's latest value (the metric's own values); a number = that year from history. */
    function cellsForYear(m, y) {
      var h = m._hist, i = h.years.indexOf(y), out = {};
      regions.forEach(function (r) {
        var arr = h.values[r.id], v = arr && i >= 0 ? arr[i] : null;
        out[r.id] = v == null ? { status: "missing", why: y + " 年無資料", year: y } : normCell({ v: v, year: y, quality: m.quality });
      });
      return out;
    }
    function applyYear() {
      histMetrics.forEach(function (m) {
        m._cells = state.year == null ? m._latestCells : cellsForYear(m, state.year);
        classify(m);
        m._baseColors = m._colors.slice();
      });
      deltaCache = {};
      recolorMetrics();
    }
    /* Change view: annual average growth (change: "pct", default) or difference (change: "diff") over the last `span` years. */
    var TL = cfg.timeline || {};
    var SPAN = TL.span || 5;
    var DIV_RAMP = TL.divergingRamp || ["#8c3b2a", "#c98a68", "#e6dcc4", "#8fb3a3", "#2f6458"];
    var DELTA_LABELS = ["明顯下降", "下降", "持平", "上升", "明顯上升"];
    var deltaCache = {};
    function lastIdx(arr, upto) {
      for (var i = upto == null ? arr.length - 1 : upto; i >= 0; i--) if (arr[i] != null) return i;
      return -1;
    }
    function crossesBreak(h, y0, y1) {
      return h.breaks.some(function (b) { return b.year > y0 && b.year <= y1; });
    }
    function changeBetween(m, arr, h, end, span) {
      if (end < 0 || arr[end] == null) return null;
      var y1 = h.years[end], b = -1;
      for (var i = 0; i < end; i++) if (arr[i] != null && h.years[i] >= y1 - span) { b = i; break; }
      if (b < 0 || crossesBreak(h, h.years[b], y1)) return null;
      var v0 = arr[b], v1 = arr[end], gap = y1 - h.years[b], x = null;
      if (gap < 1) return null;
      if (m.change === "diff") x = v1 - v0;
      else if (v0 > 0 && v1 > 0) x = (Math.pow(v1 / v0, 1 / gap) - 1) * 100;
      return x != null && isFinite(x) ? { v: x, from: h.years[b], to: y1, v0: v0, v1: v1 } : null;
    }
    function fmtChange(m, x) {
      var sign = x > 0 ? "+" : x < 0 ? "−" : "±";
      var a = Math.abs(x);
      if (m.change === "diff") return sign + a.toFixed(m.changeDigits == null ? 1 : m.changeDigits) + " " + (m.changeUnit || "");
      return sign + a.toFixed(a < 10 ? 1 : 0) + "%/年";
    }
    function deltaOf(m) {
      if (!m || !m._hist || m.change === false) return null;
      var key = m.id + "|" + state.year;
      if (deltaCache[key]) return deltaCache[key];
      var h = m._hist;
      var d = {
        id: m.id + "~chg", hidden: true, group: m.group, _base: m, change: m.change, changeUnit: m.changeUnit,
        label: m.label + "變化",
        legend: m.label + (m.change === "diff" ? "：近 " + SPAN + " 年增減" : "：近 " + SPAN + " 年平均每年成長") +
          (state.year == null ? "（各" + regionNoun + "最新年份往前算）" : "（到 " + state.year + " 年）"),
        format: function (x) { return fmtChange(m, x); },
        _cells: {}, _labels: DELTA_LABELS
      };
      var xs = [];
      regions.forEach(function (r) {
        var arr = h.values[r.id], c = null;
        if (arr) c = changeBetween(m, arr, h, state.year == null ? lastIdx(arr) : h.years.indexOf(state.year), SPAN);
        d._cells[r.id] = c || { status: "missing", why: "歷年資料不足，無法算變化" };
        if (c) xs.push(Math.abs(c.v));
      });
      xs.sort(function (a, b) { return a - b; });
      var a = xs.length ? xs[Math.floor((xs.length - 1) * 0.8)] : 1;
      if (!(a > 0)) a = 1;
      var lo = -a, hi = a;
      regions.forEach(function (r) { var c = d._cells[r.id]; if (c.status == null) { lo = Math.min(lo, c.v); hi = Math.max(hi, c.v); } });
      d._breaks = [lo, -a, -a / 4, a / 4, a, hi];
      d._colors = DIV_RAMP.map(function (c) { return toneColor(c, SK.catTone || SK.tone); });
      d._counts = [0, 0, 0, 0, 0];
      d._status = { zero: 0, missing: 0, suppressed: 0 };
      var ok = [];
      regions.forEach(function (r) {
        var c = d._cells[r.id];
        if (c.status) { d._status[c.status]++; c.cls = c.status; return; }
        var i = 0;
        while (i < 4 && c.v > d._breaks[i + 1]) i++;
        c.cls = i;
        d._counts[i]++;
        ok.push(r.id);
      });
      d._ranked = ok.sort(function (x, y) { return d._cells[y].v - d._cells[x].v; });
      deltaCache[key] = d;
      metricById[d.id] = d;
      return d;
    }
    /* The metric that colours the map: the colour view, or its change view when state.delta is on. */
    function viewMetric() {
      var m = metricById[state.colorView];
      return state.delta && m && m._hist ? deltaOf(m) || m : m;
    }
    /* Re-derive displayed class colours from the data colours for the active skin (legend reads the same array). */
    function recolorMetrics() {
      deltaCache = {};
      metricItems.forEach(function (m) {
        if (!m._baseColors) return;
        /* seqRamp: a skin may repaint every numeric (non-categorical) metric on its own ramp; class order is unchanged. */
        if (SK.seqRamp && !m.categories) m._colors = pickColors(SK.seqRamp, m._baseColors.length);
        else m._colors = m._baseColors.map(function (c) { return toneColor(c, SK.catTone || SK.tone); });
      });
    }
    /* Overview fills: skins with `zones` tint neighbouring regions differently (greedy colouring on shared vertices). */
    var zoneIdx = null;
    function zoneIndex() {
      if (zoneIdx) return zoneIdx;
      var byVert = {}, nb = {};
      regions.forEach(function (r) {
        nb[r.id] = {};
        var g = geomById[r.id] && geomById[r.id].geometry;
        if (!g) return;
        var polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
        polys.forEach(function (poly) {
          (poly[0] || []).forEach(function (pt) {
            var k = pt[0].toFixed(3) + "," + pt[1].toFixed(3);
            (byVert[k] = byVert[k] || {})[r.id] = true;
          });
        });
      });
      Object.keys(byVert).forEach(function (k) {
        var ids = Object.keys(byVert[k]);
        ids.forEach(function (a) { ids.forEach(function (b) { if (a !== b) nb[a][b] = true; }); });
      });
      var order = regions.map(function (r) { return r.id; }).sort(function (a, b) {
        return Object.keys(nb[b]).length - Object.keys(nb[a]).length;
      });
      zoneIdx = {};
      order.forEach(function (id, n) {
        var used = {};
        Object.keys(nb[id]).forEach(function (o) { if (zoneIdx[o] != null) used[zoneIdx[o]] = true; });
        var c = n % 2;
        while (used[c]) c++;
        zoneIdx[id] = c;
      });
      return zoneIdx;
    }
    function zoneFill(r) {
      if (!SK.zones || !SK.zones.length || !r) return LAND;
      return SK.zones[(zoneIndex()[r.id] || 0) % SK.zones.length];
    }
    function cellOf(mid, rid) {
      var m = metricById[mid];
      return (m && m._cells[rid]) || { status: "missing" };
    }
    function fmtMetric(m, v) {
      if (typeof m.format === "function") return m.format(v);
      return fmtInt(v) + (m.unit ? " " + m.unit : "");
    }
    var STATUS_TEXT = { missing: "無資料", zero: "為零", suppressed: "未公開" };
    function cellText(m, c) {
      if (c.status === "zero") return c.why || fmtMetric(m, 0);
      if (c.status) return c.why || STATUS_TEXT[c.status];
      if (m.categories) return m.categories[c.cls].label;
      if (m._base && c.from) return fmtMetric(m, c.v) + "（" + c.from + "–" + c.to + "）";
      return fmtMetric(m, c.v) + (m.suffix || "");
    }
    function classColor(m, c, r) {
      if (!m || m.overview) return zoneFill(r);
      if (!c || c.status) return LAND;
      return m._colors[c.cls] || LAND;
    }
    var colorMetrics = metricItems.filter(function (m) { return !m.hidden; });
    var markerMetrics = metricItems.filter(function (m) { return m.marker; });
    var LABEL_FILL = "#f4eee3";

    var layerIds = (cfg.layers || []).map(function (ly) { return ly.id; });
    var modes = (cfg.modes && cfg.modes.length) ? cfg.modes : [{
      id: "default", label: "總覽",
      colorView: colorMetrics[0] && colorMetrics[0].id,
      layers: (cfg.layers || []).filter(function (ly) { return ly.on; }).map(function (ly) { return ly.id; })
    }];
    var modeById = {};
    modes.forEach(function (m) { modeById[m.id] = m; });

    var state = {
      mode: modes[0].id,
      colorView: modes[0].colorView,
      legendPin: null,
      issue: null,
      sel: null,
      hover: null,
      briefOpen: false,
      srcOpen: false,
      layersOpen: false,
      filtersOpen: false,
      cmp: null,
      cmpPick: false,
      rankMetric: null,
      rankOpen: false,
      year: null,
      delta: false
    };
    function applyModeLayers(id) {
      var p = modeById[id];
      if (!p) return;
      state.mode = id;
      layerIds.forEach(function (k) { state[k] = (p.layers || []).indexOf(k) >= 0; });
      if (p.colorView) state.colorView = p.colorView;
      state.legendPin = null;
    }
    applyModeLayers(modes[0].id);
    if (query.get && query.get("mode") && modeById[query.get("mode")]) {
      applyModeLayers(query.get("mode"));
    }
    function applyIssue(id) {
      var it = issueById[id];
      state.issue = it ? id : null;
      state.legendPin = null;
      if (!it) { applyModeLayers(state.mode); return; }
      layerIds.forEach(function (k) { state[k] = (it.layers || []).indexOf(k) >= 0; });
      if (it.colorView) state.colorView = it.colorView;
    }
    if (query.get && query.get("issue")) applyIssue(query.get("issue"));
    /* Layer overrides apply on top of the mode or issue defaults: ?on=ports,roads&off=railways */
    if (query.get && query.get("on")) {
      query.get("on").split(",").forEach(function (id) {
        id = id.trim();
        if (layerIds.indexOf(id) >= 0) state[id] = true;
      });
    }
    if (query.get && query.get("off")) {
      query.get("off").split(",").forEach(function (id) {
        id = id.trim();
        if (id in state) state[id] = false;
      });
    }
    if (query.get && query.get("mat")) state.colorView = query.get("mat");
    if (query.get && query.get("color")) state.colorView = query.get("color");
    if (query.get && query.get("sel")) state.sel = query.get("sel");
    if (query.get && query.get("brief") === "1") state.briefOpen = true;
    if (query.get && query.get("src") === "1") state.srcOpen = true;
    if (query.get && query.get("hover")) state.hover = query.get("hover");
    if (query.get && query.get("cmp")) state.cmp = query.get("cmp");
    if (query.get && query.get("rank")) state.rankMetric = query.get("rank");
    if (histMetrics.length && query.get) {
      var qYear = parseInt(query.get("year"), 10);
      if (isFinite(qYear)) state.year = qYear;
      if (query.get("chg") === "1") state.delta = true;
    }
    var SKIN_KEY = "mapkit.skin";
    function storedSkin() { try { return global.localStorage.getItem(SKIN_KEY); } catch (e) { return null; } }
    var startSkin = (query.get && query.get("skin")) || storedSkin() || "ck3";
    state.skin = skinById[startSkin] ? startSkin : "ck3";
    setSkinVars(state.skin);
    buildTones();
    recolorMetrics();
    if (state.year != null) applyYear();

    var cam = { x: 0, y: 0, w: size.w, h: size.h };
    var drag = { on: false, moved: false, lx: 0, ly: 0, id: null };
    var hoverEl = null;

    root.innerHTML = "";
    var mapRoot = el("div", { class: "map-root" });
    var svg = svgEl("svg", { role: "img", "aria-label": cfg.title, preserveAspectRatio: "xMidYMid meet" });
    mapRoot.appendChild(svg);

    var hudTL = el("div", { class: "hud hud-tl" });
    hudTL.appendChild(el("h1", { text: cfg.title }));
    hudTL.appendChild(el("p", { class: "subtitle", text: (cfg.name && (cfg.name.zhHant || cfg.name.native)) || "" }));

    var modeRow = el("div", { class: "mode-row", style: "grid-template-columns:repeat(" + Math.min(modes.length, 3) + ",1fr)" });
    var modeBtns = {};
    modes.forEach(function (m) {
      var b = el("button", { class: "mode-btn", type: "button", text: m.label });
      b.setAttribute("aria-pressed", !state.issue && state.mode === m.id ? "true" : "false");
      b.addEventListener("click", function () { switchMode(m.id, false); });
      modeBtns[m.id] = b;
      modeRow.appendChild(b);
    });
    hudTL.appendChild(modeRow);

    var issueBtns = {};
    if (issues.length) {
      var issueRow = el("div", { class: "issue-row", "aria-label": issueDef.label || "議題" });
      issues.forEach(function (it) {
        var b = el("button", { class: "issue-btn", type: "button", title: it.question || it.label, "aria-pressed": state.issue === it.id ? "true" : "false" });
        if (it.glyph) b.appendChild(el("span", { class: "issue-glyph", text: it.glyph }));
        b.appendChild(document.createTextNode(it.label));
        b.addEventListener("click", function () { switchIssue(state.issue === it.id ? null : it.id); });
        issueBtns[it.id] = b;
        issueRow.appendChild(b);
      });
      hudTL.appendChild(issueRow);
    }

    var actionRow = el("div", { class: "action-row" });
    var defaultViewBtn = el("button", { class: "btn-action", type: "button", text: "預設檢視" });
    defaultViewBtn.addEventListener("click", function () { switchMode(modes[0].id, true); });
    var homeBtn = labelChip("回到全圖", "btn-reset-view", 16);
    homeBtn.className = "btn-action";
    homeBtn.addEventListener("click", function () { goHome(); });
    var clearAllBtn = el("button", { class: "btn-action", type: "button", text: "全部關閉" });
    clearAllBtn.addEventListener("click", function () {
      layerIds.forEach(function (id) { state[id] = false; });
      state.sel = null;
      hideTip();
      syncChrome();
      renderMap();
      renderLegend();
      renderPanel();
    });
    actionRow.appendChild(defaultViewBtn);
    actionRow.appendChild(homeBtn);
    actionRow.appendChild(clearAllBtn);
    hudTL.appendChild(actionRow);

    var briefBtn = labelChip("說明", "btn-help", 24);
    briefBtn.className = "text-btn";
    var briefBody = el("div", { class: "takeaway-body" });
    if (cfg.takeaway) {
      briefBody.appendChild(el("strong", { text: cfg.takeaway.lead || "" }));
      briefBody.appendChild(document.createTextNode(cfg.takeaway.text || ""));
    }
    (cfg.intro || []).forEach(function (p) { briefBody.appendChild(el("p", { text: p })); });
    (cfg.notes || []).forEach(function (p) { briefBody.appendChild(el("p", { text: p })); });
    briefBtn.addEventListener("click", function () { state.briefOpen = !state.briefOpen; syncBrief(); });
    hudTL.appendChild(briefBtn);
    hudTL.appendChild(briefBody);

    function makeFold(label, openKey) {
      var fold = el("div", { class: "fold" });
      var tog = el("button", { class: "fold-toggle", type: "button" });
      var body = el("div", { class: "fold-body" });
      function syncFold() {
        var on = !!state[openKey];
        body.hidden = !on;
        tog.setAttribute("aria-expanded", on ? "true" : "false");
        tog.textContent = (on ? "▾ " : "▸ ") + label;
      }
      tog.addEventListener("click", function () { state[openKey] = !state[openKey]; syncFold(); });
      fold.appendChild(tog);
      fold.appendChild(body);
      syncFold();
      return { fold: fold, body: body };
    }

    var layerFold = makeFold("附加圖層", "layersOpen");
    var toolbar = el("div", { class: "toolbar" });
    var layerBtns = {};
    (cfg.layers || []).forEach(function (ly) {
      var btn = labelChip(ly.label, ly.btnIcon, 24);
      btn.setAttribute("aria-pressed", state[ly.id] ? "true" : "false");
      btn.addEventListener("click", function () {
        state[ly.id] = !state[ly.id];
        btn.setAttribute("aria-pressed", state[ly.id] ? "true" : "false");
        renderMap();
        renderLegend();
        renderSeg();
      });
      layerBtns[ly.id] = btn;
      toolbar.appendChild(btn);
    });
    layerFold.body.appendChild(toolbar);
    /* config.ui.layerBar moves these same buttons into a bar at the bottom of the map. */
    if (!UI.layerBar) hudTL.appendChild(layerFold.fold);

    var filterFold = makeFold("次要色階", "filtersOpen");
    var colorGroups = el("div", { class: "color-groups" });
    var segBtns = {};
    var grouped = [];
    colorMetrics.forEach(function (v) {
      var g = v.group || "";
      if (!grouped.length || grouped[grouped.length - 1].group !== g) grouped.push({ group: g, items: [] });
      grouped[grouped.length - 1].items.push(v);
    });
    grouped.forEach(function (g) {
      if (g.group) colorGroups.appendChild(el("span", { class: "group-label", text: g.group }));
      var row = el("div", { class: "toolbar toolbar-views" });
      g.items.forEach(function (v) {
        var b = labelChip(v.label, v.btnIcon, 24);
        b.setAttribute("aria-pressed", state.colorView === v.id ? "true" : "false");
        b.addEventListener("click", function () {
          state.colorView = v.id;
          state.legendPin = null;
          renderSeg();
          renderMap();
          renderLegend();
        });
        segBtns[v.id] = b;
        row.appendChild(b);
      });
      colorGroups.appendChild(row);
    });
    filterFold.body.appendChild(colorGroups);
    hudTL.appendChild(filterFold.fold);

    var legendEl = el("div", { class: "hud hud-bl legend" });

    var panel = el("aside", { class: "hud inspector is-idle" });
    var closeBtn = el("button", { class: "icon-btn", type: "button", "aria-label": "關閉", text: "×" });
    closeBtn.addEventListener("click", function () {
      if (compareIds()) { setCompare(null); return; }
      state.sel = null;
      renderMap();
      renderPanel();
    });
    var panelBody = el("div");
    panel.appendChild(closeBtn);
    panel.appendChild(panelBody);

    var tip = el("div", { class: "tooltip", hidden: true, role: "tooltip" });

    var hudBR = el("div", { class: "hud hud-br" });
    var skinBtn = null, skinMenu = null, skinItems = {};
    if (SKINS.length > 1) {
      var skinWrap = el("div", { class: "skin-picker" });
      skinBtn = el("button", { class: "skin-btn", type: "button", "aria-haspopup": "true", "aria-expanded": "false", title: "切換畫面風格" });
      skinMenu = el("div", { class: "hud skin-menu", role: "menu", "aria-label": "畫面風格", hidden: true });
      skinMenu.appendChild(el("div", { class: "skin-menu-title", text: "畫面風格" }));
      SKINS.forEach(function (s) {
        var it = el("button", { class: "skin-item", type: "button", role: "menuitemradio", "data-skin": s.id });
        var sw = el("span", { class: "skin-swatch", "aria-hidden": "true" });
        (s.swatch || []).forEach(function (c) { sw.appendChild(el("i", { style: "background:" + c })); });
        var txt = el("span", { class: "skin-text" });
        txt.appendChild(el("span", { class: "skin-name", text: s.label }));
        if (s.desc) txt.appendChild(el("span", { class: "skin-desc", text: s.desc }));
        it.appendChild(sw);
        it.appendChild(txt);
        it.addEventListener("click", function (ev) {
          ev.stopPropagation();
          switchSkin(s.id, true);
          openSkinMenu(false);
        });
        skinItems[s.id] = it;
        skinMenu.appendChild(it);
      });
      skinBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        openSkinMenu(skinMenu.hidden);
      });
      document.addEventListener("click", function (ev) {
        if (skinMenu && !skinMenu.hidden && !skinWrap.contains(ev.target)) openSkinMenu(false);
      });
      skinWrap.appendChild(skinMenu);
      skinWrap.appendChild(skinBtn);
      hudBR.appendChild(skinWrap);
    }
    function openSkinMenu(on) {
      if (!skinMenu) return;
      skinMenu.hidden = !on;
      skinBtn.setAttribute("aria-expanded", on ? "true" : "false");
    }
    function syncSkinChrome() {
      SKINS.forEach(function (s) { root.classList.remove("skin-" + s.id); });
      root.classList.add("skin-" + SK.id);
      root.classList.toggle("mk-skinned", SK.id !== "ck3");
      root.setAttribute("data-skin", SK.id);
      if (!skinBtn) return;
      skinBtn.textContent = "";
      var sw = el("span", { class: "skin-swatch", "aria-hidden": "true" });
      (SK.swatch || []).forEach(function (c) { sw.appendChild(el("i", { style: "background:" + c })); });
      skinBtn.appendChild(sw);
      skinBtn.appendChild(document.createTextNode(SK.label));
      Object.keys(skinItems).forEach(function (id) {
        skinItems[id].setAttribute("aria-checked", id === SK.id ? "true" : "false");
      });
    }
    function switchSkin(id, persist) {
      if (!skinById[id]) return;
      state.skin = id;
      setSkinVars(id);
      buildTones();
      recolorMetrics();
      if (persist) { try { global.localStorage.setItem(SKIN_KEY, id); } catch (e) {} }
      syncSkinChrome();
      hideTip();
      renderMap();
      renderLegend();
      renderPanel();
    }
    hudBR.appendChild(el("p", { class: "credit", text: shortYear(), title: shortYear() }));
    var srcBtn = labelChip("來源", "btn-sources", 28);
    srcBtn.className = "src-btn";
    srcBtn.addEventListener("click", function () { openModal(true); });
    hudBR.appendChild(srcBtn);

    var zoomDock = el("div", { class: "zoom-dock" });
    zoomDock.innerHTML = "<svg class=\"compass\" viewBox=\"-50 -50 100 100\" aria-hidden=\"true\">" +
      "<circle r=\"44\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".35\" stroke-width=\"1\"/>" +
      "<circle r=\"38\" fill=\"none\" stroke=\"currentColor\" stroke-opacity=\".22\" stroke-width=\".8\" stroke-dasharray=\"2 3\"/>" +
      "<path d=\"M0 -46 L6 -6 L0 0 L-6 -6 Z\" style=\"fill:var(--cmp-n,#e6c17a)\"/><path d=\"M0 -46 L-6 -6 L0 0 Z\" style=\"fill:var(--cmp-n2,#a8843f)\"/>" +
      "<path d=\"M0 46 L6 6 L0 0 L-6 6 Z\" style=\"fill:var(--cmp-s,#6d5a3a)\"/>" +
      "<path d=\"M46 0 L6 -6 L0 0 L6 6 Z\" style=\"fill:var(--cmp-ew,#8c7550)\"/><path d=\"M-46 0 L-6 -6 L0 0 L-6 6 Z\" style=\"fill:var(--cmp-ew,#8c7550)\"/>" +
      "<circle r=\"3.2\" style=\"fill:var(--cmp-hub,#1a140c);stroke:var(--cmp-n,#e6c17a)\" stroke-width=\"1.2\"/>" +
      "<text y=\"-30\" text-anchor=\"middle\" font-size=\"11\" style=\"fill:var(--cmp-text,#f3deaa)\" stroke=\"none\">N</text></svg>";
    function zoomBtn(label, aria, fn) {
      var b = el("button", { class: "zoom-btn", type: "button", "aria-label": aria, title: aria, text: label });
      b.addEventListener("click", function (ev) { ev.stopPropagation(); fn(); });
      zoomDock.appendChild(b);
      return b;
    }
    function zoomCenter(factor) {
      zoomAt(cam.x + cam.w / 2, cam.y + cam.h / 2, factor);
    }
    zoomBtn("+", "放大", function () { zoomCenter(1 / 1.5); });
    zoomBtn("⌂", "回到全圖", function () { goHome(); });
    zoomBtn("−", "縮小", function () { zoomCenter(1.5); });
    var vignette = el("div", { class: "map-vignette", "aria-hidden": "true" });

    var backdrop = el("div", { class: "modal-backdrop", hidden: true, role: "dialog", "aria-modal": "true", "aria-label": "來源與限制" });
    var modal = el("div", { class: "modal-card" });
    var modalClose = el("button", { class: "icon-btn", type: "button", "aria-label": "關閉", text: "×" });
    modalClose.addEventListener("click", function () { openModal(false); });
    modal.appendChild(modalClose);
    modal.appendChild(el("h2", { text: "來源與限制" }));
    modal.appendChild(el("p", { class: "credit", text: yearCredit() }));
    var limits = el("div", { class: "limits" });
    (cfg.limitations || []).forEach(function (t) { limits.appendChild(el("p", { text: t })); });
    modal.appendChild(limits);
    modal.appendChild(buildSources());
    backdrop.appendChild(modal);
    backdrop.addEventListener("click", function (ev) { if (ev.target === backdrop) openModal(false); });

    /* ==========================================================================
       Opt-in atlas features (2026-12-06). Keys:
         config.ui      { camera: "fly", rail: true, layerBar: true, search, exportImage }
         config.parent  { page, id, label }      → back link to the map this place belongs to
         regions[].place                          → "進入詳細地圖" button that flies into that page
         layer types    "points" | "graticule" | "labels"
       A page without these keys renders exactly as before.
       ========================================================================== */
    var REDUCED = !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var NAV_KEY = "mapkit.nav";
    var pointLayers = (cfg.layers || []).filter(function (ly) { return ly.type === "points"; });
    var layerPointByKey = {};
    pointLayers.forEach(function (ly) {
      var src = data[ly.source || ly.id];
      ((src && src.items) || []).forEach(function (it) {
        it._layer = ly;
        layerPointByKey[ly.id + ":" + it.id] = it;
      });
    });
    function typedLayer(type) {
      return (cfg.layers || []).filter(function (ly) { return ly.type === type; })[0] || null;
    }
    /* A "graticule" or "labels" layer is a switch for something the engine always draws; no such layer = always on. */
    function typedLayerOn(type) {
      var ly = typedLayer(type);
      return !ly || !!state[ly.id];
    }

    /* ---------- generic point layers ---------- */
    function pointStyle(ly) {
      var st = ly.style || {};
      return { color: st.color || "#e6c17a", ring: st.ring || st.color || "#e6c17a", edge: st.edge || "#1a1208", shape: st.shape || "circle", size: st.size || 1 };
    }
    function drawPointShape(g, ly) {
      var ps = pointStyle(ly);
      if (ps.shape === "star") {
        var d = "", i, a, rr;
        for (i = 0; i < 10; i++) {
          a = -Math.PI / 2 + i * Math.PI / 5; rr = i % 2 ? 3 : 7.2;
          d += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(2) + " " + (Math.sin(a) * rr).toFixed(2);
        }
        g.appendChild(svgEl("path", { class: "mk-pt-core", d: d + "Z", fill: ps.color, stroke: ps.edge, "stroke-width": 1.2, "stroke-linejoin": "round" }));
      } else if (ps.shape === "diamond") {
        g.appendChild(svgEl("path", { class: "mk-pt-core", d: "M0 -6.5 L6.5 0 L0 6.5 L-6.5 0 Z", fill: ps.color, stroke: ps.edge, "stroke-width": 1.2 }));
      } else if (ps.shape === "square") {
        g.appendChild(svgEl("rect", { class: "mk-pt-core", x: -4.5, y: -4.5, width: 9, height: 9, fill: ps.color, stroke: ps.edge, "stroke-width": 1.2 }));
      } else {
        g.appendChild(svgEl("circle", { r: 6.2, fill: "none", stroke: ps.ring, "stroke-width": 1.1, "stroke-opacity": 0.75 }));
        g.appendChild(svgEl("circle", { class: "mk-pt-core", r: 3.3, fill: ps.color, stroke: ps.edge, "stroke-width": 1.1 }));
      }
    }
    function pointSwatch(ly) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("class", "mk-icon");
      s.setAttribute("viewBox", "-9 -9 18 18");
      s.setAttribute("width", "18");
      s.setAttribute("height", "18");
      drawPointShape(s, ly);
      return s;
    }
    function drawPointLayers(z, mf, lf, candidates) {
      pointLayers.forEach(function (ly) {
        if (!state[ly.id] || (ly.minZoom && z < ly.minZoom)) return;
        var st = ly.style || {}, ps = pointStyle(ly);
        var src = data[ly.source || ly.id];
        var g = svgEl("g", { id: "lp-" + ly.id, class: "mk-pts" });
        ((src && src.items) || []).forEach(function (it) {
          if (!isFinite(it.lon) || !isFinite(it.lat)) return;
          var xy = project(it.lon, it.lat, proj);
          var key = ly.id + ":" + it.id;
          var mk = svgEl("g", { class: "mk-pt", "data-id": key });
          mk.appendChild(svgEl("circle", { class: "hit", r: 10, fill: "transparent" }));
          drawPointShape(mk, ly);
          markScreenIcon(mk, xy[0], xy[1], ps.size);
          bindFeature(mk, "lpoint", key);
          g.appendChild(mk);
          if (st.label !== false && z >= (st.labelMinZoom || 0) && it.name) {
            candidates.push({
              sortKey: st.labelSort != null ? st.labelSort : 15, rank: -(it.rank || 0), text: it.name,
              x: xy[0] + 9 * mf * ps.size, y: xy[1] + 3.5 * lf, anchor: "start",
              fontSize: (st.fontSize || 9) * lf, cls: "lbl-poi", nudge: true
            });
          }
        });
        svg.appendChild(g);
      });
    }

    /* ---------- peek: first click on a ranking row only lights the region up ---------- */
    function drawPeek() {
      var old = svg.querySelector("#region-peek");
      if (old) old.parentNode.removeChild(old);
      var id = state.peek;
      if (!id || id === state.sel || !geomById[id]) return;
      var d = geomToD(geomById[id].geometry, proj);
      var g = svgEl("g", { id: "region-peek", "pointer-events": "none" });
      g.appendChild(svgEl("path", {
        d: d, fill: SK.sel, "fill-opacity": 0.16, stroke: "#1a1208", "stroke-width": 4.4, "stroke-opacity": 0.45,
        "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
      }));
      g.appendChild(svgEl("path", {
        class: "sel-outline", d: d, fill: "none", stroke: SK.sel, "stroke-width": 2.4, "stroke-dasharray": "6 3",
        "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
      }));
      svg.insertBefore(g, svg.querySelector("#labels"));
    }
    function peekOrFly(id) {
      if (state.peek === id) { selectFeature(id); flyToRegion(id); return; }
      state.peek = id;
      drawPeek();
      renderPanel();
    }
    /* ---------- camera: views are { cx, cy, w } in map units ---------- */
    function viewOf() { return { cx: cam.x + cam.w / 2, cy: cam.y + cam.h / 2, w: cam.w }; }
    function setView(v) {
      var a = viewportAspect();
      cam.w = v.w; cam.h = v.w / a;
      cam.x = v.cx - cam.w / 2; cam.y = v.cy - cam.h / 2;
      applyView();
    }
    function fitView() {
      var w = fitWidthForAspect(viewportAspect()), clear = fitClearBox();
      return { cx: size.w / 2 - (clear ? clear.shiftPx * w / clear.w : 0), cy: size.h / 2, w: w };
    }
    /* Bounding box of a region in map units: its largest polygon plus any polygon close to it
       (keeps Japan's islands, drops French Guiana from France). */
    var regionBoxCache = {};
    function regionBox(id) {
      if (regionBoxCache[id]) return regionBoxCache[id];
      var f = geomById[id];
      if (!f || !f.geometry) return null;
      var g = f.geometry, polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
      var boxes = polys.map(function (p) {
        var b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
        (p[0] || []).forEach(function (pt) {
          var xy = project(pt[0], pt[1], proj);
          if (xy[0] < b.x0) b.x0 = xy[0]; if (xy[0] > b.x1) b.x1 = xy[0];
          if (xy[1] < b.y0) b.y0 = xy[1]; if (xy[1] > b.y1) b.y1 = xy[1];
        });
        b.a = (b.x1 - b.x0) * (b.y1 - b.y0);
        return b;
      }).filter(function (b) { return b.x1 >= b.x0; });
      if (!boxes.length) return null;
      var main = boxes.slice().sort(function (a, b) { return b.a - a.a; })[0];
      var mx = Math.max(main.x1 - main.x0, 4) * 0.6, my = Math.max(main.y1 - main.y0, 4) * 0.6;
      var u = { x0: main.x0, y0: main.y0, x1: main.x1, y1: main.y1 };
      boxes.forEach(function (b) {
        if (b.x1 < main.x0 - mx || b.x0 > main.x1 + mx || b.y1 < main.y0 - my || b.y0 > main.y1 + my) return;
        u.x0 = Math.min(u.x0, b.x0); u.y0 = Math.min(u.y0, b.y0); u.x1 = Math.max(u.x1, b.x1); u.y1 = Math.max(u.y1, b.y1);
      });
      return (regionBoxCache[id] = { x: u.x0, y: u.y0, w: u.x1 - u.x0, h: u.y1 - u.y0, cx: (u.x0 + u.x1) / 2, cy: (u.y0 + u.y1) / 2 });
    }
    /* Camera that frames a region in the part of the map the inspector does not cover. */
    function regionView(id) {
      var b = regionBox(id);
      if (!b) return null;
      var a = viewportAspect(), r = svg.getBoundingClientRect();
      var cover = 0;
      if (r.width > 720 && !panel.hidden) cover = Math.min(r.width * 0.45, panel.offsetWidth + 24);
      var free = Math.max(0.4, (r.width - cover) / Math.max(r.width, 1));
      var w = Math.max(b.w * 1.5 / free, b.h * 1.5 * a);
      var fit = fitView().w;
      w = Math.max(fit / MAX_ZOOM, Math.min(fit, w));
      return { cx: b.cx + (cover / 2) * (w / Math.max(r.width, 1)), cy: b.cy, w: w };
    }

    var fly = { raf: 0 };
    function flyBegin() {
      ix.fly = true;
      beginInteraction();
      mapRoot.classList.add("is-flying");
      hideTip();
    }
    function flyEnd() {
      ix.fly = false;
      mapRoot.classList.remove("is-flying");
      vignette.classList.remove("mk-hold");
      endInteraction();
    }
    function stopFly() {
      if (!fly.raf) return;
      cancelAnimationFrame(fly.raf);
      fly.raf = 0;
      flyEnd();
    }
    function pulse() {
      if (REDUCED) return;
      vignette.classList.remove("mk-pulse");
      void vignette.offsetWidth;
      vignette.classList.add("mk-pulse");
    }
    function easeQuart(u) { return u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2; }
    function easeCubic(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }
    /* Play camera segments in order. Each: { to: view, D: ms, hold: ms, ease, onStart }.
       Centre moves linearly, width moves on a log scale so climbs and dives look even. */
    function sequence(segs, done) {
      if (fly.raf) { cancelAnimationFrame(fly.raf); fly.raf = 0; }
      if (REDUCED || !segs.length) {
        if (segs.length) setView(segs[segs.length - 1].to);
        renderMap();
        if (done) done();
        return;
      }
      flyBegin();
      var i = -1, st = 0, from = null, started = false;
      function next(now) {
        i++;
        if (i >= segs.length) return false;
        from = viewOf(); st = now;
        if (segs[i].onStart) segs[i].onStart();
        return true;
      }
      function step(now) {
        if (!started) { started = true; next(now); }
        var s = segs[i], u = Math.min(1, (now - st) / s.D), e = (s.ease || easeQuart)(u);
        var lw0 = Math.log(from.w), lw1 = Math.log(s.to.w);
        setView({ cx: from.cx + (s.to.cx - from.cx) * e, cy: from.cy + (s.to.cy - from.cy) * e, w: Math.exp(lw0 + (lw1 - lw0) * e) });
        if (now - st >= s.D + (s.hold || 0) && !next(now)) {
          fly.raf = 0;
          flyEnd();
          if (done) done();
          return;
        }
        fly.raf = requestAnimationFrame(step);
      }
      fly.raf = requestAnimationFrame(step);
    }
    function stepsFor(ratio) {
      if (ratio < 1.15) return 0;
      return Math.max(1, Math.min(3, Math.round(Math.log(ratio) / Math.log(2.6))));
    }
    /* GTA V character-switch camera: far targets climb in 1–3 hops, cross at altitude, then drop in 1–3 hops.
       Near targets get one smooth move. */
    function flyTo(b, done) {
      var a = viewOf();
      var dist = Math.hypot(b.cx - a.cx, b.cy - a.cy);
      var top = Math.min(fitView().w, Math.max(a.w, b.w, dist * 1.15 + Math.max(a.w, b.w) * 0.5));
      var segs = [], k;
      if (top < Math.max(a.w, b.w) * 1.8 && dist < a.w * 0.8) {
        segs.push({ to: b, D: Math.min(950, 420 + 320 * dist / a.w + 160 * Math.abs(Math.log(b.w / a.w))), ease: easeCubic });
      } else {
        var up = stepsFor(top / a.w), down = stepsFor(top / b.w);
        for (k = 1; k <= up; k++) {
          segs.push({ to: { cx: a.cx, cy: a.cy, w: a.w * Math.pow(top / a.w, k / up) }, D: 300, hold: k < up ? 80 : 50, onStart: pulse });
        }
        segs.push({
          to: { cx: b.cx, cy: b.cy, w: top }, D: 480 + 520 * Math.min(1, dist / fitView().w), hold: down ? 70 : 0, ease: easeCubic,
          onStart: function () { vignette.classList.add("mk-hold"); }
        });
        for (k = 1; k <= down; k++) {
          segs.push({
            to: { cx: b.cx, cy: b.cy, w: top * Math.pow(b.w / top, k / down) }, D: 320, hold: k < down ? 80 : 0,
            onStart: function () { vignette.classList.remove("mk-hold"); pulse(); }
          });
        }
      }
      sequence(segs, done);
    }
    function flyToRegion(id, done) {
      var v = regionView(id);
      if (v) flyTo(v, done);
    }
    function goHome() {
      if (FLY) { flyTo(fitView()); return; }
      fitCam(); applyView(); renderMap();
    }
    function zoomCenterSmooth(factor) {
      if (!FLY) { zoomCenter(factor); return; }
      var v = viewOf(), fit = fitView().w;
      sequence([{ to: { cx: v.cx, cy: v.cy, w: Math.max(fit / MAX_ZOOM, Math.min(fit * zoomOutPad(), v.w * factor)) }, D: 280, ease: easeCubic }]);
    }
    /* ---------- drill-down between maps (regions[].place ↔ config.parent) ---------- */
    var veil = el("div", { class: "mk-veil", "aria-hidden": "true" });
    function writeNav(o) {
      o.t = Date.now();
      try { global.sessionStorage.setItem(NAV_KEY, JSON.stringify(o)); } catch (e) {}
    }
    function readNav() {
      try {
        var s = global.sessionStorage.getItem(NAV_KEY);
        global.sessionStorage.removeItem(NAV_KEY);
        var o = s ? JSON.parse(s) : null;
        return o && Date.now() - o.t < 60000 ? o : null;
      } catch (e) { return null; }
    }
    function placeHref(r) { return r.placeHref || pageHref(r.place); }
    /* Fly over the region, dive twice, fade out, then open the child map; its engine fades back in. */
    function enterPlace(r) {
      var href = placeHref(r);
      writeNav({ kind: "enter", from: cfg.id, to: r.place, id: r.id });
      if (REDUCED) { location.href = href; return; }
      root.classList.add("mk-leaving");
      /* The camera can be interrupted (wheel, keys); the page change must still happen. */
      var gone = false;
      function go() { if (gone) return; gone = true; veil.classList.add("is-on"); location.href = href; }
      setTimeout(go, 6000);
      function dive() {
        var v = regionView(r.id);
        sequence([
          { to: { cx: v.cx, cy: v.cy, w: v.w / 2 }, D: 300, hold: 70, onStart: pulse },
          { to: { cx: v.cx, cy: v.cy, w: v.w / 4.5 }, D: 320, onStart: function () { pulse(); veil.classList.add("is-on"); } }
        ], go);
      }
      var v0 = regionView(r.id), cur = viewOf();
      if (!v0) { go(); return; }
      if (Math.hypot(cur.cx - v0.cx, cur.cy - v0.cy) > cur.w * 0.1 || Math.abs(Math.log(cur.w / v0.w)) > 0.3) flyTo(v0, dive);
      else dive();
    }
    var GLOBE_SVG = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18\"/></svg>";
    var parentLink = null;
    if (cfg.parent && cfg.parent.page) {
      var parentId = cfg.parent.id || "";
      var parentHref = (cfg.parent.href || pageHref(cfg.parent.page)) + (parentId ? "?sel=" + encodeURIComponent(parentId) : "");
      var parentLabel = cfg.parent.label || "上一層地圖";
      parentLink = el("a", { class: "hud mk-parent", href: parentHref, title: "回到" + parentLabel });
      parentLink.innerHTML = GLOBE_SVG + "<span>" + esc(parentLabel) + "</span>";
      parentLink.addEventListener("click", function (ev) {
        writeNav({ kind: "back", from: cfg.id, to: cfg.parent.page, id: parentId });
        if (REDUCED || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
        ev.preventDefault();
        root.classList.add("mk-rising");
        veil.classList.add("is-on");
        setTimeout(function () { location.href = parentHref; }, 340);
      });
    }
    /* Called once the first frame is laid out: finish the transition the previous page started. */
    function atlasArrive() {
      var nav = readNav();
      if (!nav || REDUCED || nav.to !== cfg.id) return;
      if (nav.kind === "enter") {
        veil.classList.add("is-in");
        root.classList.add("mk-landing");
        setTimeout(function () { root.classList.remove("mk-landing"); veil.classList.remove("is-in"); }, 1100);
        return;
      }
      if (nav.kind === "back" && nav.id && regionById[nav.id]) {
        var v = regionView(nav.id);
        if (!v) return;
        flyBegin();
        setView({ cx: v.cx, cy: v.cy, w: v.w / 4.5 });
        veil.classList.add("is-on", "is-instant");
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            veil.classList.remove("is-instant", "is-on");
            setTimeout(function () {
              sequence([
                { to: { cx: v.cx, cy: v.cy, w: v.w / 2 }, D: 300, hold: 70, onStart: pulse },
                { to: v, D: 320, onStart: pulse }
              ]);
            }, 260);
          });
        });
      }
    }
    global.addEventListener("pageshow", function (ev) {
      if (!ev.persisted) return;
      veil.classList.remove("is-on", "is-in", "is-instant");
      root.classList.remove("mk-rising", "mk-landing", "mk-leaving");
    });
    /* ---------- toast ---------- */
    var toastEl = el("div", { class: "hud mk-toast", role: "status", "aria-live": "polite" });
    var toastTimer = 0;
    function toast(text, ms) {
      toastEl.textContent = text;
      toastEl.classList.add("is-on");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, ms || 2200);
    }
    function copyLink() {
      syncUrl();
      var href = location.href;
      function ok() { toast("已複製這個畫面的連結"); }
      if (global.navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(href).then(ok, function () { global.prompt("複製這個連結：", href); });
      } else {
        global.prompt("複製這個連結：", href);
      }
    }

    /* ---------- slim icon rail (config.ui.rail) ---------- */
    var RAIL_ICONS = {
      search: "<circle cx=\"10.5\" cy=\"10.5\" r=\"6\"/><path d=\"M15 15l5 5\"/>",
      plus: "<path d=\"M12 5v14M5 12h14\"/>",
      minus: "<path d=\"M5 12h14\"/>",
      home: "<path d=\"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5\"/><circle cx=\"12\" cy=\"12\" r=\"2.2\"/>",
      image: "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"1.5\"/><path d=\"M3.5 16l5-5 4 4 3-3 5 5\"/><circle cx=\"15.5\" cy=\"9.5\" r=\"1.4\"/>",
      link: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>"
    };
    var rail = null, searchBtn = null;
    function railIcon(name) {
      return "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + RAIL_ICONS[name] + "</svg>";
    }
    if (UI.rail) {
      rail = el("div", { class: "hud mk-rail", role: "toolbar", "aria-label": "地圖工具", "aria-orientation": "vertical" });
      var railBtn = function (icon, tipText, fn) {
        var b = el("button", { class: "mk-rail-btn", type: "button", "aria-label": tipText, "data-tip": tipText });
        b.innerHTML = railIcon(icon);
        b.addEventListener("click", function (ev) { ev.stopPropagation(); fn(b); });
        rail.appendChild(b);
        return b;
      };
      var railSep = function () { rail.appendChild(el("span", { class: "mk-rail-sep", "aria-hidden": "true" })); };
      if (UI.search !== false) {
        searchBtn = railBtn("search", "找" + regionNoun + "（/）", function () { openSearch(!searchOpen); });
        searchBtn.setAttribute("aria-expanded", "false");
        railSep();
      }
      railBtn("plus", "放大（+）", function () { zoomCenterSmooth(1 / 1.6); });
      railBtn("minus", "縮小（−）", function () { zoomCenterSmooth(1.6); });
      railBtn("home", "回到全圖（0）", function () { goHome(); });
      railSep();
      if (UI.exportImage !== false) railBtn("image", "匯出圖片（PNG）", function () { exportImage(); });
      railBtn("link", "複製這個畫面的連結", copyLink);
    }

    /* ---------- search (rail) ---------- */
    var searchBox = null, searchInput = null, searchList = null, searchOpen = false, searchHits = [], searchIdx = 0;
    if (UI.rail && UI.search !== false) {
      searchBox = el("div", { class: "hud mk-search", hidden: true, role: "search" });
      searchInput = el("input", { type: "search", placeholder: "輸入" + regionNoun + "名稱…", "aria-label": "找" + regionNoun, autocomplete: "off" });
      searchList = el("ul", { class: "mk-search-list", role: "listbox" });
      searchBox.appendChild(searchInput);
      searchBox.appendChild(searchList);
      searchInput.addEventListener("input", function () { searchIdx = 0; renderSearch(); });
      searchInput.addEventListener("keydown", function (ev) {
        ev.stopPropagation();
        if (ev.key === "ArrowDown") { searchIdx = Math.min(searchHits.length - 1, searchIdx + 1); renderSearch(); ev.preventDefault(); }
        else if (ev.key === "ArrowUp") { searchIdx = Math.max(0, searchIdx - 1); renderSearch(); ev.preventDefault(); }
        else if (ev.key === "Enter") { if (searchHits[searchIdx]) pickSearch(searchHits[searchIdx]); ev.preventDefault(); }
        else if (ev.key === "Escape") { openSearch(false); ev.preventDefault(); }
      });
      searchBox.addEventListener("click", function (ev) { ev.stopPropagation(); });
      document.addEventListener("click", function () { if (searchOpen) openSearch(false); });
    }
    function openSearch(on) {
      if (!searchBox) return;
      searchOpen = !!on;
      searchBox.hidden = !searchOpen;
      if (searchBtn) searchBtn.setAttribute("aria-expanded", searchOpen ? "true" : "false");
      if (searchOpen) { searchInput.value = ""; searchIdx = 0; renderSearch(); searchInput.focus(); }
    }
    function renderSearch() {
      var q = searchInput.value.trim().toLowerCase();
      searchList.innerHTML = "";
      if (!q) { searchHits = []; return; }
      searchHits = regions.filter(function (r) {
        return [r.name, r.nameEn, r.id].some(function (s) { return s && String(s).toLowerCase().indexOf(q) >= 0; });
      }).sort(function (a, b) {
        var sa = String(a.name).toLowerCase().indexOf(q) === 0 ? 0 : 1, sb = String(b.name).toLowerCase().indexOf(q) === 0 ? 0 : 1;
        return sa - sb || String(a.name).length - String(b.name).length;
      }).slice(0, 12);
      if (!searchHits.length) { searchList.appendChild(el("li", { class: "fine", text: "找不到" })); return; }
      searchHits.forEach(function (r, i) {
        var li = el("li");
        var b = el("button", { type: "button", class: i === searchIdx ? "is-on" : null, role: "option" });
        b.appendChild(el("span", { text: r.name }));
        b.appendChild(el("small", { text: r.nameEn || r.id }));
        b.addEventListener("click", function () { pickSearch(r); });
        li.appendChild(b);
        searchList.appendChild(li);
      });
    }
    function pickSearch(r) {
      openSearch(false);
      selectFeature(r.id);
      if (FLY) { flyToRegion(r.id); return; }
      var xy = project(r.lon, r.lat, proj);
      focusOn(xy[0], xy[1], 3);
      renderMap();
    }

    /* ---------- bottom layer bar (config.ui.layerBar) ---------- */
    var layerBar = null, allLayersBtn = null;
    function syncAllLayers() {
      if (allLayersBtn) allLayersBtn.setAttribute("aria-pressed", layerIds.length && layerIds.every(function (id) { return state[id]; }) ? "true" : "false");
    }
    if (UI.layerBar && layerIds.length) {
      layerBar = el("div", { class: "hud mk-layerbar", role: "toolbar", "aria-label": "圖層" });
      layerBar.appendChild(el("span", { class: "mk-layerbar-title", text: "圖層" }));
      allLayersBtn = chip("全部", {
        cls: "mk-all",
        onClick: function () {
          var on = !layerIds.every(function (id) { return state[id]; });
          layerIds.forEach(function (id) { state[id] = on; });
          syncChrome(); renderMap(); renderLegend(); syncAllLayers();
        }
      });
      layerBar.appendChild(allLayersBtn);
      layerBar.appendChild(el("span", { class: "mk-layerbar-sep", "aria-hidden": "true" }));
      (cfg.layers || []).forEach(function (ly) {
        var b = layerBtns[ly.id];
        if (!b) return;
        b.style.setProperty("--chip", ly.color || (ly.style && ly.style.color) || "var(--accent)");
        if (!b.querySelector(".btn-ico")) b.insertBefore(el("span", { class: "mk-dot", "aria-hidden": "true" }), b.firstChild);
        if (ly.title) b.title = ly.title;
        b.addEventListener("click", syncAllLayers);
        layerBar.appendChild(b);
      });
      syncAllLayers();
    }

    /* ---------- timeline (data.history): year slider, play, latest, value / change ----------
       Shown only while the colour view has history. Pages without data.history never build it. */
    var timeline = null, tlRange = null, tlYear = null, tlPlay = null, tlLatest = null, tlVal = null, tlChg = null,
      tlMin = null, tlMax = null, tlNote = null, tlTimer = 0;
    var PLAY_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5v14l11-7z\" fill=\"currentColor\"/></svg>";
    var PAUSE_SVG = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 5h4v14H7zM13 5h4v14h-4z\" fill=\"currentColor\"/></svg>";
    function tlYears() {
      var m = metricById[state.colorView];
      return m && m._hist ? m._hist.yearsWithData : [];
    }
    function refreshTime() {
      syncTimeline();
      renderMap();
      renderLegend();
      renderPanel();
    }
    function setYear(y) {
      state.year = y == null ? null : y;
      applyYear();
      refreshTime();
    }
    function setDelta(on) {
      state.delta = !!on;
      state.legendPin = null;
      refreshTime();
    }
    function stopPlay() {
      if (!tlTimer) return;
      clearInterval(tlTimer);
      tlTimer = 0;
      if (tlPlay) { tlPlay.innerHTML = PLAY_SVG; tlPlay.setAttribute("aria-label", "播放歷年變化"); tlPlay.setAttribute("aria-pressed", "false"); }
    }
    function startPlay() {
      var ys = tlYears();
      if (ys.length < 2) return;
      var i = state.year == null ? -1 : ys.indexOf(state.year);
      if (i < 0 || i >= ys.length - 1) setYear(ys[0]);
      tlPlay.innerHTML = PAUSE_SVG;
      tlPlay.setAttribute("aria-label", "暫停");
      tlPlay.setAttribute("aria-pressed", "true");
      tlTimer = setInterval(function () {
        var list = tlYears(), j = list.indexOf(state.year);
        if (j < 0 || j >= list.length - 1) { stopPlay(); return; }
        setYear(list[j + 1]);
        if (j + 1 >= list.length - 1) stopPlay();
      }, TL.playMs || 1100);
    }
    if (histMetrics.length && TL.ui !== false) {
      timeline = el("div", { class: "hud mk-timeline", role: "group", "aria-label": "年份" });
      tlPlay = el("button", { class: "mk-tl-play", type: "button", "aria-label": "播放歷年變化", "aria-pressed": "false", title: "一年一年播放" });
      tlPlay.innerHTML = PLAY_SVG;
      tlPlay.addEventListener("click", function (ev) { ev.stopPropagation(); if (tlTimer) stopPlay(); else startPlay(); });
      tlYear = el("span", { class: "mk-tl-year", "aria-live": "polite" });
      var track = el("div", { class: "mk-tl-track" });
      tlRange = el("input", { type: "range", class: "mk-tl-range", min: "0", step: "1", "aria-label": "年份" });
      tlRange.addEventListener("input", function () {
        stopPlay();
        var ys = tlYears(), y = ys[+tlRange.value];
        if (y != null && y !== state.year) setYear(y);
      });
      var ends = el("div", { class: "mk-tl-ends", "aria-hidden": "true" });
      tlMin = el("span");
      tlMax = el("span");
      ends.appendChild(tlMin);
      ends.appendChild(tlMax);
      track.appendChild(tlRange);
      track.appendChild(ends);
      tlLatest = chip("最新", { cls: "mk-tl-chip", title: "每個" + regionNoun + "用自己最新一年的數字", onClick: function () { stopPlay(); setYear(null); } });
      tlVal = chip("數值", { cls: "mk-tl-chip", title: "地圖顯示這一年的數字", onClick: function () { setDelta(false); } });
      tlChg = chip("變化", { cls: "mk-tl-chip", title: "地圖顯示近 " + SPAN + " 年的增減", onClick: function () { setDelta(true); } });
      tlNote = el("span", { class: "mk-tl-note" });
      [tlPlay, tlYear, track, tlLatest, el("span", { class: "mk-layerbar-sep", "aria-hidden": "true" }), tlVal, tlChg, tlNote].forEach(function (n) { timeline.appendChild(n); });
      timeline.addEventListener("click", function (ev) { ev.stopPropagation(); });
    }
    /* A colour view without data for the chosen year snaps to the nearest year it has. */
    function ensureYear() {
      var m = metricById[state.colorView], h = m && m._hist;
      if (state.year == null || !h || h.avail[state.year] || !h.yearsWithData.length) return;
      var best = h.yearsWithData[0];
      h.yearsWithData.forEach(function (y) { if (Math.abs(y - state.year) < Math.abs(best - state.year)) best = y; });
      state.year = best;
      applyYear();
    }
    function syncTimeline() {
      if (!timeline) return;
      var m = metricById[state.colorView], h = m && m._hist;
      timeline.hidden = !h || !!activeIssue();
      if (timeline.hidden) { stopPlay(); return; }
      var ys = h.yearsWithData, i = state.year == null ? ys.length - 1 : ys.indexOf(state.year);
      tlRange.max = String(Math.max(0, ys.length - 1));
      tlRange.value = String(i < 0 ? ys.length - 1 : i);
      tlRange.disabled = ys.length < 2;
      tlPlay.disabled = ys.length < 2;
      tlRange.style.setProperty("--pos", ((ys.length > 1 ? +tlRange.value / (ys.length - 1) : 1) * 100).toFixed(1) + "%");
      tlYear.textContent = state.year == null ? "最新" : state.year + " 年";
      tlYear.classList.toggle("is-latest", state.year == null);
      tlMin.textContent = ys.length ? String(ys[0]) : "";
      tlMax.textContent = ys.length ? String(ys[ys.length - 1]) : "";
      tlLatest.setAttribute("aria-pressed", state.year == null ? "true" : "false");
      tlVal.setAttribute("aria-pressed", state.delta ? "false" : "true");
      tlChg.setAttribute("aria-pressed", state.delta ? "true" : "false");
      tlChg.disabled = m.change === false;
      var note = state.delta ? (m.change === "diff" ? "近 " + SPAN + " 年增減" : "近 " + SPAN + " 年平均每年") : (h.basis || "");
      tlNote.textContent = note;
      tlNote.hidden = !note;
      var tips = [];
      if (h.basis) tips.push("口徑：" + h.basis);
      h.breaks.forEach(function (b) { tips.push(b.year + " 年起口徑改變：" + b.note); });
      timeline.title = tips.join("\n");
    }

    /* ---------- keyboard (camera "fly") ---------- */
    var keyFly = { keys: {}, raf: 0, vx: 0, vy: 0, vz: 0, last: 0 };
    var KEYMAP = {
      ArrowLeft: [-1, 0, 0], a: [-1, 0, 0], ArrowRight: [1, 0, 0], d: [1, 0, 0],
      ArrowUp: [0, -1, 0], w: [0, -1, 0], ArrowDown: [0, 1, 0], s: [0, 1, 0],
      q: [0, 0, 1], PageDown: [0, 0, 1], e: [0, 0, -1], PageUp: [0, 0, -1]
    };
    function keyStep(now) {
      var dt = Math.min(64, now - (keyFly.last || now)); keyFly.last = now;
      var tx = 0, ty = 0, tz = 0;
      Object.keys(keyFly.keys).forEach(function (k) { var m = KEYMAP[k]; tx += m[0]; ty += m[1]; tz += m[2]; });
      var n = Math.hypot(tx, ty) || 1, a = 1 - Math.exp(-dt / 140), v = viewOf(), fit = fitView().w;
      keyFly.vx += (tx / n * 0.9 - keyFly.vx) * a; keyFly.vy += (ty / n * 0.9 - keyFly.vy) * a; keyFly.vz += (tz * 1.1 - keyFly.vz) * a;
      v.cx += keyFly.vx * v.w * dt / 1000; v.cy += keyFly.vy * v.w * dt / 1000;
      v.w = Math.max(fit / MAX_ZOOM, Math.min(fit * zoomOutPad(), v.w * Math.exp(keyFly.vz * dt / 1000)));
      setView(v);
      if (Object.keys(keyFly.keys).length || Math.abs(keyFly.vx) + Math.abs(keyFly.vy) + Math.abs(keyFly.vz) > 0.01) {
        keyFly.raf = requestAnimationFrame(keyStep);
      } else {
        keyFly.raf = 0; keyFly.vx = keyFly.vy = keyFly.vz = 0;
        flyEnd();
      }
    }
    function typing(ev) {
      var t = ev.target, tag = t && t.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
    }
    if (FLY || UI.rail) {
      document.addEventListener("keydown", function (ev) {
        if (typing(ev) || ev.ctrlKey || ev.metaKey || ev.altKey) return;
        var k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
        if (k === "/" && searchBox) { openSearch(true); ev.preventDefault(); return; }
        if (k === "0") { goHome(); return; }
        if (k === "+" || k === "=") { zoomCenterSmooth(1 / 1.6); return; }
        if (k === "-") { zoomCenterSmooth(1.6); return; }
        if (k === "Enter" && regionById[state.sel] && regionById[state.sel].place) { enterPlace(regionById[state.sel]); return; }
        if (FLY && KEYMAP[k]) {
          ev.preventDefault();
          keyFly.keys[k] = true;
          if (!keyFly.raf) { stopFly(); flyBegin(); keyFly.last = 0; keyFly.raf = requestAnimationFrame(keyStep); }
        }
      });
      document.addEventListener("keyup", function (ev) { delete keyFly.keys[ev.key.length === 1 ? ev.key.toLowerCase() : ev.key]; });
      global.addEventListener("blur", function () { keyFly.keys = {}; });
    }

    function atlasMount() {
      if (rail) root.appendChild(rail);
      if (searchBox) root.appendChild(searchBox);
      if (layerBar) root.appendChild(layerBar);
      if (timeline) {
        if (layerBar) timeline.classList.add("is-stacked");
        root.appendChild(timeline);
        syncTimeline();
      }
      if (parentLink) root.appendChild(parentLink);
      root.appendChild(toastEl);
      root.appendChild(veil);
    }
    /* ---------- export the current view as a PNG poster (config.ui.exportImage) ----------
       The SVG is cloned with its CSS-driven text styles inlined, drawn to a canvas at 2×,
       then framed with the title, the legend and a credit line in the active skin's colours. */
    var EXPORT_PROPS = ["fill", "stroke", "stroke-width", "stroke-opacity", "fill-opacity", "opacity", "paint-order",
      "stroke-linejoin", "font-family", "font-size", "font-weight", "letter-spacing"];
    function cssColor(node, prop, fallback) {
      if (!node) return fallback;
      var v = getComputedStyle(node)[prop];
      return v && v !== "rgba(0, 0, 0, 0)" && v !== "transparent" ? v : fallback;
    }
    function exportImage() {
      if (fly.raf || keyFly.raf) return;
      toast("正在產生圖片…", 4000);
      var box = svg.getBoundingClientRect();
      var W0 = Math.max(1, Math.round(box.width)), H0 = Math.max(1, Math.round(box.height));
      var clone = svg.cloneNode(true);
      /* With config.ui.fitClear the side panels cover part of the map: export only the open strip,
         and trim empty sea above and below the map. */
      var clear = fitClearBox();
      if (clear) {
        var s = Math.min(box.width / cam.w, box.height / cam.h);
        var cov = box.width * (1 - clear.fx), leftPx = cov / 2 + clear.shiftPx, rightPx = cov / 2 - clear.shiftPx;
        var vx = cam.x + leftPx / s, vw = (box.width - leftPx - rightPx) / s;
        var vy = Math.max(cam.y, -proj.pad[1]), vy1 = Math.min(cam.y + cam.h, size.h + proj.pad[1]);
        if (vw > 0 && vy1 > vy) {
          clone.setAttribute("viewBox", vx + " " + vy + " " + vw + " " + (vy1 - vy));
          W0 = Math.max(1, Math.round(vw * s)); H0 = Math.max(1, Math.round((vy1 - vy) * s));
        }
      }
      /* A poster at least 1400 px wide (×2 when drawn), so the title and legend stay in proportion. */
      var K = Math.max(1, 1400 / W0);
      W0 = Math.round(W0 * K); H0 = Math.round(H0 * K);
      clone.setAttribute("width", String(W0));
      clone.setAttribute("height", String(H0));
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
      clone.setAttribute("width", String(W0));
      clone.setAttribute("height", String(H0));
      /* Pair nodes by position before removing anything from the clone. */
      var src = svg.querySelectorAll("text, [class]"), dst = clone.querySelectorAll("text, [class]");
      for (var i = 0; i < src.length && i < dst.length; i++) {
        var cs = getComputedStyle(src[i]), css = "";
        EXPORT_PROPS.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) css += p + ":" + v + ";"; });
        if (cs.display === "none") css += "display:none;";
        dst[i].setAttribute("style", css + (dst[i].getAttribute("style") || ""));
      }
      Array.prototype.forEach.call(clone.querySelectorAll(".mk-baked, .hit"), function (n) { n.parentNode.removeChild(n); });
      var xml = new XMLSerializer().serializeToString(clone);
      var url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
      var img = new Image();
      img.onload = function () {
        try { composePoster(img, W0, H0); }
        catch (e) { toast("匯出失敗：" + (e && e.message ? e.message : e), 4000); }
        URL.revokeObjectURL(url);
      };
      img.onerror = function () { URL.revokeObjectURL(url); toast("匯出失敗：瀏覽器無法轉換這張圖", 4000); };
      img.src = url;
    }
    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    function corners(ctx, x, y, w, h, len, color) {
      ctx.strokeStyle = color; ctx.lineWidth = 1.5;
      [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]].forEach(function (c) {
        ctx.beginPath();
        ctx.moveTo(c[0], c[1] + c[3] * len); ctx.lineTo(c[0], c[1]); ctx.lineTo(c[0] + c[2] * len, c[1]);
        ctx.stroke();
      });
    }
    function composePoster(img, W0, H0) {
      var S = 2, FOOT = 56;
      var cv = document.createElement("canvas");
      cv.width = W0 * S; cv.height = (H0 + FOOT) * S;
      var ctx = cv.getContext("2d");
      ctx.scale(S, S);
      var h1 = hudTL.querySelector("h1");
      var accent = (getComputedStyle(root).getPropertyValue("--accent") || "").trim() || "#e6c17a";
      var ink = cssColor(root, "color", "#efe8dc");
      var titleInk = cssColor(h1, "color", "#f3deaa");
      var panelBg = cssColor(hudTL, "backgroundColor", "rgba(26, 21, 16, 0.93)");
      if (/rgba\([^)]*,\s*0(\.\d+)?\)$/.test(panelBg) && !/0\.9/.test(panelBg)) panelBg = "rgba(26, 21, 16, 0.93)";
      var displayFont = h1 ? getComputedStyle(h1).fontFamily : "serif";
      var bodyFont = getComputedStyle(root).fontFamily;
      ctx.fillStyle = SEA_DEEP || "#0f1c21";
      ctx.fillRect(0, 0, W0, H0 + FOOT);
      ctx.drawImage(img, 0, 0, W0, H0);
      var vg = ctx.createRadialGradient(W0 / 2, H0 / 2, Math.min(W0, H0) * 0.35, W0 / 2, H0 / 2, Math.max(W0, H0) * 0.72);
      vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(3,8,10,0.5)");
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W0, H0);

      /* title cartouche */
      var m = viewMetric();
      var it = activeIssue();
      var title = cfg.title || "";
      var when = m && (m._hist || m._base) ? (state.year != null ? state.year + " 年" : "最新年份") : "";
      var sub = [(cfg.name && (cfg.name.zhHant || cfg.name.native)) || "", it ? it.label : (modeById[state.mode] || {}).label, m && !m.overview ? m.label : "", when].filter(Boolean).join(" · ");
      ctx.font = "700 22px " + displayFont;
      var tw = Math.max(ctx.measureText(title).width, (ctx.font = "13px " + bodyFont, ctx.measureText(sub).width)) + 40;
      roundRect(ctx, 18, 18, tw, 72, 3);
      ctx.fillStyle = panelBg; ctx.fill();
      ctx.strokeStyle = "rgba(201,164,92,0.55)"; ctx.lineWidth = 1; ctx.stroke();
      corners(ctx, 22, 22, tw - 8, 64, 9, accent);
      ctx.fillStyle = titleInk; ctx.font = "700 22px " + displayFont; ctx.textBaseline = "alphabetic";
      ctx.fillText(title, 38, 50);
      ctx.fillStyle = accent; ctx.font = "13px " + bodyFont;
      ctx.fillText(sub, 38, 74);

      /* legend from the live legend panel */
      var rows = Array.prototype.map.call(legendEl.querySelectorAll(".leg-class"), function (row) {
        var sw = row.querySelector(".swatch");
        return { color: sw ? getComputedStyle(sw).backgroundColor : "#888", striped: sw && sw.className.indexOf("sw-") >= 0, text: (row.querySelector(".leg-range") || row).textContent.trim() };
      });
      if (rows.length) {
        var lt = (legendEl.querySelector(".leg-title") || {}).textContent || "";
        ctx.font = "12px " + bodyFont;
        var lw = Math.max(ctx.measureText(lt).width + 8, rows.reduce(function (a, r) { return Math.max(a, ctx.measureText(r.text).width); }, 0) + 34) + 28;
        var lh = 40 + rows.length * 19;
        var lx = 18, ly = H0 - 18 - lh;
        roundRect(ctx, lx, ly, lw, lh, 3);
        ctx.fillStyle = panelBg; ctx.fill();
        ctx.strokeStyle = "rgba(201,164,92,0.55)"; ctx.lineWidth = 1; ctx.stroke();
        corners(ctx, lx + 4, ly + 4, lw - 8, lh - 8, 8, accent);
        ctx.fillStyle = titleInk; ctx.font = "700 12.5px " + bodyFont;
        ctx.fillText(lt, lx + 14, ly + 24);
        rows.forEach(function (r, k) {
          var y = ly + 36 + k * 19;
          ctx.fillStyle = r.color; ctx.fillRect(lx + 14, y, 16, 11);
          if (r.striped) {
            ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1;
            for (var sx = -11; sx < 16; sx += 4) { ctx.beginPath(); ctx.moveTo(lx + 14 + sx, y + 11); ctx.lineTo(lx + 14 + sx + 11, y); ctx.stroke(); }
          }
          ctx.strokeStyle = "rgba(0,0,0,0.6)"; ctx.lineWidth = 1; ctx.strokeRect(lx + 14.5, y + 0.5, 15, 10);
          ctx.fillStyle = ink; ctx.font = "12px " + bodyFont;
          ctx.fillText(r.text, lx + 38, y + 10);
        });
      }

      /* map frame + footer */
      ctx.strokeStyle = accent; ctx.lineWidth = 1;
      ctx.strokeRect(8.5, 8.5, W0 - 17, H0 - 17);
      corners(ctx, 12, 12, W0 - 24, H0 - 24, 16, accent);
      var fg = ctx.createLinearGradient(0, H0, 0, H0 + FOOT);
      fg.addColorStop(0, "#28211a"); fg.addColorStop(1, "#16130f");
      ctx.fillStyle = fg; ctx.fillRect(0, H0, W0, FOOT);
      ctx.fillStyle = accent; ctx.fillRect(0, H0, W0, 1);
      var credit = [cfg.yearNote].concat(cfg.credits || []).filter(Boolean).join(" · ");
      var srcList = (Array.isArray(data.sources) ? data.sources : (data.sources && data.sources.items) || []).map(function (s) { return s.site || s.agency || s.title; }).filter(Boolean);
      var srcLine = srcList.length ? "資料：" + srcList.slice(0, 4).join("、") + (srcList.length > 4 ? " 等 " + srcList.length + " 項" : "") : "";
      ctx.font = "12px " + bodyFont; ctx.fillStyle = ink;
      ctx.fillText(credit, 18, H0 + 23, Math.max(120, W0 - 190));
      ctx.fillStyle = "rgba(239,232,220,0.65)";
      ctx.fillText(srcLine, 18, H0 + 42, Math.max(120, W0 - 190));
      var stamp = "MapBook · " + new Date().toISOString().slice(0, 10);
      ctx.font = "700 12px " + displayFont; ctx.fillStyle = accent;
      ctx.fillText(stamp, W0 - 18 - ctx.measureText(stamp).width, H0 + 33);

      cv.toBlob(function (blob) {
        if (!blob) { toast("匯出失敗：畫布無法輸出", 4000); return; }
        var a = document.createElement("a");
        a.download = (cfg.id || "map") + "-" + (state.issue || state.colorView || state.mode || "view") +
        (state.year != null ? "-" + state.year : "") + (state.delta ? "-change" : "") + ".png";
        a.href = URL.createObjectURL(blob);
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 1500);
        toast("已匯出 " + a.download);
      }, "image/png");
    }

    root.appendChild(mapRoot);
    root.appendChild(vignette);
    /* config.ui.rail replaces the round zoom dock with the slim icon rail. */
    if (!UI.rail) root.appendChild(zoomDock);
    root.appendChild(hudTL);
    root.appendChild(legendEl);
    root.appendChild(panel);
    root.appendChild(hudBR);
    root.appendChild(tip);
    root.appendChild(backdrop);
    atlasMount();
    syncSkinChrome();

    function shortYear() { return cfg.yearNote || ""; }
    function yearCredit() {
      var bits = [];
      if (cfg.yearNote) bits.push(cfg.yearNote);
      if (cfg.relief) bits.push("底圖 " + (cfg.relief.source || "Natural Earth"));
      (cfg.credits || []).forEach(function (c) { bits.push(c); });
      return bits.join(" · ");
    }
    function setChipText(btn, label) {
      var n = btn.firstChild;
      while (n) {
        var next = n.nextSibling;
        if (n.nodeType === 3) btn.removeChild(n);
        n = next;
      }
      btn.appendChild(document.createTextNode(label));
    }
    function syncBrief() {
      briefBody.hidden = !state.briefOpen;
      briefBtn.setAttribute("aria-expanded", state.briefOpen ? "true" : "false");
      setChipText(briefBtn, state.briefOpen ? "收起說明" : "說明");
      scheduleUrlSync();
    }
    function openModal(on) {
      state.srcOpen = !!on;
      backdrop.hidden = !state.srcOpen;
      srcBtn.setAttribute("aria-expanded", state.srcOpen ? "true" : "false");
      scheduleUrlSync();
    }

    function renderSeg() {
      Object.keys(segBtns).forEach(function (id) {
        segBtns[id].disabled = false;
        segBtns[id].setAttribute("aria-pressed", state.colorView === id ? "true" : "false");
        segBtns[id].setAttribute("aria-disabled", "false");
      });
      if (layerBtns.industry) {
        layerBtns.industry.setAttribute("aria-pressed", state.industry ? "true" : "false");
      }
    }

    function syncChrome() {
      Object.keys(layerBtns).forEach(function (id) {
        layerBtns[id].setAttribute("aria-pressed", state[id] ? "true" : "false");
      });
      Object.keys(modeBtns).forEach(function (id) {
        modeBtns[id].setAttribute("aria-pressed", !state.issue && state.mode === id ? "true" : "false");
      });
      Object.keys(issueBtns).forEach(function (id) {
        issueBtns[id].setAttribute("aria-pressed", state.issue === id ? "true" : "false");
      });
      renderSeg();
    }

    function switchIssue(id) {
      applyIssue(id);
      hideTip();
      syncChrome();
      renderMap();
      renderLegend();
      renderPanel();
    }

    function switchMode(id, resetCam) {
      state.issue = null;
      applyModeLayers(id);
      if (resetCam) {
        state.sel = null;
        hideTip();
        fitCam();
        applyView();
      }
      syncChrome();
      renderMap();
      renderLegend();
      renderPanel();
    }

    function legendRow(contentNodes, label) {
      var row = el("div", { class: "leg-row" });
      (contentNodes || []).forEach(function (n) { row.appendChild(n); });
      row.appendChild(document.createTextNode(" " + label));
      return row;
    }

    var STATUS_LEGEND = {
      zero: { label: "為零（有統計）", cls: "sw-zero" },
      missing: { label: "無資料／未單列（不當作零）", cls: "sw-missing" },
      suppressed: { label: "未公開（保密）", cls: "sw-suppressed" }
    };
    function applyDim(key) {
      var on = key != null;
      Array.prototype.forEach.call(svg.querySelectorAll(".region"), function (p) {
        p.classList.toggle("is-dim", on && p.getAttribute("data-cls") !== String(key));
      });
      Array.prototype.forEach.call(legendEl.querySelectorAll(".leg-class"), function (row) {
        row.classList.toggle("is-pinned", state.legendPin != null && row.getAttribute("data-cls") === String(state.legendPin));
      });
    }
    function markLegendClass(key) {
      Array.prototype.forEach.call(legendEl.querySelectorAll(".leg-class"), function (row) {
        row.classList.toggle("is-active", key != null && row.getAttribute("data-cls") === String(key));
      });
    }
    function legendClassRow(key, swatch, label, count) {
      var row = el("button", { class: "leg-row leg-class", type: "button", "data-cls": String(key) });
      row.appendChild(swatch);
      row.appendChild(el("span", { class: "leg-range", text: label }));
      row.appendChild(el("span", { class: "leg-count", text: String(count) }));
      row.addEventListener("pointerenter", function () { applyDim(key); });
      row.addEventListener("pointerleave", function () { applyDim(state.legendPin); });
      row.addEventListener("click", function () {
        state.legendPin = state.legendPin === key ? null : key;
        applyDim(state.legendPin);
      });
      return row;
    }

    function lineSwatch(color, width, dash, ties) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("class", "mk-icon");
      s.setAttribute("viewBox", "0 0 28 12");
      s.setAttribute("width", "28");
      s.setAttribute("height", "12");
      var halo = document.createElementNS("http://www.w3.org/2000/svg", "path");
      halo.setAttribute("d", "M2 6 H26");
      halo.setAttribute("fill", "none");
      halo.setAttribute("stroke", "#F3EAD8");
      halo.setAttribute("stroke-width", String(Number(width) + 2));
      halo.setAttribute("stroke-linecap", "round");
      var ln = document.createElementNS("http://www.w3.org/2000/svg", "path");
      ln.setAttribute("d", "M2 6 H26");
      ln.setAttribute("fill", "none");
      ln.setAttribute("stroke", color);
      ln.setAttribute("stroke-width", String(width));
      ln.setAttribute("stroke-linecap", "round");
      if (dash) ln.setAttribute("stroke-dasharray", dash);
      s.appendChild(halo);
      s.appendChild(ln);
      if (ties) {
        var tl = document.createElementNS("http://www.w3.org/2000/svg", "path");
        tl.setAttribute("d", "M2 6 H26");
        tl.setAttribute("stroke", "#F3EAD8");
        tl.setAttribute("stroke-width", String(Number(width) * 0.42));
        tl.setAttribute("stroke-dasharray", "3 3");
        s.appendChild(tl);
      }
      return s;
    }
    function renderLegend() {
      scheduleUrlSync();
      syncTimeline();
      legendEl.innerHTML = "";
      var legendNotes = [];
      var m = viewMetric();
      if (m && m.overview) {
        legendEl.appendChild(el("div", { class: "leg-title", text: m.label }));
        markerMetrics.forEach(function (mm) {
          var min = mm.marker.min ? "（≥ " + fmtMetric(mm, mm.marker.min) + "）" : "";
          legendEl.appendChild(legendRow([htmlIcon(mm.marker.icon)], mm.label + min));
        });
        if (m.legend) legendEl.firstChild.title = m.legend;
      } else if (m) {
        var title = el("div", { class: "leg-title" });
        if (m.marker) title.appendChild(htmlIcon(m.marker.icon, 20));
        var ttl = m.legend || m.label;
        if (!m._base && m._hist && state.year != null) ttl = m.label + "（" + state.year + " 年）";
        title.appendChild(document.createTextNode(ttl));
        legendEl.appendChild(title);
        var list = el("div", { class: "leg-classes" });
        var b = m._breaks;
        m._colors.forEach(function (col, i) {
          var label;
          if (m.categories) label = m.categories[i].label;
          else {
            var lo = fmtMetric(m, b[i]), hi = fmtMetric(m, b[i + 1]);
            label = lo === hi ? lo : lo + " – " + hi;
            if (m._labels) label = m._labels[i] + "（" + label + "）";
          }
          list.appendChild(legendClassRow(i, el("span", { class: "swatch", style: "background:" + col }), label, m._counts[i]));
        });
        ["zero", "missing", "suppressed"].forEach(function (st) {
          if (!m._status[st]) return;
          list.appendChild(legendClassRow(st, el("span", { class: "swatch " + STATUS_LEGEND[st].cls }), STATUS_LEGEND[st].label, m._status[st]));
        });
        legendEl.appendChild(list);
        title.title = (m._base ? "中間色是持平；分級依各" + regionNoun + "變化幅度自動取。" : m._poolBreaks ? "自然斷點分級，各年共用同一套，顏色可以跨年比較。" : m.categories ? "" : "自然斷點分級。") +
          "滑過分級可在地圖上標出，點選可鎖定；右側數字是" + regionNoun + "數。";
      }
      if (state[BADGE_LAYER] && metricsDef.badgeLegend) {
        legendNotes.push(metricsDef.badgeLegend);
      }
      if (state.ports) {
        portTiers.forEach(function (t) {
          var n = points.filter(function (pt) { return portTier(pt) === t; }).length;
          legendEl.appendChild(legendRow([tokenIcon("port", Math.round(22 * (t.scale || 1)), TONES[t.tone])], t.label + "（" + n + "）"));
        });
      }
      lineLayers.forEach(function (ly) {
        if (!state[ly.id]) return;
        var st = ly.style || {};
        legendEl.appendChild(legendRow([lineSwatch(st.color || "#6b4a2a", st.width || 1, st.dash)], ly.legend || ly.label));
        if (st.fill) {
          var box = document.createElement("span");
          box.style.cssText = "display:inline-block;width:18px;height:10px;border-radius:2px;background:" + (st.fillColor || st.color || "#6b4a28") + ";opacity:0.45;border:1px solid " + (st.color || "#6b4a2a");
          legendEl.appendChild(legendRow([box], st.fillLegend || "高程帶：越高色越深（平滑示意）"));
        }
        if (st.majorEvery) legendEl.appendChild(legendRow([lineSwatch(st.color || "#6b4a2a", st.majorWidth || (st.width || 1) * 1.9)], "每 " + st.majorEvery + (st.labelSuffix || "") + " 一條粗線"));
      });
      pointLayers.forEach(function (ly) {
        if (!state[ly.id]) return;
        legendEl.appendChild(legendRow([pointSwatch(ly)], ly.legend || ly.label));
      });
      var lg = cfg.lineLegend || {};
      if (state.roads) {
        legendEl.appendChild(legendRow([lineSwatch("#C44A2A", 3)], lg.expressway || LINE_LABELS.expressway));
        legendEl.appendChild(legendRow([lineSwatch("#7A6A50", 1.4)], lg.national || LINE_LABELS.national));
      }
      if (state.railways) {
        legendEl.appendChild(legendRow([lineSwatch("#1A1210", 3.2, null, true)], lg.hsr || LINE_LABELS.hsr));
        legendEl.appendChild(legendRow([lineSwatch("#3F3A34", 1.6)], lg.main || LINE_LABELS.main));
        legendEl.appendChild(legendRow([lineSwatch("#5A554C", 1.1, "4 2")], lg.branch || LINE_LABELS.branch + "（放大後）"));
      }
      if (state.metro) {
        legendEl.appendChild(legendRow([lineSwatch("#3A4A5C", 1.5)], lg.subway || LINE_LABELS.subway));
        legendEl.appendChild(legendRow([lineSwatch("#7A5A28", 1.1, "4 2")], lg.light_rail || LINE_LABELS.light_rail));
      }
      if (state.ports || state.airports) {
        legendNotes.push(SK.toneLegend || "外框顏色＝重要度：紅框為國家門戶，藍框為區域，灰框為地方。");
      }
      var ov = activeIssue() && activeIssue().overlay;
      if (ov) {
        var seenL = {}, seenP = {};
        (ov.lines || []).forEach(function (ln) {
          var st = ISSUE_LINE[ln.kind] || ISSUE_LINE.divide;
          var key = ln.kind + "|" + (ln.legend || ln.label);
          if (seenL[key]) return;
          seenL[key] = true;
          legendEl.appendChild(legendRow([lineSwatch(st.color, st.w, st.dash)], ln.legend || ln.label));
        });
        (ov.points || []).forEach(function (p) {
          if (seenP[p.kind]) return;
          seenP[p.kind] = true;
          legendEl.appendChild(legendRow([issuePointSwatch(p.kind)], (ov.pointLegend || {})[p.kind] || ISSUE_POINT[p.kind].label));
        });
      }
      if (state.airports) {
        legendEl.appendChild(legendRow([tokenIcon("airportIntl", 24, TONES.gateway)], "國際機場"));
        legendEl.appendChild(legendRow([tokenIcon("airportDom", 18, TONES.local)], "國內機場"));
      }
      if (legendNotes.length) {
        var lsec = el("div", { class: "leg-notes" });
        legendNotes.forEach(function (t) { attachNote(t, lsec); });
        legendEl.appendChild(lsec);
      }
      legendEl.hidden = !legendEl.childNodes.length;
    }

    function currentCell(r) {
      var m = viewMetric();
      if (!m || m.overview) return null;
      return m._cells[r.id];
    }
    function fillOf(r) {
      var c = currentCell(r);
      if (c && (c.status === "missing")) return "url(#nodata-hatch)";
      if (c && (c.status === "suppressed")) return "url(#nodata-dots)";
      return classColor(viewMetric(), c, r);
    }
    /* Muted land fill for contextLand: reads as land (not sea) in every skin, but not as a metric class. */
    function contextLandFill() {
      if (SK.contextLand) return SK.contextLand;
      var c = hexToRgb(LAND);
      var lum = (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255;
      if (lum < 0.3) return mixHex(LAND, "#8a7a62", 0.32);
      return toneColor(LAND, { sat: 0.5, light: -0.1, mix: "#8a8680", mixAmt: 0.2 });
    }
    function solidFillOf(r) {
      return classColor(viewMetric(), currentCell(r), r);
    }

    function zoomK() {
      return fitWidthForAspect(viewportAspect()) / cam.w;
    }
    /* Map units shrink as zoom-in grows, so labels and markers grow only gently on screen
       (markers ~ z^0.28, labels ~ z^0.45) inside the default zoom-out range (outPad 1.2, z >= 5/6).
       Past that, keep map-unit size fixed so screen size shrinks with the map. Places that stay
       on the default outPad 1.2 never enter this branch, so their icon size is unchanged. */
    function scalePastDefaultOut(z, exp) {
      var z0 = Math.max(z, 1e-6);
      var join = 1 / OUT_PAD;
      if (z0 >= join) return Math.pow(Math.max(z0, 0.5), exp);
      return Math.pow(join, exp);
    }
    /* theme.labelScale (optional): a map whose fitted view is small on screen (a world map) can enlarge every label. */
    function labelScale(z) { return scalePastDefaultOut(z, -0.55) * (theme.labelScale || 1); }
    function markerScale(z) { return ICON_BOOST * scalePastDefaultOut(z, -0.72); }
    var ICON_BOOST = theme.iconScale || 1.35;
    var regionHoverG = null;
    /* Generic line layers (contours, rivers, borders, routes): config.layers entries with type "lines". */
    var lineLayers = (cfg.layers || []).filter(function (ly) { return ly.type === "lines"; });
    function lineItems(ly) {
      var src = data[ly.source || ly.id];
      return ((src && src.items) || []).filter(function (it) { return it.coords && it.coords.length > 1; });
    }
    function isMajorLine(ly, it) {
      var every = (ly.style || {}).majorEvery;
      return !!(every && it.value != null && it.value % every === 0);
    }
    function activeIssue() { return state.issue ? issueById[state.issue] : null; }
    var ISSUE_LINE = {
      ridge: { color: "#4a2f18", w: 3.4, dash: null, halo: "#efe2c2", label: "山脊（示意）" },
      path: { color: "#b3261e", w: 2.4, dash: "7 4", halo: "#f6e7d4", label: "路徑（示意）" },
      divide: { color: "#6d1a3a", w: 2.6, dash: "2 4", halo: "#f3e6dc", label: "分界（示意）" }
    };
    var ISSUE_POINT = {
      quake: { label: "地震震央" },
      peak: { label: "主要山峰" },
      pass: { label: "山口／嶺" },
      event: { label: "歷史事件地點" },
      storm: { label: "颱風登陸處" }
    };
    function drawIssuePoint(parent, kind, x, y, s) {
      var g = svgEl("g", { transform: "translate(" + x + "," + y + ") scale(" + s + ")" });
      if (kind === "quake") {
        [9, 6].forEach(function (r) { g.appendChild(svgEl("circle", { r: r, fill: "none", stroke: "#b3261e", "stroke-width": 1.4, "stroke-opacity": r === 9 ? 0.55 : 0.85 })); });
        g.appendChild(svgEl("circle", { r: 3, fill: "#b3261e", stroke: "#fff3e0", "stroke-width": 1 }));
      } else if (kind === "peak") {
        g.appendChild(svgEl("path", { d: "M0 -7 L7 5 L-7 5 Z", fill: "#4a2f18", stroke: "#efe2c2", "stroke-width": 1.2, "stroke-linejoin": "round" }));
        g.appendChild(svgEl("path", { d: "M0 -7 L2.6 -2.4 L0 -1 L-2.6 -2.4 Z", fill: "#f3ead8" }));
      } else if (kind === "pass") {
        g.appendChild(svgEl("path", { d: "M-7 4 Q0 -8 7 4", fill: "none", stroke: "#efe2c2", "stroke-width": 4, "stroke-linecap": "round" }));
        g.appendChild(svgEl("path", { d: "M-7 4 Q0 -8 7 4", fill: "none", stroke: "#4a2f18", "stroke-width": 2, "stroke-linecap": "round" }));
      } else if (kind === "storm") {
        g.appendChild(svgEl("circle", { r: 7, fill: "#f6e7d4", stroke: "#b3261e", "stroke-width": 1.6, "stroke-dasharray": "3 2" }));
        g.appendChild(svgEl("circle", { r: 2.6, fill: "#b3261e" }));
      } else {
        g.appendChild(svgEl("path", { d: "M0 -7 L7 0 L0 7 L-7 0 Z", fill: "#2a1a0c", stroke: "#e6c17a", "stroke-width": 1.4 }));
      }
      parent.appendChild(g);
      return g;
    }
    function issuePointSwatch(kind) {
      var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("class", "mk-icon");
      s.setAttribute("viewBox", "-11 -11 22 22");
      s.setAttribute("width", "20");
      s.setAttribute("height", "20");
      drawIssuePoint(s, kind, 0, 0, 1);
      return s;
    }
    var BADGE_LAYER = metricsDef.badgeLayer || "industry";
    var MARKER_LAYER = metricsDef.markerLayer || "materials";

    function showRegionLabel(r, z) {
      return r.labelMinZoom == null || z >= r.labelMinZoom;
    }

    function rankedMetrics(r, rankKey, limit) {
      var list = metricItems.filter(function (m) {
        return m.rank === rankKey && m._cells[r.id] && m._cells[r.id].status == null;
      }).map(function (m) {
        return { metric: m, id: m.id, label: m.label, v: m._cells[r.id].v, color: m.color || "#c0a878" };
      });
      list.sort(function (a, b) { return b.v - a.v; });
      return limit ? list.slice(0, limit) : list;
    }

    function pointInRing(lon, lat, ring) {
      var inside = false;
      for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        var xi = ring[i][0], yi = ring[i][1], xj = ring[j][0], yj = ring[j][1];
        if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / ((yj - yi) || 1e-12) + xi)) inside = !inside;
      }
      return inside;
    }
    function pointInGeom(lon, lat, geom) {
      if (!geom) return false;
      function inPoly(rings) {
        if (!rings || !rings.length || !pointInRing(lon, lat, rings[0])) return false;
        for (var i = 1; i < rings.length; i++) {
          if (pointInRing(lon, lat, rings[i])) return false;
        }
        return true;
      }
      if (geom.type === "Polygon") return inPoly(geom.coordinates);
      if (geom.type === "MultiPolygon") {
        for (var i = 0; i < geom.coordinates.length; i++) {
          if (inPoly(geom.coordinates[i])) return true;
        }
      }
      return false;
    }
    function airportsInRegion(r) {
      var f = geomById[r.id];
      if (!f) return [];
      return airports.filter(function (ap) { return pointInGeom(ap.lon, ap.lat, f.geometry); });
    }
    function portsInRegion(r) {
      return points.filter(function (pt) { return pt.region === r.id; });
    }
    function mixHex(hex, other, amt) {
      function parse(h) {
        h = String(h).replace("#", "");
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
      }
      var a = parse(hex), b = parse(other || "#FFF3C4");
      var c = [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * amt); });
      return "#" + c.map(function (n) { return (n < 16 ? "0" : "") + n.toString(16); }).join("");
    }

    function showPortLabel(pt, z) {
      if (pt.labelMinZoom != null) return z >= pt.labelMinZoom;
      if ((pt.rt || 0) >= 100000) return true;
      if ((pt.rt || 0) >= 20000) return z >= 1.7;
      return z >= 2.4;
    }

    function showAirportLabel(ap, z) {
      if (ap.labelMinZoom != null) return z >= ap.labelMinZoom;
      return z >= (ap.category === "international" ? 1.35 : 2.05);
    }

    function lineKindLabel(kind) {
      return LINE_LABELS[kind] || kind || "";
    }

    function labelBox(text, x, y, anchor, fontSize, spacing) {
      var w = String(text).length * (fontSize * 1.05 + (spacing || 0));
      var left = x;
      if (anchor === "middle") left = x - w / 2;
      else if (anchor === "end") left = x - w;
      return { x: left, y: y - fontSize * 0.85, w: w, h: fontSize * 1.15 };
    }

    function boxesOverlap(a, b, pad) {
      pad = pad == null ? 4 : pad;
      return !(a.x + a.w + pad < b.x || b.x + b.w + pad < a.x || a.y + a.h + pad < b.y || b.y + b.h + pad < a.y);
    }

    function bindFeature(node, kind, id) {
      node.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (drag.moved) return;
        var k = kind, fid = id;
        /* A point of a generic point layer stands for its host region (if any). */
        if (k === "lpoint") {
          var lp = layerPointByKey[fid];
          if (!lp || !lp.region || !regionById[lp.region]) return;
          k = "region"; fid = lp.region;
        }
        if (k === "region" && fid !== state.sel && regionById[state.sel] && (state.cmpPick || compareIds())) {
          setCompare(fid);
          return;
        }
        /* camera "fly": the first click only selects; clicking the selected region again flies there. */
        if (FLY && k === "region" && fid === state.sel) { flyToRegion(fid); return; }
        selectFeature(fid);
      });
      node.addEventListener("pointerenter", function (ev) {
        if (drag.on) return;
        setHover(kind, id, ev);
      });
      node.addEventListener("pointermove", function (ev) {
        if (drag.on) return;
        if (state.hover === id) placeTip(ev);
      });
      node.addEventListener("pointerleave", function () {
        if (state.hover === id && !queryStickyHover()) {
          state.hover = null;
          hideTip();
          clearHoverStroke();
          markLegendClass(null);
        }
      });
    }

    function queryStickyHover() {
      return query.get && query.get("hover") && query.get("hover") === state.hover;
    }

    function setHover(kind, id, ev) {
      state.hover = id;
      highlightHover(id);
      var hc = kind === "region" && regionById[id] ? currentCell(regionById[id]) : null;
      markLegendClass(hc ? hc.cls : null);
      var html = tipContent(kind, id);
      if (html && kind === "region" && id !== state.sel && regionById[state.sel] && (state.cmpPick || compareIds())) {
        html += "<div class=\"tip-row tip-cmp\">點選以對比 " + esc(regionById[state.sel].name) + "</div>";
      }
      if (!html) { hideTip(); return; }
      tip.innerHTML = html;
      tip.hidden = false;
      placeTip(ev);
    }

    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"]/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[ch];
      });
    }
    function metricLine(m, rid) {
      var c = cellOf(m.id, rid);
      var q = qualityOf(m, c), tags = [];
      if (!c.status && c.year && m._newest && c.year !== m._newest) tags.push(c.year + " 年");
      if (q) tags.push(QUALITY_TEXT[q]);
      return m.label + (c.status || m.categories ? "：" : " ") + cellText(m, c) + (tags.length ? "（" + tags.join("，") + "）" : "");
    }
    function colorTip(r) {
      var m = viewMetric();
      if (!m || m.overview) return "";
      return metricLine(m, r.id);
    }
    function rankText(m, rid) {
      var i = m._ranked ? m._ranked.indexOf(rid) : -1;
      return i < 0 ? "" : "第 " + (i + 1) + "／" + m._ranked.length + " 名";
    }
    function shareText(label, v, total) {
      if (!total || v == null) return "";
      return label + " " + ((v / total) * 100).toFixed(1) + "%";
    }

    function issueRole(rid) {
      var it = activeIssue();
      return it && it.regionNotes ? it.regionNotes[rid] || "" : "";
    }
    function tipContent(kind, id) {
      if (kind === "lpoint") {
        var lpt = layerPointByKey[id];
        if (!lpt) return "";
        var lh = "<div class=\"tip-title\">" + esc(lpt.name) + "</div>";
        if (lpt._layer && lpt._layer.label) lh += "<div class=\"tip-row tip-rank\">" + esc(lpt._layer.label) + "</div>";
        if (lpt.note) lh += "<div class=\"tip-row\">" + esc(lpt.note) + "</div>";
        if (lpt.region && regionById[lpt.region]) lh += "<div class=\"tip-row\">" + esc(regionById[lpt.region].name) + "</div>";
        return lh;
      }
      if (kind === "region" && regionById[id]) {
        var base = tipContentBase(kind, id);
        if (!base) return base;
        if (FLY && id === state.sel) base += "<div class=\"tip-row tip-main\">再點一下飛過去</div>";
        else if (regionById[id].place) base += "<div class=\"tip-row tip-rank\">有詳細地圖</div>";
        return base;
      }
      return tipContentBase(kind, id);
    }
    function tipContentBase(kind, id) {
      if (kind === "issuept") {
        var ip = ((activeIssue() || {}).overlay || {}).points;
        var p = ip && ip[Number(id.split(":")[1])];
        if (!p) return "";
        var h = "<div class=\"tip-title\">" + esc(p.label || ISSUE_POINT[p.kind].label) + "</div>";
        h += "<div class=\"tip-row tip-rank\">" + esc(ISSUE_POINT[p.kind] ? ISSUE_POINT[p.kind].label : "") + "</div>";
        if (p.note) h += "<div class=\"tip-row\">" + esc(p.note) + "</div>";
        return h;
      }
      if (kind === "resource") {
        var parts = id.split(":");
        var r = regionById[parts[1]];
        var m = metricById[parts[2]];
        if (!r || !m) return "";
        var c = cellOf(m.id, r.id);
        var s = "<div class=\"tip-title\">" + esc(r.name + " · " + m.label) + "</div>";
        if (c.status) {
          s += "<div class=\"tip-row\">" + esc((m.qtyLabel || "數值") + "：" + cellText(m, c)) + "</div>";
        } else {
          s += "<div class=\"tip-row\">" + esc((m.year ? m.year + " 年" : "") + (m.qtyLabel || "") + " " + cellText(m, c)) + "</div>";
          var sh = shareText(m.shareLabel || "占全國", c.v, m.total);
          if (sh) s += "<div class=\"tip-row\">" + esc(sh) + "</div>";
          var rk = rankText(m, r.id);
          if (rk) s += "<div class=\"tip-row tip-rank\">" + esc(rk) + "</div>";
        }
        return s;
      }
      if (kind === "region") {
        var r = regionById[id];
        if (!r) return "";
        var rows = "<div class=\"tip-title\">" + esc(r.name) + "</div>";
        var cm = viewMetric();
        if (cm && !cm.overview) {
          rows += "<div class=\"tip-row tip-main\">" + esc(metricLine(cm, r.id)) + "</div>";
          if (cm._base) rows += "<div class=\"tip-row\">" + esc(metricLine(cm._base, r.id)) + "</div>";
          var rk2 = rankText(cm, r.id);
          if (rk2) rows += "<div class=\"tip-row tip-rank\">" + esc(rk2) + "</div>";
        }
        var role = issueRole(r.id);
        if (role) {
          rows += "<div class=\"tip-row tip-role\">" + esc(role.length > 60 ? role.slice(0, 58) + "…" : role) + "</div>";
          return rows;
        }
        (metricsDef.tooltip || []).forEach(function (mid) {
          if (mid === state.colorView || !metricById[mid]) return;
          rows += "<div class=\"tip-row\">" + esc(metricLine(metricById[mid], r.id)) + "</div>";
        });
        return rows;
      }
      if (kind === "airport") {
        var ap = airportById[id];
        if (!ap) return "";
        var s = "<div class=\"tip-title\">" + ap.name + "</div>";
        s += "<div class=\"tip-row\">" + (ap.categoryLabel || (ap.category === "international" ? "國際機場" : "國內機場")) + "</div>";
        if (ap.iata || ap.icao) {
          s += "<div class=\"tip-row\">";
          if (ap.iata) s += "IATA " + ap.iata;
          if (ap.iata && ap.icao) s += " · ";
          if (ap.icao) s += "ICAO " + ap.icao;
          s += "</div>";
        }
        var year = (data.airports && data.airports.year) || ap.passengersYear || 2024;
        if (ap.passengers != null) {
          s += "<div class=\"tip-row\">" + (ap.passengersYear || year) + " 年旅客 " + fmtInt(ap.passengers) + " 人</div>";
        } else {
          s += "<div class=\"tip-row\">全年旅客量：本圖未轉載官方分空港數字</div>";
        }
        s += "<div class=\"tip-row\">資料年份 " + year + "</div>";
        return s;
      }
      if (kind === "railway" || kind === "road") {
        var ln = kind === "railway" ? railwayById[id] : roadById[id];
        if (!ln) return "";
        var title = ln.nameZh || ln.name || (ln.ref ? (kind === "road" ? "公路 " : "鐵路 ") + ln.ref : lineKindLabel(ln.kind));
        var s = "<div class=\"tip-title\">" + title + "</div>";
        s += "<div class=\"tip-row\">" + lineKindLabel(ln.kind) + "</div>";
        if (ln.ref) s += "<div class=\"tip-row\">編號 " + ln.ref + "</div>";
        if (ln.name && ln.nameZh) s += "<div class=\"tip-row\">" + ln.name + "</div>";
        if (kind === "railway") {
          var rs = metroById[id] ? (data.metro || {}) : (data.railways || {});
          if (rs.osmTimestamp) s += "<div class=\"tip-row\">OSM 資料時點 " + String(rs.osmTimestamp).slice(0, 10) + "</div>";
          else if (rs.snapshot) s += "<div class=\"tip-row\">OSM 資料時點 " + rs.snapshot + "</div>";
        } else {
          var rd = data.roads || {};
          if (ln.kind === "expressway" && rd.sourceExpresswayTimestamp) s += "<div class=\"tip-row\">OSM 資料時點 " + rd.sourceExpresswayTimestamp.slice(0, 10) + "</div>";
          else if (rd.sourceNationalSnapshot) s += "<div class=\"tip-row\">OSM 資料時點 " + rd.sourceNationalSnapshot + "</div>";
        }
        return s;
      }
      var pt = null;
      points.forEach(function (p) { if (p.id === id) pt = p; });
      if (!pt) return "";
      var s = "<div class=\"tip-title\">" + pt.name + "</div>";
      var tr = portTier(pt);
      if (tr) s += "<div class=\"tip-row tip-main\">" + esc(tr.label.replace(/（.*$/, "")) + "</div>";
      s += "<div class=\"tip-row\">貨運量 " + fmtInt(pt.rt) + " " + PT_UNIT + "</div>";
      if (nationalRt) s += "<div class=\"tip-row\">占全國 " + ((pt.rt / nationalRt) * 100).toFixed(1) + "%</div>";
      return s;
    }

    function placeTip(ev) {
      if (!ev) return;
      var x = ev.clientX + 14, y = ev.clientY + 16;
      tip.hidden = false;
      var w = tip.offsetWidth || 160, h = tip.offsetHeight || 60;
      if (x + w > window.innerWidth - 8) x = ev.clientX - w - 12;
      if (y + h > window.innerHeight - 8) y = ev.clientY - h - 12;
      tip.style.left = Math.max(8, x) + "px";
      tip.style.top = Math.max(8, y) + "px";
    }

    function hideTip() {
      if (queryStickyHover()) return;
      tip.hidden = true;
    }

    function highlightHover(id) {
      clearHoverStroke();
      if (regionById[id] && geomById[id]) {
        if (regionHoverG && id !== state.sel) {
          regionHoverG.appendChild(svgEl("path", {
            d: geomToD(geomById[id].geometry, proj),
            fill: SK.hover, "fill-opacity": 0.16,
            stroke: SK.hover, "stroke-width": 1.8, "stroke-linejoin": "round",
            "vector-effect": "non-scaling-stroke"
          }));
        }
        return;
      }
      var nodes = svg.querySelectorAll("[data-id=\"" + id + "\"]");
      if (nodes[0]) {
        hoverEl = nodes[0].tagName === "g" ? nodes[0].querySelector(".hit, circle") || nodes[0] : nodes[0];
        if (hoverEl && hoverEl.getAttribute && id !== state.sel) {
          var zNow = zoomK();
          hoverEl.setAttribute("data-prev-stroke", hoverEl.getAttribute("stroke") || "");
          hoverEl.setAttribute("data-prev-sw", hoverEl.getAttribute("stroke-width") || "");
          hoverEl.setAttribute("stroke", SK.hover);
          hoverEl.setAttribute("stroke-width", String(hoverEl.tagName === "circle" ? 2.4 * markerScale(zNow) : 1.9 / zNow));
          if (hoverEl.tagName === "path" && hoverEl.getAttribute("fill") && hoverEl.getAttribute("fill") !== "none") {
            hoverEl.setAttribute("data-prev-fill", hoverEl.getAttribute("fill"));
            hoverEl.setAttribute("fill", mixHex(hoverEl.getAttribute("fill"), SK.hover, 0.22));
            var fo = hoverEl.getAttribute("fill-opacity");
            if (fo) {
              hoverEl.setAttribute("data-prev-fo", fo);
              hoverEl.setAttribute("fill-opacity", String(Math.min(1, Number(fo) + 0.1)));
            }
          }
        }
      }
    }

    function nodeIsSelected(node) {
      if (!state.sel || !node) return false;
      var n = node;
      while (n && n.getAttribute) {
        if (n.getAttribute("data-id") === state.sel) return true;
        n = n.parentNode;
      }
      return false;
    }

    function clearHoverStroke() {
      if (regionHoverG) while (regionHoverG.firstChild) regionHoverG.removeChild(regionHoverG.firstChild);
      if (!hoverEl) return;
      if (hoverEl.getAttribute && hoverEl.getAttribute("data-prev-stroke") != null) {
        if (!nodeIsSelected(hoverEl)) {
          var prev = hoverEl.getAttribute("data-prev-stroke");
          var prevSw = hoverEl.getAttribute("data-prev-sw");
          if (prev) hoverEl.setAttribute("stroke", prev);
          else hoverEl.removeAttribute("stroke");
          if (prevSw) hoverEl.setAttribute("stroke-width", prevSw);
          else hoverEl.removeAttribute("stroke-width");
          if (hoverEl.getAttribute("data-prev-fill")) {
            hoverEl.setAttribute("fill", hoverEl.getAttribute("data-prev-fill"));
          }
          if (hoverEl.getAttribute("data-prev-fo")) {
            hoverEl.setAttribute("fill-opacity", hoverEl.getAttribute("data-prev-fo"));
          }
        }
        hoverEl.removeAttribute("data-prev-stroke");
        hoverEl.removeAttribute("data-prev-sw");
        hoverEl.removeAttribute("data-prev-fill");
        hoverEl.removeAttribute("data-prev-fo");
      }
      hoverEl = null;
    }

    /* Edge-band fade for contextLand: dissolve along the projection frame, not by
       distance to this place's regions (that made curved isolines and faded corners first).
       Mid-sides stay equal-width and straight; corners use a rounded-rect SDF (quarter-circle
       isolines). Official coasts and the land border stay sharp. Computed once in map space. */
    function contextFadeParams() {
      var fade = contextLand.fade || {};
      var span = Math.min(proj.lonMax - proj.lonMin, proj.latMax - proj.latMin);
      var bandDeg = fade.bandDeg != null ? fade.bandDeg : span * 0.08;
      if (!(bandDeg > 0)) bandDeg = span * 0.08;
      var band = bandDeg * size.scale;
      return {
        band: band,
        radius: band,
        frameL: project(proj.lonMin, proj.latMin, proj)[0],
        frameR: project(proj.lonMax, proj.latMin, proj)[0],
        frameT: project(proj.lonMin, proj.latMax, proj)[1],
        frameB: project(proj.lonMin, proj.latMin, proj)[1]
      };
    }
    /* Interior SDF of a rounded rectangle flush with the projection frame.
       Mid-sides: same as min(dx, dy) — equal-width straight isolines.
       Corners: quarter-circle isolines of radius `radius` (defaults to the band),
       so the fade does not meet at a right-angle L. Not a distance field from official land. */
    function fadeDistToFrame(mx, my, params) {
      var dx = Math.min(mx - params.frameL, params.frameR - mx);
      var dy = Math.min(my - params.frameT, params.frameB - my);
      var r = params.radius;
      if (r > 0 && dx < r && dy < r) {
        var qx = r - dx, qy = r - dy;
        return r - Math.sqrt(qx * qx + qy * qy);
      }
      return Math.min(dx, dy);
    }
    /* Same fade as the fill: alpha from rounded-rect distance to the projection frame.
       Official land stays opaque. Used for fill, coast strokes/glow, and context labels. */
    function fadeAlphaAtMap(mx, my, params) {
      params = params || contextFadeParams();
      var dEdge = fadeDistToFrame(mx, my, params);
      var band = params.band;
      if (dEdge >= band) return 255;
      if (dEdge <= 0) return 0;
      var mu = 1 - dEdge / band;
      mu = mu * mu * (3 - 2 * mu);
      return Math.round(255 * (1 - mu));
    }
    function buildContextFade(placeD, contextD) {
      if (!contextD) return null;
      var fadeKey = String((contextLand.fade && contextLand.fade.bandDeg) || "");
      if (contextFadeCache && contextFadeCache.placeD === placeD && contextFadeCache.contextD === contextD && contextFadeCache.fadeKey === fadeKey) {
        return contextFadeCache;
      }
      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext && canvas.getContext("2d");
      if (!ctx || typeof Path2D !== "function") return null;
      var params = contextFadeParams();
      var pad = Math.max(48, params.band * 0.15);
      var glowR = 40;
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      function accBBox(d) {
        if (!d) return;
        var tmp = svgEl("path", { d: d, fill: "none" });
        svg.appendChild(tmp);
        try {
          var b = tmp.getBBox();
          if (b && isFinite(b.width) && b.width + b.height > 0) {
            x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
            x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
          }
        } catch (e) {}
        svg.removeChild(tmp);
      }
      accBBox(placeD);
      accBBox(contextD);
      if (!isFinite(x0) || !isFinite(x1) || x1 <= x0 || y1 <= y0) {
        var bb = contextLand.bbox || {};
        var corners = [
          [proj.lonMin, proj.latMin], [proj.lonMax, proj.latMax],
          [bb.lonMin, bb.latMin], [bb.lonMax, bb.latMax],
          [bb.lonMin, bb.latMax], [bb.lonMax, bb.latMin]
        ];
        x0 = Infinity; y0 = Infinity; x1 = -Infinity; y1 = -Infinity;
        corners.forEach(function (c) {
          if (c[0] == null || c[1] == null) return;
          var pt = project(c[0], c[1], proj);
          x0 = Math.min(x0, pt[0]); y0 = Math.min(y0, pt[1]);
          x1 = Math.max(x1, pt[0]); y1 = Math.max(y1, pt[1]);
        });
      }
      if (!isFinite(x0) || !isFinite(x1) || x1 <= x0 || y1 <= y0) return null;
      x0 -= pad + glowR; y0 -= pad + glowR; x1 += pad + glowR; y1 += pad + glowR;
      var bw = x1 - x0, bh = y1 - y0;
      var maxPx = 900;
      var px = Math.max(bw, bh) / maxPx;
      if (px < 1) px = 1;
      var w = Math.max(2, Math.ceil(bw / px));
      var h = Math.max(2, Math.ceil(bh / px));
      canvas.width = w;
      canvas.height = h;
      ctx.setTransform(1 / px, 0, 0, 1 / px, -x0 / px, -y0 / px);
      ctx.imageSmoothingEnabled = false;
      function stamp(d) {
        ctx.clearRect(x0 - 1, y0 - 1, bw + 2, bh + 2);
        ctx.fillStyle = "#fff";
        try { ctx.fill(new Path2D(d), "evenodd"); } catch (e) { return null; }
        return ctx.getImageData(0, 0, w, h).data;
      }
      var placePx = stamp(placeD);
      var ctxPx = stamp(contextD);
      if (!placePx || !ctxPx) return null;
      var bin = new Uint8Array(w * h);
      var inCtx = new Uint8Array(w * h);
      var i, n = w * h;
      for (i = 0; i < n; i++) {
        bin[i] = placePx[i * 4 + 3] > 20 ? 1 : 0;
        inCtx[i] = ctxPx[i * 4 + 3] > 20 ? 1 : 0;
      }
      var fill = ctx.createImageData(w, h);
      var fd = fill.data;
      var a, mx, my, col, row, x, y;
      for (i = 0; i < n; i++) {
        if (bin[i]) a = 255;
        else if (inCtx[i]) {
          col = i % w; row = (i - col) / w;
          mx = x0 + (col + 0.5) * px;
          my = y0 + (row + 0.5) * px;
          a = fadeAlphaAtMap(mx, my, params);
        } else a = 0;
        fd[i * 4] = fd[i * 4 + 1] = fd[i * 4 + 2] = 255;
        fd[i * 4 + 3] = a;
      }
      /* Coast/glow strokes sit outside the fill, so the coast mask covers a
         slightly dilated land footprint — but each pixel uses the same fade
         function as the fill. Do not dilate the faded alpha (that left strokes
         visible after the ground had already dissolved). Official land stays 255. */
      var r = Math.max(1, Math.round(glowR / px));
      var cover = new Uint8Array(n);
      var tmp = new Uint8Array(n);
      var dil = new Uint8Array(n);
      for (i = 0; i < n; i++) cover[i] = (bin[i] || inCtx[i]) ? 1 : 0;
      for (y = 0; y < h; y++) {
        for (x = 0; x < w; x++) {
          var hit = 0, xa, xb;
          xa = x - r; if (xa < 0) xa = 0;
          xb = x + r; if (xb >= w) xb = w - 1;
          for (i = xa; i <= xb; i++) if (cover[y * w + i]) { hit = 1; break; }
          tmp[y * w + x] = hit;
        }
      }
      for (x = 0; x < w; x++) {
        for (y = 0; y < h; y++) {
          var hit = 0, ya, yb;
          ya = y - r; if (ya < 0) ya = 0;
          yb = y + r; if (yb >= h) yb = h - 1;
          for (i = ya; i <= yb; i++) if (tmp[i * w + x]) { hit = 1; break; }
          dil[y * w + x] = hit;
        }
      }
      var coast = ctx.createImageData(w, h);
      var cd = coast.data;
      for (i = 0; i < n; i++) {
        if (bin[i]) a = 255;
        else if (dil[i]) {
          col = i % w; row = (i - col) / w;
          mx = x0 + (col + 0.5) * px;
          my = y0 + (row + 0.5) * px;
          a = fadeAlphaAtMap(mx, my, params);
        } else a = 0;
        cd[i * 4] = cd[i * 4 + 1] = cd[i * 4 + 2] = 255;
        cd[i * 4 + 3] = a;
      }
      canvas.width = w; canvas.height = h;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.putImageData(fill, 0, 0);
      var fillUrl;
      try { fillUrl = canvas.toDataURL("image/png"); } catch (e) { return null; }
      ctx.putImageData(coast, 0, 0);
      var coastUrl;
      try { coastUrl = canvas.toDataURL("image/png"); } catch (e) { return null; }
      contextFadeCache = {
        placeD: placeD, contextD: contextD, fadeKey: fadeKey,
        fillUrl: fillUrl, coastUrl: coastUrl,
        x: x0, y: y0, w: bw, h: bh
      };
      return contextFadeCache;
    }
    function fadeMask(defs, id, href, box) {
      var m = svgEl("mask", {
        id: id, maskUnits: "userSpaceOnUse",
        x: box.x, y: box.y, width: box.w, height: box.h
      });
      var img = svgEl("image", {
        x: box.x, y: box.y, width: box.w, height: box.h,
        preserveAspectRatio: "none"
      });
      img.setAttribute("href", href);
      img.setAttributeNS("http://www.w3.org/1999/xlink", "href", href);
      m.appendChild(img);
      defs.appendChild(m);
    }

    var renderMapRaf = 0;
    function scheduleRenderMap() {
      if (renderMapRaf) return;
      renderMapRaf = requestAnimationFrame(function () {
        renderMapRaf = 0;
        renderMap();
      });
    }
    function renderMap() {
      var renderT0 = performance.now();
      if (state.year != null) ensureYear();
      if (renderMapRaf) {
        cancelAnimationFrame(renderMapRaf);
        renderMapRaf = 0;
      }
      resetBake();
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      hoverEl = null;
      var z = zoomK();
      var lf = labelScale(z), mf = markerScale(z);
      var defs = svgEl("defs");
      var placeLandD = "";
      regions.forEach(function (r) {
        var f = geomById[r.id];
        if (f) placeLandD += geomToD(f.geometry, proj);
      });
      var contextLandD = "";
      contextLandFeats.forEach(function (f) {
        if (f && f.geometry) contextLandD += geomToD(f.geometry, proj);
      });
      /* Coast, paper and sea-glow use all land so a land border is not drawn as a shoreline. */
      var landD = contextLandD + placeLandD;
      var clip = svgEl("clipPath", { id: "land-clip" });
      clip.appendChild(svgEl("path", { d: placeLandD, "fill-rule": "evenodd" }));
      defs.appendChild(clip);
      var allClip = svgEl("clipPath", { id: "all-land-clip" });
      allClip.appendChild(svgEl("path", { d: landD, "fill-rule": "evenodd" }));
      defs.appendChild(allClip);
      var filt = svgEl("filter", { id: "relief-contrast", x: "0", y: "0", width: "100%", height: "100%" });
      var ct = svgEl("feComponentTransfer");
      ["feFuncR", "feFuncG", "feFuncB"].forEach(function (fn) {
        ct.appendChild(svgEl(fn, { type: "linear", slope: "1.35", intercept: "-0.18" }));
      });
      filt.appendChild(ct);
      defs.appendChild(filt);
      var glow = svgEl("filter", { id: "sel-glow" });
      glow.appendChild(svgEl("feDropShadow", { dx: "0", dy: "0", stdDeviation: (2.4 * mf).toFixed(2), "flood-color": SEL_STROKE, "flood-opacity": "0.9" }));
      defs.appendChild(glow);
      var bevel = svgEl("filter", { id: "region-bevel", x: "-3%", y: "-3%", width: "106%", height: "106%" });
      bevel.appendChild(svgEl("feFlood", { "flood-color": "#1a1410", "flood-opacity": "0.32", result: "shadowColor" }));
      bevel.appendChild(svgEl("feComposite", { in: "shadowColor", in2: "SourceAlpha", operator: "in", result: "shadow" }));
      bevel.appendChild(svgEl("feMorphology", { in: "SourceAlpha", operator: "erode", radius: "1.15", result: "eroded" }));
      bevel.appendChild(svgEl("feComposite", { in: "shadow", in2: "eroded", operator: "out", result: "innerShadow" }));
      bevel.appendChild(svgEl("feGaussianBlur", { in: "innerShadow", stdDeviation: "0.55", result: "blur" }));
      bevel.appendChild(svgEl("feComposite", { in: "SourceGraphic", in2: "blur", operator: "over" }));
      defs.appendChild(bevel);
      var coastBlur = svgEl("filter", { id: "coast-blur" });
      coastBlur.appendChild(svgEl("feGaussianBlur", { stdDeviation: "2.1" }));
      defs.appendChild(coastBlur);
      var seaGrad = svgEl("radialGradient", {
        id: "sea-grad", gradientUnits: "userSpaceOnUse",
        cx: (size.w / 2).toFixed(1), cy: (size.h / 2).toFixed(1), r: (Math.max(size.w, size.h) * 0.85).toFixed(1)
      });
      seaGrad.appendChild(svgEl("stop", { offset: "0", "stop-color": mixHex(SEA, SK.seaGlow, SK.seaGlowAmt) }));
      seaGrad.appendChild(svgEl("stop", { offset: String(SK.seaMid == null ? 0.6 : SK.seaMid), "stop-color": SEA }));
      seaGrad.appendChild(svgEl("stop", { offset: "1", "stop-color": SEA_DEEP }));
      defs.appendChild(seaGrad);
      function texPattern(id, src, tile) {
        if (!src) return false;
        var pat = svgEl("pattern", { id: id, patternUnits: "userSpaceOnUse", width: tile, height: tile });
        pat.appendChild(svgEl("image", { href: src, width: tile, height: tile, preserveAspectRatio: "none" }));
        defs.appendChild(pat);
        return true;
      }
      var hasSeaTex = texPattern("sea-tex", SEA_TEX, 240);
      var hasPaperTex = texPattern("paper-tex", PAPER_TEX, 150);
      var wv = SK.waves || {};
      if (wv.kind === "hand") {
        /* hand-drawn sea: staggered double crests, heavier strokes */
        var waves = svgEl("pattern", { id: "sea-waves", patternUnits: "userSpaceOnUse", width: 96, height: 64 });
        waves.appendChild(svgEl("path", {
          d: "M6 18 q5 -6 10 0 q5 -6 10 0 M9 23 q4 -3.5 8 0 M54 50 q5 -6 10 0 q5 -6 10 0 M57 55 q4 -3.5 8 0",
          fill: "none", stroke: wv.color, "stroke-width": 1.05, "stroke-linecap": "round", "stroke-linejoin": "round"
        }));
        defs.appendChild(waves);
      } else if (wv.kind !== "none") {
        var waves = svgEl("pattern", { id: "sea-waves", patternUnits: "userSpaceOnUse", width: 54, height: 30 });
        waves.appendChild(svgEl("path", {
          d: "M3 9 q4 -3.2 8 0 t8 0 M30 23 q4 -3.2 8 0 t8 0",
          fill: "none", stroke: wv.color || "#d9ecee", "stroke-width": 0.55, "stroke-linecap": "round"
        }));
        defs.appendChild(waves);
      }
      var hs = 6 / Math.max(z, 0.5);
      var hatch = svgEl("pattern", { id: "nodata-hatch", patternUnits: "userSpaceOnUse", width: hs, height: hs, patternTransform: "rotate(45)" });
      hatch.appendChild(svgEl("rect", { width: hs, height: hs, fill: LAND }));
      hatch.appendChild(svgEl("rect", { width: hs * 0.22, height: hs, fill: "#8a7458", "fill-opacity": 0.55 }));
      defs.appendChild(hatch);
      var dots = svgEl("pattern", { id: "nodata-dots", patternUnits: "userSpaceOnUse", width: hs, height: hs });
      dots.appendChild(svgEl("rect", { width: hs, height: hs, fill: LAND }));
      dots.appendChild(svgEl("circle", { cx: hs / 2, cy: hs / 2, r: hs * 0.16, fill: "#6b5a44", "fill-opacity": 0.6 }));
      defs.appendChild(dots);
      svg.appendChild(defs);

      var seaBox = { x: -8000, y: -8000, width: 16000, height: 16000, "pointer-events": "none" };
      var seaRect = svgEl("rect", seaBox);
      seaRect.setAttribute("fill", "url(#sea-grad)");
      seaRect.setAttribute("id", "sea");
      svg.appendChild(seaRect);
      if (hasSeaTex) {
        var seaTex = svgEl("rect", seaBox);
        seaTex.setAttribute("fill", "url(#sea-tex)");
        seaTex.setAttribute("opacity", String(SK.seaTexOp));
        svg.appendChild(seaTex);
      }
      if (wv.kind !== "none") {
        var seaWaves = svgEl("rect", seaBox);
        seaWaves.setAttribute("fill", "url(#sea-waves)");
        seaWaves.setAttribute("opacity", ((wv.op == null ? 0.13 : wv.op) * Math.min(1, 1.6 / z)).toFixed(3));
        svg.appendChild(seaWaves);
      }

      if (cfg.graticule !== false && typedLayerOn("graticule")) {
        var grid = svgEl("g", { id: "graticule", "pointer-events": "none" });
        var spanLon = proj.lonMax - proj.lonMin, spanLat = proj.latMax - proj.latMin;
        var step = (cfg.graticule && cfg.graticule.step) || [0.25, 0.5, 1, 2, 5, 10, 15, 30].filter(function (s) {
          return s >= Math.max(spanLon, spanLat) / 8;
        })[0] || 30;
        var lon0 = Math.floor((proj.lonMin - spanLon * 1.5) / step) * step, lon1 = proj.lonMax + spanLon * 1.5;
        var lat0 = Math.max(-89, Math.floor((proj.latMin - spanLat * 1.5) / step) * step), lat1 = Math.min(89, proj.latMax + spanLat * 1.5);
        var gi, ga, gb;
        function gridLine(a, b) {
          grid.appendChild(svgEl("line", {
            x1: a[0].toFixed(1), y1: a[1].toFixed(1), x2: b[0].toFixed(1), y2: b[1].toFixed(1),
            stroke: SK.grid.color, "stroke-width": SK.grid.w, "vector-effect": "non-scaling-stroke", opacity: SK.grid.op
          }));
        }
        for (gi = lon0; gi <= lon1; gi += step) gridLine(project(gi, lat0, proj), project(gi, lat1, proj));
        for (gi = lat0; gi <= lat1; gi += step) gridLine(project(lon0, gi, proj), project(lon1, gi, proj));
        svg.appendChild(grid);
      }

      var fade = contextLandD ? buildContextFade(placeLandD, contextLandD) : null;
      if (fade) {
        fadeMask(defs, "context-fade-mask", fade.fillUrl, fade);
        fadeMask(defs, "context-coast-mask", fade.coastUrl, fade);
      }

      if (contextLandD) {
        var ctxG = svgEl("g", { id: "context-land", "pointer-events": "none" });
        if (fade) ctxG.setAttribute("mask", "url(#context-fade-mask)");
        ctxG.appendChild(svgEl("path", {
          d: contextLandD, fill: contextLandFill(), stroke: "none", "fill-rule": "evenodd"
        }));
        svg.appendChild(ctxG);
      }

      var coast = svgEl("g", { id: "coast-fx", "pointer-events": "none" });
      if (fade) coast.setAttribute("mask", "url(#context-coast-mask)");
      (SK.glow || []).forEach(function (s) {
        coast.appendChild(svgEl("path", {
          d: landD, fill: "none", stroke: SEA_SHALLOW, "stroke-width": s[0],
          "stroke-linejoin": "round", opacity: s[1], filter: "url(#coast-blur)"
        }));
      });
      var ringT = 0.75 * mf / ICON_BOOST;
      [[4.5, 0.34], [9.5, 0.2], [16, 0.1]].forEach(function (rg, i) {
        var m = svgEl("mask", { id: "coast-ring-" + i, maskUnits: "userSpaceOnUse", x: -400, y: -400, width: size.w + 800, height: size.h + 800 });
        m.appendChild(svgEl("path", { d: landD, fill: "none", stroke: "#fff", "stroke-width": 2 * rg[0] + ringT, "stroke-linejoin": "round" }));
        m.appendChild(svgEl("path", { d: landD, fill: "#000", stroke: "#000", "stroke-width": 2 * rg[0] - ringT, "stroke-linejoin": "round" }));
        defs.appendChild(m);
        coast.appendChild(svgEl("rect", {
          x: -400, y: -400, width: size.w + 800, height: size.h + 800,
          fill: SK.rings.color, opacity: SK.rings.ops[i] == null ? rg[1] : SK.rings.ops[i], mask: "url(#coast-ring-" + i + ")"
        }));
      });
      if (SK.coastHi && SK.coastHi.op) coast.appendChild(svgEl("path", {
        d: landD, fill: "none", stroke: SK.coastHi.color, "stroke-width": SK.coastHi.w, opacity: SK.coastHi.op,
        "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
      }));
      svg.appendChild(coast);
      if ((SK.deco || []).indexOf("ships") >= 0) drawShips();

      if (cfg.relief && cfg.relief.src && SK.relief !== false) {
        var rlf = cfg.relief;
        var p0 = project(rlf.lonMin, rlf.latMax, proj);
        var p1 = project(rlf.lonMax, rlf.latMin, proj);
        var img = svgEl("image", {
          x: p0[0].toFixed(2), y: p0[1].toFixed(2),
          width: (p1[0] - p0[0]).toFixed(2), height: (p1[1] - p0[1]).toFixed(2),
          preserveAspectRatio: "none",
          opacity: rlf.opacity != null ? rlf.opacity : 0.45,
          "clip-path": "url(#land-clip)",
          filter: "url(#relief-contrast)",
          style: "mix-blend-mode:multiply"
        });
        var href = joinPath(base, rlf.src);
        img.setAttribute("href", href);
        img.setAttributeNS("http://www.w3.org/1999/xlink", "href", href);
        svg.appendChild(img);
      }

      var land = svgEl("g", { id: "regions" });
      regions.forEach(function (r) {
        var f = geomById[r.id];
        if (!f) return;
        var sel = state.sel === r.id;
        var cell = currentCell(r);
        var dim = state.legendPin != null && (!cell || String(cell.cls) !== String(state.legendPin));
        var path = svgEl("path", {
          class: "region" + (sel ? " is-selected" : "") + (dim ? " is-dim" : ""),
          d: geomToD(f.geometry, proj),
          fill: fillOf(r),
          "data-cls": cell ? String(cell.cls) : "",
          "fill-opacity": cfg.relief && SK.relief !== false ? 0.8 : 1,
          stroke: SK.regionStroke.color, "stroke-opacity": SK.regionStroke.op,
          "stroke-width": SK.regionStroke.w, "stroke-linejoin": "round",
          "vector-effect": "non-scaling-stroke",
          filter: SK.bevel ? "url(#region-bevel)" : null,
          "data-id": r.id
        });
        bindFeature(path, "region", r.id);
        land.appendChild(path);
      });
      svg.appendChild(land);
      if (SK.bloom) {
        /* light bloom: a blurred copy of the fills, screened over the map so bright classes glow */
        var bloom = svgEl("filter", { id: "skin-bloom", x: "-10%", y: "-10%", width: "120%", height: "120%" });
        bloom.appendChild(svgEl("feGaussianBlur", { stdDeviation: String(SK.bloom.blur || 5) }));
        defs.appendChild(bloom);
        var glowUse = svgEl("use", { href: "#regions", filter: "url(#skin-bloom)", opacity: SK.bloom.op || 0.5, style: "mix-blend-mode:screen", "pointer-events": "none" });
        glowUse.setAttribute("href", "#regions");
        svg.appendChild(glowUse);
      }

      if (hasPaperTex) {
        var paper = svgEl("rect", Object.assign({}, seaBox, {
          id: "paper-tex-layer",
          fill: "url(#paper-tex)",
          opacity: SK.paperOp, style: "mix-blend-mode:multiply", "pointer-events": "none"
        }));
        if (fade) paper.setAttribute("mask", "url(#context-fade-mask)");
        else paper.setAttribute("clip-path", "url(#land-clip)");
        svg.appendChild(paper);
      }
      lineLayers.forEach(function (ly) {
        if (!state[ly.id] || (ly.minZoom && z < ly.minZoom)) return;
        var st = ly.style || {};
        var g = svgEl("g", { id: "ll-" + ly.id, "pointer-events": "none", opacity: st.opacity != null ? st.opacity : 0.85 });
        if (ly.clipToLand) g.setAttribute("clip-path", "url(#land-clip)");
        var items = lineItems(ly);
        /* Optional elevation-band fill: closed rings, low→high, opacity scaled by value. */
        if (st.fill) {
          var closed = items.filter(function (it) {
            var c = it.coords; return c.length > 3 && c[0][0] === c[c.length - 1][0] && c[0][1] === c[c.length - 1][1];
          }).slice().sort(function (a, b) { return (a.value || 0) - (b.value || 0); });
          var vals = closed.map(function (it) { return it.value || 0; });
          var vmin = vals.length ? Math.min.apply(null, vals) : 0;
          var vmax = vals.length ? Math.max.apply(null, vals) : 0;
          var op0 = st.fillOpacityMin != null ? st.fillOpacityMin : 0.06;
          var op1 = st.fillOpacityMax != null ? st.fillOpacityMax : 0.32;
          var fg = svgEl("g", { id: "ll-" + ly.id + "-fill", "pointer-events": "none" });
          if (st.fillBlend) fg.style.mixBlendMode = st.fillBlend;
          function lerpHex(a, b, t) {
            function hex(c) {
              c = String(c || "").replace("#", "");
              if (c.length === 3) c = c.charAt(0) + c.charAt(0) + c.charAt(1) + c.charAt(1) + c.charAt(2) + c.charAt(2);
              if (c.length !== 6) return [90, 58, 24];
              return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
            }
            var A = hex(a), B = hex(b);
            return "rgb(" + Math.round(A[0] + (B[0] - A[0]) * t) + "," + Math.round(A[1] + (B[1] - A[1]) * t) + "," + Math.round(A[2] + (B[2] - A[2]) * t) + ")";
          }
          closed.forEach(function (it) {
            var t = vmax === vmin ? 1 : ((it.value || 0) - vmin) / (vmax - vmin);
            var op = op0 + t * (op1 - op0);
            var col = it.fill || (st.fillFrom && st.fillTo ? lerpHex(st.fillFrom, st.fillTo, t) : (st.fillColor || st.color || "#6b4a28"));
            var d = lineToD(it.coords, proj) + "Z";
            fg.appendChild(svgEl("path", {
              d: d, fill: col,
              "fill-opacity": op.toFixed(3), stroke: "none"
            }));
          });
          g.appendChild(fg);
        }
        items.forEach(function (it) {
          var major = isMajorLine(ly, it);
          var w = major ? (st.majorWidth || (st.width || 1) * 1.9) : (st.width || 1);
          var d = lineToD(it.coords, proj);
          if (st.halo) g.appendChild(svgEl("path", {
            d: d, fill: "none", stroke: st.halo, "stroke-width": w + 1.6, "stroke-opacity": 0.6,
            "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
          }));
          var p = svgEl("path", {
            d: d, fill: "none", stroke: it.color || st.color || "#6b4a2a",
            "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
          });
          if (st.dash && !major) p.setAttribute("stroke-dasharray", st.dash);
          g.appendChild(p);
        });
        svg.appendChild(g);
      });
      var coastLine = svgEl("path", {
        id: "coast-line",
        d: landD, fill: "none", stroke: SK.coastLine.color, "stroke-width": SK.coastLine.w, "stroke-opacity": SK.coastLine.op,
        "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke", "pointer-events": "none"
      });
      if (fade) {
        var coastWrap = svgEl("g", { id: "coast-line-wrap", mask: "url(#context-coast-mask)" });
        coastWrap.appendChild(coastLine);
        svg.appendChild(coastWrap);
      } else {
        svg.appendChild(coastLine);
      }
      if (state.sel && regionById[state.sel] && geomById[state.sel]) {
        var selD = geomToD(geomById[state.sel].geometry, proj);
        var selG = svgEl("g", { id: "region-selected", "pointer-events": "none" });
        selG.appendChild(svgEl("path", {
          d: selD, fill: "#FFE9A8", "fill-opacity": 0.12, stroke: "#2a1a08",
          "stroke-width": 4.6, "stroke-opacity": 0.55, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
        }));
        selG.appendChild(svgEl("path", {
          class: "sel-outline", d: selD, fill: "none", stroke: SEL_STROKE,
          "stroke-width": 2.8, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke",
          filter: "url(#sel-glow)"
        }));
        svg.appendChild(selG);
      }
      var cmpPair = compareIds();
      if (cmpPair && geomById[cmpPair[1]]) {
        var cmpD = geomToD(geomById[cmpPair[1]].geometry, proj);
        var cmpG = svgEl("g", { id: "region-compare", "pointer-events": "none" });
        cmpG.appendChild(svgEl("path", {
          d: cmpD, fill: CMP_B, "fill-opacity": 0.12, stroke: "#08161a",
          "stroke-width": 4.6, "stroke-opacity": 0.55, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke"
        }));
        cmpG.appendChild(svgEl("path", {
          class: "cmp-outline", d: cmpD, fill: "none", stroke: CMP_B,
          "stroke-width": 2.8, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke", "stroke-dasharray": "7 4"
        }));
        svg.appendChild(cmpG);
      }
      mapRoot.classList.toggle("is-picking", !!(state.cmpPick && regionById[state.sel]));
      regionHoverG = svgEl("g", { id: "region-hover", "pointer-events": "none" });
      svg.appendChild(regionHoverG);

      function appendLineLayer(items, kind, visibleFn, styleFn) {
        var g = svgEl("g", { id: kind === "railway" ? "railways" : (kind === "metro" ? "metro-lines" : "roads-" + kind), class: "line-layer" });
        var z = zoomK();
        items.forEach(function (ln) {
          if (visibleFn && !visibleFn(ln, z)) return;
          var d = lineToD(ln.coords, proj);
          if (!d) return;
          var st = styleFn(ln, z);
          var wrap = svgEl("g", { class: "line-feat", "data-id": ln.id });
          var halo = svgEl("path", {
            d: d, fill: "none", stroke: st.halo || "#F3EAD8",
            "stroke-width": st.haloW, "stroke-linejoin": "round", "stroke-linecap": "round",
            "pointer-events": "none", opacity: st.haloOp != null ? st.haloOp : 0.85
          });
          var vis = svgEl("path", {
            d: d, fill: "none", stroke: st.color,
            "stroke-width": st.width, "stroke-linejoin": "round", "stroke-linecap": "round",
            "pointer-events": "none"
          });
          if (st.dash) vis.setAttribute("stroke-dasharray", st.dash);
          var ties = st.ties && state.sel !== ln.id ? svgEl("path", {
            d: d, fill: "none", stroke: st.ties.color, "stroke-width": st.ties.width,
            "stroke-dasharray": st.ties.dash, "pointer-events": "none"
          }) : null;
          var hit = svgEl("path", {
            class: "hit", d: d, fill: "none", stroke: "transparent",
            "stroke-width": st.hit, "stroke-linejoin": "round", "stroke-linecap": "round",
            "pointer-events": "stroke"
          });
          if (state.sel === ln.id) {
            vis.setAttribute("stroke", SEL_STROKE);
            vis.setAttribute("filter", "url(#sel-glow)");
          }
          wrap.appendChild(halo);
          wrap.appendChild(vis);
          if (ties) wrap.appendChild(ties);
          wrap.appendChild(hit);
          bindFeature(wrap, kind === "expressway" || kind === "national" ? "road" : "railway", ln.id);
          g.appendChild(wrap);
        });
        var lineOp = modeById[state.mode] && modeById[state.mode].lineOpacity;
        if (lineOp != null) g.setAttribute("opacity", String(lineOp));
        svg.appendChild(g);
      }
      var zNow = zoomK();
      if (state.roads) {
        appendLineLayer(roads, "national", function (ln, z) { return ln.kind === "national" && z >= 1.45; }, function (ln, z) {
          var w = 0.75 / z;
          return { color: "#7A6A50", width: w, haloW: w + 1.1 / z, hit: Math.max(6, 8 / z), halo: "#F3EAD8", haloOp: 0.4 };
        });
        appendLineLayer(roads, "expressway", function (ln) { return ln.kind === "expressway"; }, function (ln, z) {
          var w = 2.25 / z;
          return { color: "#C44A2A", width: w, haloW: w + 1.6 / z, hit: Math.max(7, 9 / z), halo: "#F3E6C8", haloOp: 0.6 };
        });
      }
      if (state.railways) {
        appendLineLayer(railways, "railway", function (ln, z) {
          if (ln.kind === "branch") return z >= 1.8;
          return true;
        }, function (ln, z) {
          if (ln.kind === "hsr") {
            var w = 2.7 / z;
            return {
              color: "#1A1210", width: w, haloW: w + 1.8 / z, hit: Math.max(7, 9 / z), haloOp: 0.75,
              ties: { color: "#F3EAD8", width: w * 0.42, dash: (5 / z) + " " + (5 / z) }
            };
          }
          if (ln.kind === "branch") {
            var w = 0.9 / z;
            return { color: "#5A554C", width: w, haloW: w + 1.1 / z, hit: Math.max(6, 8 / z), dash: (4 / z) + " " + (3 / z), haloOp: 0.45 };
          }
          var w = 1.35 / z;
          return { color: "#3F3A34", width: w, haloW: w + 1.3 / z, hit: Math.max(6, 8 / z), haloOp: 0.55 };
        });
      }
      if (state.metro) {
        appendLineLayer(metro, "metro", function () { return true; }, function (ln, z) {
          if (ln.kind === "light_rail") {
            var w = 0.8 / z;
            return { color: "#7A5A28", width: w, haloW: w + 1.15 / z, hit: Math.max(6, 8 / z), dash: (2.8 / z) + " " + (2.2 / z), haloOp: 0.5 };
          }
          var w = 1.15 / z;
          return { color: "#3A4A5C", width: w, haloW: w + 1.25 / z, hit: Math.max(6, 8 / z), haloOp: 0.55 };
        });
      }

      var issueOv = activeIssue() && activeIssue().overlay;
      if (issueOv && issueOv.lines) {
        var ig = svgEl("g", { id: "issue-lines", "pointer-events": "none" });
        issueOv.lines.forEach(function (ln) {
          var st = ISSUE_LINE[ln.kind] || ISSUE_LINE.divide;
          var d = (ln.coords || []).map(function (c, i) {
            var p = project(c[0], c[1], proj);
            return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1);
          }).join(" ");
          var common = { d: d, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
          ig.appendChild(svgEl("path", Object.assign({ stroke: st.halo, "stroke-width": (st.w + 2.4) / z, "stroke-opacity": 0.7 }, common)));
          var main = svgEl("path", Object.assign({ stroke: st.color, "stroke-width": st.w / z }, common));
          if (st.dash) main.setAttribute("stroke-dasharray", st.dash.split(" ").map(function (n) { return (n / z).toFixed(2); }).join(" "));
          ig.appendChild(main);
        });
        svg.appendChild(ig);
      }

      if (state[MARKER_LAYER]) {
        var marks = svgEl("g", { id: "material-marks" });
        function placeResourceMark(m, r, x, y, size) {
          var gid = "res:" + r.id + ":" + m.id;
          var g = svgEl("g", { class: "res-mark", "data-id": gid });
          var hit = svgEl("circle", { class: "hit", cx: x.toFixed(1), cy: y.toFixed(1), r: Math.max(size * 0.85, 16 * mf).toFixed(1), fill: "transparent", stroke: state.sel === gid ? SEL_STROKE : "none", "stroke-width": state.sel === gid ? 2 * mf : 0 });
          g.appendChild(hit);
          markScreenIcon(drawIcon(g, m.marker.icon, x, y, size), x, y, 1 / mf);
          bindFeature(g, "resource", gid);
          marks.appendChild(g);
        }
        var cvm = metricById[state.colorView];
        var shown = cvm && cvm.marker ? [cvm] : markerMetrics;
        regions.forEach(function (r) {
          var ms = shown.filter(function (m) {
            var c = m._cells[r.id];
            return c && c.status == null && c.v > 0 && c.v >= (m.marker.min || 0);
          });
          if (!ms.length) return;
          var xy = project(r.lon, r.lat, proj);
          var gap = 23 * mf, startX = xy[0] - ((ms.length - 1) * gap) / 2;
          ms.forEach(function (m, i) {
            placeResourceMark(m, r, startX + i * gap, xy[1] + 16 * mf, 22 * mf);
          });
        });
        svg.appendChild(marks);
      }

      var placed = [];
      var labels = svgEl("g", { id: "labels" });

      function tryLabel(text, x, y, anchor, fontSize, fill, allowNudge, cls, opacity) {
        var spacing = cls === "lbl-region" ? fontSize * 0.14 : 0;
        var box = labelBox(text, x, y, anchor, fontSize, spacing);
        var hits = placed.some(function (p) { return boxesOverlap(p, box, 4 * lf); });
        if (hits && allowNudge) {
          var tried = [[0, -14], [0, 14], [12, 0], [-12, 0], [16, -10], [-16, 10], [-24, 0], [24, -8], [0, -22], [0, 22], [-30, -12], [28, 12], [-18, 16], [18, 16]];
          var ok = false, t, nb, dx, dy;
          for (t = 0; t < tried.length; t++) {
            dx = tried[t][0] * lf; dy = tried[t][1] * lf;
            nb = labelBox(text, x + dx, y + dy, anchor, fontSize, spacing);
            if (!placed.some(function (p) { return boxesOverlap(p, nb, 4 * lf); })) {
              box = nb; x += dx; y += dy; ok = true; break;
            }
          }
          if (!ok) return false;
        } else if (hits) {
          return false;
        }
        placed.push(box);
        var node = svgEl("text", {
          class: cls || "lbl-poi",
          x: x.toFixed(1), y: y.toFixed(1),
          "text-anchor": anchor || "middle",
          fill: fill || LABEL_FILL,
          "font-size": fontSize.toFixed(2),
          "stroke-width": (fontSize * (cls === "lbl-region" ? 0.3 : 0.26)).toFixed(2),
          text: text
        });
        if (spacing) node.setAttribute("letter-spacing", spacing.toFixed(2));
        if (opacity != null && opacity < 1) {
          var op = opacity;
          if ((cls || "").indexOf("lbl-context") >= 0) op *= 0.92;
          node.setAttribute("opacity", op.toFixed(3));
        }
        labels.appendChild(node);
        return true;
      }

      var candidates = [];
      var regionLabelsOn = typedLayerOn("labels");
      regions.forEach(function (r) {
        if (!regionLabelsOn || !showRegionLabel(r, z)) return;
        var xy = project(r.lon, r.lat, proj);
        candidates.push({
          sortKey: 0,
          rank: -(r.grdp || 0),
          text: r.name,
          x: xy[0] + (r.labelDx || 0),
          y: xy[1] + (r.labelDy || 0),
          anchor: r.labelAnchor || "middle",
          fontSize: 12.5 * lf,
          cls: "lbl-region",
          nudge: false
        });
      });
      (contextLand.labels || []).forEach(function (lb) {
        if (!lb || !lb.text || !isFinite(lb.lon) || !isFinite(lb.lat)) return;
        var cxy = project(lb.lon, lb.lat, proj);
        var lx = cxy[0] + (lb.dx || 0);
        var ly = cxy[1] + (lb.dy || 0);
        var fadeA = fadeAlphaAtMap(lx, ly);
        if (fadeA < 24) return;
        candidates.push({
          sortKey: 2,
          rank: 0,
          text: lb.text,
          x: lx,
          y: ly,
          anchor: lb.anchor || "middle",
          fontSize: (lb.fontSize || 11) * lf,
          cls: "lbl-minor lbl-context",
          nudge: true,
          opacity: fadeA / 255
        });
      });
      (cfg.extraLabels || []).forEach(function (lb) {
        if (z < 1.05) return;
        var xy = project(lb.lon, lb.lat, proj);
        candidates.push({
          sortKey: 1,
          rank: 0,
          text: lb.text,
          x: xy[0] + (lb.dx || 0) * lf,
          y: xy[1] + (lb.dy || 0) * lf,
          anchor: lb.anchor || "middle",
          fontSize: (lb.fontSize || 9) * lf,
          cls: "lbl-minor",
          nudge: false
        });
      });
      if (state.ports) {
        points.forEach(function (pt) {
          if (!showPortLabel(pt, z)) return;
          var xy = project(pt.lon, pt.lat, proj);
          var major = (pt.rt || 0) >= 100000;
          candidates.push({
            sortKey: major ? 10 : 30,
            rank: -(pt.rt || 0),
            text: pt.name,
            x: xy[0] + (pt.labelDx || 8) * mf,
            y: xy[1] + (pt.labelDy || 0) * mf,
            anchor: pt.labelAnchor || "start",
            fontSize: (major ? 10 : 9) * lf,
            cls: "lbl-poi lbl-port",
            nudge: z >= 1.8
          });
        });
      }
      if (state.airports) {
        airports.forEach(function (ap) {
          if (!showAirportLabel(ap, z)) return;
          var xy = project(ap.lon, ap.lat, proj);
          var isIntl = ap.category === "international";
          var pax = ap.passengers != null ? ap.passengers : 0;
          candidates.push({
            sortKey: 20,
            rank: isIntl ? -(pax || 1) : 1,
            text: ap.name,
            x: xy[0] + (ap.labelDx || 10) * mf,
            y: xy[1] + (ap.labelDy || 0) * mf,
            anchor: ap.labelAnchor || "start",
            fontSize: (isIntl ? 10 : 9) * lf,
            cls: "lbl-poi lbl-airport",
            nudge: z >= 1.8
          });
        });
      }
      drawPointLayers(z, mf, lf, candidates);
      if (FLY) drawPeek();
      candidates.sort(function (a, b) {
        if (a.sortKey !== b.sortKey) return a.sortKey - b.sortKey;
        return (a.rank || 0) - (b.rank || 0);
      });
      candidates.forEach(function (c) {
        tryLabel(c.text, c.x, c.y, c.anchor, c.fontSize, LABEL_FILL, c.nudge, c.cls, c.opacity);
      });

      if (state[BADGE_LAYER] && metricsDef.badgeRank) {
        var badges = svgEl("g", { id: "industry-badges", "pointer-events": "none" });
        var badgeCands = [];
        regions.forEach(function (r) {
          if (!showRegionLabel(r, z)) return;
          var lead = rankedMetrics(r, metricsDef.badgeRank, 1)[0];
          if (!lead) return;
          var xy = project(r.lon, r.lat, proj);
          badgeCands.push({ lead: lead, x: xy[0] + (r.labelDx || 0), y: xy[1] + (r.labelDy || 0), v: lead.v });
        });
        badgeCands.sort(function (a, b) { return b.v - a.v; });
        badgeCands.forEach(function (b) {
          var txt = b.lead.metric.short || b.lead.label;
          var fs = 7.4 * lf, bh = 11.5 * lf, bar = 3 * lf;
          var w = String(txt).length * fs * 1.08 + 8 * lf + bar;
          var tried = [[0, 16], [0, 20], [16, 14], [-16, 14], [20, 6], [-20, 6], [0, -18], [18, -12], [-18, -12], [28, 10], [-28, 10]];
          var placedAt = null, ti, box, x, y;
          for (ti = 0; ti < tried.length; ti++) {
            x = b.x + tried[ti][0] * lf;
            y = b.y + tried[ti][1] * lf;
            box = { x: x - w / 2, y: y - bh * 0.72, w: w, h: bh };
            if (!placed.some(function (p) { return boxesOverlap(p, box, 1 * lf); })) { placedAt = { x: x, y: y, box: box }; break; }
          }
          if (!placedAt) return;
          placed.push(placedAt.box);
          var g = svgEl("g", { class: "ind-badge" });
          var bx = placedAt.x - w / 2, by = placedAt.y - bh * 0.72;
          g.appendChild(svgEl("rect", {
            x: bx.toFixed(2), y: by.toFixed(2),
            width: w.toFixed(2), height: bh.toFixed(2), rx: (1.4 * lf).toFixed(2),
            fill: "#17100a", "fill-opacity": "0.84",
            stroke: "#d9b878", "stroke-opacity": "0.55", "stroke-width": (0.5 * lf).toFixed(2)
          }));
          g.appendChild(svgEl("rect", {
            x: bx.toFixed(2), y: by.toFixed(2), width: bar.toFixed(2), height: bh.toFixed(2),
            rx: (1.4 * lf).toFixed(2), fill: b.lead.color || "#e6c17a"
          }));
          var tx = svgEl("text", {
            x: (placedAt.x + bar / 2).toFixed(2), y: (by + bh * 0.74).toFixed(2),
            "text-anchor": "middle",
            fill: "#f3e7cc",
            "font-size": fs.toFixed(2),
            "stroke-width": "0",
            text: txt
          });
          g.appendChild(tx);
          badges.appendChild(g);
        });
        svg.appendChild(badges);
      }

      if (state.ports) {
        var pg = svgEl("g", { id: "ports" });
        points.slice().sort(function (a, b) { return (a.rt || 0) - (b.rt || 0); }).forEach(function (pt) {
          var xy = project(pt.lon, pt.lat, proj);
          var rad = 3.4 + Math.sqrt(pt.rt || 0) / 85;
          var sel = state.sel === pt.id;
          var tier = portTier(pt);
          var g = svgEl("g", { class: "port" + (sel ? " is-selected" : ""), "data-id": pt.id });
          var portSpec = icons().port || {};
          if (portSpec.imageSrc) {
            var iconSize = (tier ? 21 * (tier.scale || 1) : Math.min(Math.max(rad * 1.3, 19), 28)) * mf;
            var hit = svgEl("circle", {
              class: "hit",
              cx: xy[0].toFixed(1), cy: xy[1].toFixed(1), r: (iconSize * 0.55).toFixed(2),
              fill: "transparent",
              stroke: sel ? SEL_STROKE : "none",
              "stroke-width": sel ? 2.4 * mf : 0
            });
            if (sel) hit.setAttribute("filter", "url(#sel-glow)");
            g.appendChild(hit);
            markScreenIcon(drawIcon(g, "port", xy[0], xy[1], iconSize, null, tier && TONES[tier.tone]), xy[0], xy[1], 1 / mf);
          } else {
            var c = svgEl("circle", {
              cx: xy[0].toFixed(1), cy: xy[1].toFixed(1), r: (rad * mf).toFixed(2),
              fill: PORT_FILL, "fill-opacity": 0.96,
              stroke: sel ? SEL_STROKE : "#f3f8fc",
              "stroke-width": (sel ? 2.4 : 1.15) * mf
            });
            if (sel) c.setAttribute("filter", "url(#sel-glow)");
            g.appendChild(c);
            if (rad >= 6) markScreenIcon(drawIcon(g, "port", xy[0], xy[1], Math.min(Math.max(rad * 1.15, 18), 24) * mf), xy[0], xy[1], 1 / mf);
          }
          bindFeature(g, "port", pt.id);
          pg.appendChild(g);
        });
        svg.appendChild(pg);
      }

      if (state.airports) {
        var ag = svgEl("g", { id: "airports" });
        var intlFirst = airports.slice().sort(function (a, b) {
          if (a.category !== b.category) return a.category === "international" ? -1 : 1;
          return (a.labelRank != null ? a.labelRank : 9) - (b.labelRank != null ? b.labelRank : 9);
        });
        intlFirst.forEach(function (ap) {
          var xy = project(ap.lon, ap.lat, proj);
          var sel = state.sel === ap.id;
          var isIntl = ap.category === "international";
          var iconId = isIntl ? "airportIntl" : "airportDom";
          var iconSize = (isIntl ? 19 : 13) * mf;
          var g = svgEl("g", { class: "airport" + (sel ? " is-selected" : ""), "data-id": ap.id });
          var hit = svgEl("circle", {
            class: "hit",
            cx: xy[0].toFixed(1), cy: xy[1].toFixed(1), r: (iconSize * 0.55).toFixed(2),
            fill: "transparent",
            stroke: sel ? SEL_STROKE : "none",
            "stroke-width": sel ? 2.4 * mf : 0
          });
          if (sel) hit.setAttribute("filter", "url(#sel-glow)");
          g.appendChild(hit);
          markScreenIcon(drawIcon(g, iconId, xy[0], xy[1], iconSize, null, airportTone(ap)), xy[0], xy[1], 1 / mf);
          bindFeature(g, "airport", ap.id);
          ag.appendChild(g);
        });
        svg.appendChild(ag);
      }
      lineLayers.forEach(function (ly) {
        var st = ly.style || {};
        if (!state[ly.id] || !st.labelField || (ly.minZoom && z < ly.minZoom) || z < (st.labelMinZoom || 0)) return;
        lineItems(ly).forEach(function (it) {
          if (it[st.labelField] == null || (st.majorEvery && !isMajorLine(ly, it))) return;
          var mid = it.coords[Math.floor(it.coords.length / 2)];
          var lp = project(mid[0], mid[1], proj);
          tryLabel(String(it[st.labelField]) + (st.labelSuffix || ""), lp[0], lp[1], "middle", 8 * lf, st.labelColor || "#f3e6c8", false, "lbl-minor");
        });
      });
      if (issueOv) {
        (issueOv.lines || []).forEach(function (ln) {
          if (!ln.label || !ln.labelAt) return;
          var lp = project(ln.labelAt[0], ln.labelAt[1], proj);
          tryLabel(ln.label, lp[0], lp[1], "middle", 10 * lf, "#f6e9c8", true, "lbl-minor");
        });
        var ipg = svgEl("g", { id: "issue-points" });
        (issueOv.points || []).forEach(function (p, i) {
          var xy = project(p.lon, p.lat, proj);
          var gid = "ip:" + i;
          var g = markScreenIcon(drawIssuePoint(ipg, p.kind, xy[0], xy[1], 1.15 * mf), xy[0], xy[1], 1.15);
          g.setAttribute("class", "issue-pt");
          g.insertBefore(svgEl("circle", { r: 12, fill: "transparent" }), g.firstChild);
          g.addEventListener("pointerenter", function (ev) { if (!drag.on) setHover("issuept", gid, ev); });
          g.addEventListener("pointermove", function (ev) { if (state.hover === gid) placeTip(ev); });
          g.addEventListener("pointerleave", function () { if (state.hover === gid) { state.hover = null; hideTip(); } });
          if (p.label) tryLabel(p.label, xy[0] + 11 * mf, xy[1] + 3.5 * lf, "start", 9 * lf, "#f6e9c8", true, "lbl-minor");
        });
        svg.appendChild(ipg);
      }
      svg.appendChild(labels);
      if ((SK.deco || []).indexOf("neatline") >= 0) drawNeatline();
      applyView();
      renderedZoom = zoomK();
      lastRenderMs = performance.now() - renderT0;
      scheduleBake();
    }

    /* ---------- Line-layer baking ----------
       Thousands of line paths make every pan/zoom frame repaint slowly. Shortly after
       each full render, every heavy line group is rasterised into one image covering
       the view plus a margin. During a drag or wheel gesture the vector groups are
       hidden and the images shown in their place (same z-order, opacity and clip);
       when the gesture ends the vector groups come back, or the map is rebuilt if
       the zoom changed. */
    var BAKE_DELAY_MS = 200, BAKE_MARGIN = 0.5, BAKE_MAX_PX = 12e6, BAKE_MAX_SIDE = 8192;
    var BAKE_MIN_PATHS = 400, BAKE_MIN_CHARS = 100000, WHEEL_SETTLE_MS = 160;
    var bake = { gen: 0, timer: 0, items: [], swapped: false };
    var renderedZoom = null, lastRenderMs = 0;
    var ix = { wheel: false, drag: false, wheelTimer: 0 };

    function resetBake() {
      clearTimeout(bake.timer);
      bake.timer = 0;
      bake.gen++;
      bake.items.forEach(function (it) { URL.revokeObjectURL(it.url); });
      bake.items = [];
      bake.swapped = false;
    }
    function scheduleBake() {
      clearTimeout(bake.timer);
      bake.timer = setTimeout(runBake, BAKE_DELAY_MS);
    }
    function bakeableGroups() {
      return Array.prototype.filter.call(svg.children, function (n) {
        if (n.localName !== "g" || !(n.id.indexOf("ll-") === 0 || n.id === "issue-lines" || n.classList.contains("line-layer"))) return false;
        /* A blended child only matches the vector look when the group is isolated (opacity < 1). */
        var op = parseFloat(n.getAttribute("opacity"));
        return !(n.querySelector("[style*='blend']") && !(op < 1));
      });
    }
    function runBake() {
      bake.timer = 0;
      if (typeof Path2D !== "function" || typeof HTMLCanvasElement.prototype.toBlob !== "function") return;
      var groups = bakeableGroups();
      var nPaths = 0, nChars = 0;
      groups.forEach(function (g) {
        Array.prototype.forEach.call(g.getElementsByTagName("path"), function (p) {
          nPaths++;
          nChars += (p.getAttribute("d") || "").length;
        });
      });
      if (!groups.length || (nPaths < BAKE_MIN_PATHS && nChars < BAKE_MIN_CHARS)) return;
      var box = svg.getBoundingClientRect();
      var sp = Math.min(box.width / cam.w, box.height / cam.h);
      if (!(sp > 0)) return;
      var ext = 0.05 * Math.max(size.w, size.h);
      var x0 = Math.max(cam.x - cam.w * BAKE_MARGIN, -ext), y0 = Math.max(cam.y - cam.h * BAKE_MARGIN, -ext);
      var x1 = Math.min(cam.x + cam.w * (1 + BAKE_MARGIN), size.w + ext), y1 = Math.min(cam.y + cam.h * (1 + BAKE_MARGIN), size.h + ext);
      if (!(x1 > x0 && y1 > y0)) return;
      var rect = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      var res = sp * Math.min(global.devicePixelRatio || 1, 2);
      res *= Math.min(1, Math.sqrt(BAKE_MAX_PX / (rect.w * res * rect.h * res)), BAKE_MAX_SIDE / (rect.w * res), BAKE_MAX_SIDE / (rect.h * res));
      bakeNext({ gen: bake.gen, rect: rect, res: res, sp: sp, groups: groups, i: 0, paths: {} });
    }
    function bakeNext(job) {
      if (job.gen !== bake.gen || job.i >= job.groups.length) return;
      var g = job.groups[job.i++];
      var r = job.rect, res = job.res;
      var canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(r.w * res));
      canvas.height = Math.max(1, Math.round(r.h * res));
      var ctx = canvas.getContext("2d");
      ctx.setTransform(res, 0, 0, res, -r.x * res, -r.y * res);
      drawGroupToCanvas(ctx, g, job);
      canvas.toBlob(function (blob) {
        canvas.width = canvas.height = 0;
        if (job.gen !== bake.gen || !blob || !g.parentNode) return;
        var url = URL.createObjectURL(blob);
        var img = svgEl("image", {
          class: "mk-baked", x: r.x, y: r.y, width: r.w, height: r.h,
          preserveAspectRatio: "none", "pointer-events": "none"
        });
        ["opacity", "clip-path", "mask", "style"].forEach(function (k) {
          var v = g.getAttribute(k);
          if (v != null) img.setAttribute(k, v);
        });
        img.setAttribute("href", url);
        img.style.display = "none";
        g.parentNode.insertBefore(img, g);
        var item = { group: g, img: img, url: url };
        bake.items.push(item);
        if (bake.swapped) swapBaked(item, true);
        setTimeout(function () { bakeNext(job); }, 0);
      }, "image/png");
    }
    function drawGroupToCanvas(ctx, g, job) {
      var unit = 1 / job.sp;
      Array.prototype.forEach.call(g.getElementsByTagName("path"), function (p) {
        var stroke = p.getAttribute("stroke"), fill = p.getAttribute("fill");
        var hasStroke = stroke && stroke !== "none" && stroke !== "transparent";
        var hasFill = fill !== "none" && fill !== "transparent";
        var d = p.getAttribute("d");
        if ((!hasStroke && !hasFill) || !d) return;
        var path = job.paths[d] || (job.paths[d] = new Path2D(d));
        var alpha = 1, n = p;
        for (; n && n !== g; n = n.parentNode) {
          var o = parseFloat(n.getAttribute("opacity"));
          if (o >= 0) alpha *= o;
        }
        if (!(alpha > 0)) return;
        if (hasFill) {
          var fo = parseFloat(p.getAttribute("fill-opacity"));
          ctx.globalAlpha = alpha * (fo >= 0 ? fo : 1);
          ctx.fillStyle = fill || "#000";
          ctx.fill(path, p.getAttribute("fill-rule") === "evenodd" ? "evenodd" : "nonzero");
        }
        if (hasStroke) {
          var so = parseFloat(p.getAttribute("stroke-opacity"));
          var k = p.getAttribute("vector-effect") === "non-scaling-stroke" ? unit : 1;
          var w = parseFloat(p.getAttribute("stroke-width"));
          var dash = p.getAttribute("stroke-dasharray");
          ctx.globalAlpha = alpha * (so >= 0 ? so : 1);
          ctx.strokeStyle = stroke;
          ctx.lineWidth = (w >= 0 ? w : 1) * k;
          ctx.lineCap = p.getAttribute("stroke-linecap") || "butt";
          ctx.lineJoin = p.getAttribute("stroke-linejoin") || "miter";
          ctx.setLineDash(dash && dash !== "none" ? dash.split(/[\s,]+/).map(function (v) { return parseFloat(v) * k; }).filter(function (v) { return v >= 0; }) : []);
          ctx.stroke(path);
        }
      });
      ctx.globalAlpha = 1;
    }
    function swapBaked(item, on) {
      item.img.style.display = on ? "" : "none";
      item.group.style.display = on ? "none" : "";
    }
    /* Maps with many regions (a world map) drop the per-region bevel filter while moving:
       178 filtered paths re-filtered every zoom frame cost seconds in software rendering. */
    var HEAVY_REGIONS = regions.length > 80;
    function beginInteraction() {
      if (HEAVY_REGIONS) mapRoot.classList.add("is-moving");
      if (bake.swapped) return;
      bake.swapped = true;
      bake.items.forEach(function (it) { swapBaked(it, true); });
    }
    function endInteraction() {
      if (ix.wheel || ix.drag || ix.fly) return;
      mapRoot.classList.remove("is-moving");
      if (renderedZoom !== zoomK()) { renderMap(); return; }
      bake.swapped = false;
      bake.items.forEach(function (it) { swapBaked(it, false); });
    }

    /* ---------- Skin decorations (map ornament only; never data) ---------- */
    function unproject(x, y) {
      return [proj.lonMin + (x - proj.pad[0]) / (size.cos * size.scale), proj.latMax - (y - proj.pad[1]) / size.scale];
    }
    function inAnyRegion(lon, lat) {
      if (regions.some(function (r) { return geomById[r.id] && pointInGeom(lon, lat, geomById[r.id].geometry); })) return true;
      return contextLandFeats.some(function (f) { return f && f.geometry && pointInGeom(lon, lat, f.geometry); });
    }
    var seaSpots = null;
    /* Two open-water spots near (not on) the coast, far apart, away from the sheet edge. */
    function findSeaSpots() {
      if (seaSpots) return seaSpots;
      var verts = [];
      regions.forEach(function (r) {
        var g = geomById[r.id] && geomById[r.id].geometry;
        if (!g) return;
        var polys = g.type === "Polygon" ? [g.coordinates] : g.type === "MultiPolygon" ? g.coordinates : [];
        polys.forEach(function (poly) {
          var ring = poly[0] || [], step = Math.max(1, Math.floor(ring.length / 60));
          for (var i = 0; i < ring.length; i += step) verts.push(project(ring[i][0], ring[i][1], proj));
        });
      });
      var cands = [], N = 22, ix, iy;
      for (ix = 1; ix < N; ix++) {
        for (iy = 1; iy < N; iy++) {
          var x = size.w * (0.1 + 0.8 * ix / N), y = size.h * (0.1 + 0.8 * iy / N);
          var ll = unproject(x, y);
          if (inAnyRegion(ll[0], ll[1])) continue;
          var dMin = Infinity;
          verts.forEach(function (v) {
            var dx = v[0] - x, dy = v[1] - y, d = dx * dx + dy * dy;
            if (d < dMin) dMin = d;
          });
          dMin = Math.sqrt(dMin);
          if (dMin >= 38 && dMin <= 140) cands.push({ x: x, y: y, d: dMin });
        }
      }
      var best = null, bestScore = -1;
      cands.forEach(function (a, i) {
        cands.slice(i + 1).forEach(function (b) {
          var sep = Math.hypot(a.x - b.x, a.y - b.y);
          var score = sep - Math.abs(a.d - 60) - Math.abs(b.d - 60);
          if (score > bestScore) { bestScore = score; best = [a, b]; }
        });
      });
      seaSpots = best || cands.slice(0, 2);
      return seaSpots;
    }
    function drawShips() {
      var g = svgEl("g", { id: "deco-ships", class: "map-deco", "aria-hidden": "true", "pointer-events": "none" });
      findSeaSpots().forEach(function (p, i) {
        var s = i ? 1.15 : 1.4, flip = i ? -1 : 1;
        var ship = svgEl("g", { transform: "translate(" + p.x.toFixed(1) + "," + p.y.toFixed(1) + ") scale(" + (s * flip) + "," + s + ")" });
        ship.appendChild(svgEl("ellipse", { cy: 7.6, rx: 13, ry: 2.4, fill: "#0b2a3a", "fill-opacity": 0.3 }));
        ship.appendChild(svgEl("path", { d: "M-14 8.6 q-6 1.2 -12 -0.6 M-13 10.8 q-5 1 -9 0", fill: "none", stroke: "#e9f8f2", "stroke-width": 0.8, "stroke-linecap": "round", opacity: 0.75 }));
        ship.appendChild(svgEl("path", { d: "M-12 2 L12 2 L8 7.4 L-8.5 7.4 Z", fill: "#7a4622", stroke: "#2a160a", "stroke-width": 0.7, "stroke-linejoin": "round" }));
        ship.appendChild(svgEl("path", { d: "M-10.6 3.8 H10.4", stroke: "#d9a55a", "stroke-width": 0.6 }));
        ship.appendChild(svgEl("path", { d: "M0.5 2 V-17 M-6 2 V-10", stroke: "#3a2210", "stroke-width": 0.9, "stroke-linecap": "round" }));
        ship.appendChild(svgEl("path", { d: "M1.4 -15.5 C9.5 -11.5 9.5 -4 1.4 -0.6 Z", fill: "#f6ecd2", stroke: "#6b4a2a", "stroke-width": 0.55, "stroke-linejoin": "round" }));
        ship.appendChild(svgEl("path", { d: "M-5.2 -9 C0 -6.5 0 -2.4 -5.2 0 Z", fill: "#efe0bd", stroke: "#6b4a2a", "stroke-width": 0.5, "stroke-linejoin": "round" }));
        ship.appendChild(svgEl("path", { d: "M-1 -12 L-11 0.6 L-1 0.6 Z", fill: "#e7d3a8", stroke: "#6b4a2a", "stroke-width": 0.5, "stroke-linejoin": "round", opacity: 0.9 }));
        ship.appendChild(svgEl("path", { d: "M0.5 -17 L6.5 -15.8 L0.5 -14.6 Z", fill: "#1f4e8c" }));
        g.appendChild(ship);
      });
      svg.appendChild(g);
    }
    /* Printed-sheet neatline: margin paper, graduated border band, degree ticks, scale bar and a seal. */
    function drawNeatline() {
      var inset = 10, band = 4.2;
      var x0 = inset, y0 = inset, x1 = size.w - inset, y1 = size.h - inset;
      var g = svgEl("g", { id: "deco-neatline", class: "map-deco", "aria-hidden": "true", "pointer-events": "none" });
      g.appendChild(svgEl("path", {
        d: "M-8000 -8000H8000V8000H-8000Z M" + x0 + " " + y0 + "V" + y1 + "H" + x1 + "V" + y0 + "Z",
        fill: SK.margin || "#efe7d2", "fill-rule": "evenodd"
      }));
      if (PAPER_TEX) g.appendChild(svgEl("path", {
        d: "M-8000 -8000H8000V8000H-8000Z M" + x0 + " " + y0 + "V" + y1 + "H" + x1 + "V" + y0 + "Z",
        fill: "url(#paper-tex)", "fill-rule": "evenodd", opacity: 0.16, style: "mix-blend-mode:multiply"
      }));
      var ink = SK.ink || "#2a2420";
      var ll0 = unproject(x0, y1), ll1 = unproject(x1, y0);
      var showDeg = cfg.graticule !== false;
      var spanLon = proj.lonMax - proj.lonMin, spanLat = proj.latMax - proj.latMin;
      var step = (cfg.graticule && cfg.graticule.step) || [0.25, 0.5, 1, 2, 5, 10, 15, 30].filter(function (s) {
        return s >= Math.max(spanLon, spanLat) / 8;
      })[0] || 30;
      var sub = step / 4;
      /* alternating ink/paper cells every quarter graticule step along one side of the border band */
      function bandSide(a0, a1, toPos, horizontal, offset) {
        var cuts = [a0];
        for (var v = Math.ceil(a0 / sub) * sub; v < a1; v += sub) if (v > a0) cuts.push(v);
        cuts.push(a1);
        for (var i = 0; i < cuts.length - 1; i++) {
          if (Math.floor((cuts[i] + cuts[i + 1]) / 2 / sub) % 2) continue;
          var p = toPos(cuts[i]), q = toPos(cuts[i + 1]);
          g.appendChild(svgEl("rect", horizontal
            ? { x: Math.min(p, q), y: offset, width: Math.abs(q - p), height: band, fill: ink }
            : { x: offset, y: Math.min(p, q), width: band, height: Math.abs(q - p), fill: ink }));
        }
      }
      function lonX(lon) { return project(lon, proj.latMax, proj)[0]; }
      function latY(lat) { return project(proj.lonMin, lat, proj)[1]; }
      bandSide(ll0[0], ll1[0], lonX, true, y0);
      bandSide(ll0[0], ll1[0], lonX, true, y1 - band);
      bandSide(ll0[1], ll1[1], latY, false, x0);
      bandSide(ll0[1], ll1[1], latY, false, x1 - band);
      var frameAttrs = { fill: "none", stroke: ink, "stroke-linejoin": "miter" };
      g.appendChild(svgEl("rect", Object.assign({ x: x0, y: y0, width: x1 - x0, height: y1 - y0, "stroke-width": 0.9 }, frameAttrs)));
      g.appendChild(svgEl("rect", Object.assign({ x: x0 + band, y: y0 + band, width: x1 - x0 - 2 * band, height: y1 - y0 - 2 * band, "stroke-width": 0.45 }, frameAttrs)));
      g.appendChild(svgEl("rect", Object.assign({ x: x0 - 3, y: y0 - 3, width: x1 - x0 + 6, height: y1 - y0 + 6, "stroke-width": 1.6 }, frameAttrs)));
      if (showDeg) {
        var fs = 6.2, v;
        function degTxt(n, pos, neg) {
          var a = Math.abs(n), d = Math.floor(a + 1e-9), m = Math.round((a - d) * 60);
          return d + "°" + (m ? (m < 10 ? "0" : "") + m + "′" : "") + (n >= 0 ? pos : neg);
        }
        for (v = Math.ceil(ll0[0] / step) * step; v <= ll1[0]; v += step) {
          var x = project(v, proj.latMax, proj)[0];
          [[y0 - 5, "lbl-frame"], [y1 + 5 + fs * 0.8, "lbl-frame"]].forEach(function (t) {
            g.appendChild(svgEl("text", { x: x.toFixed(1), y: t[0].toFixed(1), "text-anchor": "middle", "font-size": fs, class: t[1], text: degTxt(v, "E", "W") }));
          });
        }
        for (v = Math.ceil(ll0[1] / step) * step; v <= ll1[1]; v += step) {
          var y = project(proj.lonMin, v, proj)[1];
          g.appendChild(svgEl("text", { x: (x0 - 5).toFixed(1), y: (y + fs * 0.35).toFixed(1), "text-anchor": "end", "font-size": fs, class: "lbl-frame", text: degTxt(v, "N", "S") }));
          g.appendChild(svgEl("text", { x: (x1 + 5).toFixed(1), y: (y + fs * 0.35).toFixed(1), "text-anchor": "start", "font-size": fs, class: "lbl-frame", text: degTxt(v, "N", "S") }));
        }
        /* scale bar: 1° latitude ≈ 111.32 km */
        var perKm = size.scale / 111.32;
        var km = [5, 10, 20, 25, 50, 100, 200, 250, 500].filter(function (k) { return k * perKm >= (x1 - x0) * 0.14; })[0] || 500;
        var bw = km * perKm, bx = x0 + band + 16, by = y1 - band - 14;
        var sb = svgEl("g", { transform: "translate(" + bx.toFixed(1) + "," + by.toFixed(1) + ")" });
        sb.appendChild(svgEl("rect", { x: -6, y: -13, width: bw + 26, height: 21, fill: SK.margin || "#efe7d2", "fill-opacity": 0.85, stroke: ink, "stroke-width": 0.35 }));
        for (var si = 0; si < 4; si++) {
          sb.appendChild(svgEl("rect", { x: (bw / 4 * si).toFixed(2), y: 0, width: (bw / 4).toFixed(2), height: 2.6, fill: si % 2 ? (SK.margin || "#efe7d2") : ink, stroke: ink, "stroke-width": 0.35 }));
        }
        sb.appendChild(svgEl("text", { x: 0, y: -3, "text-anchor": "middle", "font-size": 5.2, class: "lbl-frame", text: "0" }));
        sb.appendChild(svgEl("text", { x: bw.toFixed(2), y: -3, "text-anchor": "middle", "font-size": 5.2, class: "lbl-frame", text: String(km) }));
        sb.appendChild(svgEl("text", { x: (bw + 6).toFixed(2), y: 2.8, "text-anchor": "start", "font-size": 5.2, class: "lbl-frame", text: "公里" }));
        sb.appendChild(svgEl("text", { x: (bw / 2).toFixed(2), y: -3, "text-anchor": "middle", "font-size": 4.6, class: "lbl-frame", text: "比例尺（示意）" }));
        g.appendChild(sb);
      }
      /* vermilion seal, reads right column first: 圖幅 / 審定 */
      var sz = 24, sx = x1 - band - sz - 14, sy = y1 - band - sz - 14;
      var seal = svgEl("g", { transform: "translate(" + sx + "," + sy + ") rotate(-4 " + sz / 2 + " " + sz / 2 + ")", opacity: 0.82, style: "mix-blend-mode:multiply" });
      var red = SK.seal || "#b3261e";
      seal.appendChild(svgEl("rect", { width: sz, height: sz, rx: 1.6, fill: "none", stroke: red, "stroke-width": 1.8 }));
      seal.appendChild(svgEl("rect", { x: 2.4, y: 2.4, width: sz - 4.8, height: sz - 4.8, fill: "none", stroke: red, "stroke-width": 0.5 }));
      [["圖", 17.4, 11.3], ["幅", 17.4, 20.3], ["審", 6.6, 11.3], ["定", 6.6, 20.3]].forEach(function (c) {
        seal.appendChild(svgEl("text", { x: c[1], y: c[2], "text-anchor": "middle", "font-size": 8.4, class: "lbl-seal", fill: red, text: c[0] }));
      });
      g.appendChild(seal);
      svg.appendChild(g);
    }

    function inkFor(hex) {
      var h = String(hex || "#888").replace("#", "");
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
      return (0.299 * r + 0.587 * g + 0.114 * b) > 150 ? "#2a1a0c" : "#fbf1da";
    }

    function resolveAssetSrc(src) {
      if (!src) return "";
      src = String(src);
      if (/^(https?:|data:|blob:|file:\/\/|\/)/i.test(src)) return src;
      var prefix = base || "";
      if (prefix && prefix.slice(-1) !== "/") prefix += "/";
      return prefix + src.replace(/^\.\//, "");
    }
    function officialEmblem(regionId) {
      if (regionId) return (cfg.regionEmblems && cfg.regionEmblems[regionId]) || null;
      return cfg.emblem || null;
    }
    function mergeEmblem(fallback, official) {
      var out = {}, k;
      fallback = fallback || {};
      for (k in fallback) if (Object.prototype.hasOwnProperty.call(fallback, k)) out[k] = fallback[k];
      if (!official) return out;
      if (official.src) out.src = official.src;
      if (official.kind) out.kind = official.kind;
      if (official.fit) out.fit = official.fit;
      if (official.alt) out.alt = official.alt;
      if (official.color) out.color = official.color;
      return out;
    }
    /* ---------- Inspector building blocks ----------
       The panel shows values as tiles, bars and chips; qualifiers (year, 暫定, 口徑)
       sit beside the label in small type and long caveats fold behind an "i" toggle. */
    var pctx = { sec: null, shown: {} };

    function panelHeader(kicker, title, emblem, extra) {
      emblem = emblem || {};
      var head = el("div", { class: "panel-head" });
      var crest = el("div", { class: "crest", title: kicker || null });
      var src = resolveAssetSrc(emblem.src);
      var kind = emblem.kind || (src ? "flag" : "");
      function addFallbackMark() {
        if (emblem.glyph) crest.appendChild(el("span", { class: "crest-glyph", text: emblem.glyph }));
        if (emblem.icon) {
          var ico = htmlIcon(emblem.icon, 28);
          ico.setAttribute("class", "crest-icon");
          crest.appendChild(ico);
        }
      }
      if (src) {
        crest.classList.add("crest-has-art");
        if (kind === "flag" || kind === "emblem" || kind === "logo") crest.classList.add("crest-" + kind);
        var img = document.createElement("img");
        img.className = "crest-art";
        img.src = src;
        img.alt = emblem.alt || "";
        img.addEventListener("error", function () {
          if (img.parentNode) img.parentNode.removeChild(img);
          crest.className = "crest";
          addFallbackMark();
        });
        crest.appendChild(img);
      } else {
        addFallbackMark();
      }
      head.appendChild(crest);
      var txt = el("div", { class: "panel-head-text" });
      txt.appendChild(el("h2", { text: title }));
      if (extra) txt.appendChild(extra);
      head.appendChild(txt);
      panelBody.appendChild(head);
      pctx.sec = null;
      return head;
    }

    /* "2024 年 GRDP（暫定）" → main "GRDP", qual "2024 · 暫定" */
    function splitQual(label) {
      var s = String(label == null ? "" : label).trim(), quals = [];
      s = s.replace(/[（(]([^（）()]*)[）)]/g, function (_, q) { if (q.trim()) quals.push(q.trim()); return ""; });
      s = s.replace(/^(\d{4}(?:[.\-／\/]\d{1,2}){0,2})\s*年?\s*/, function (_, y) { quals.unshift(y); return ""; }).trim();
      if (!s && quals.length) s = quals.shift();
      return { main: s, qual: quals.join(" · ") };
    }
    function labelNode(label, cls) {
      var q = splitQual(label);
      var n = el("span", { class: cls || "lbl" });
      n.appendChild(document.createTextNode(q.main));
      if (q.qual) n.appendChild(el("small", { class: "qual", text: q.qual }));
      return n;
    }
    /* "9,331,828 人" → big number + small unit; anything else stays as text. */
    function valueNode(text, cls) {
      var s = String(text == null ? "" : text), aside = "";
      var pre = s.match(/^([^\d\s（(]{1,3})\s+(?=[−\-+]?\d)/);
      if (pre) {
        var rest = valueNode(s.slice(pre[0].length), cls);
        rest.insertBefore(el("span", { class: "unit val-pre", text: pre[1] }), rest.firstChild);
        return rest;
      }
      /* "A；B；C" → A as the value, B and C as smaller lines under it */
      var parts = [], depth = 0, cur = "";
      for (var ci = 0; ci < s.length; ci++) {
        var ch = s.charAt(ci);
        if (ch === "（" || ch === "(") depth++;
        else if ((ch === "）" || ch === ")") && depth) depth--;
        if (ch === "；" && !depth) { parts.push(cur); cur = ""; } else cur += ch;
      }
      parts.push(cur);
      if (parts.length > 1 && /^[−\-+]?\d/.test(parts[0].trim())) {
        var head = valueNode(parts[0].trim(), cls);
        parts.slice(1).forEach(function (t) { if (t.trim()) head.appendChild(emphasizeNumbers(el("small", { class: "val-aside" }), t.trim())); });
        return head;
      }
      var br = s.match(/^([^（(]+?)\s*[（(]([^（）()]+)[）)]\s*$/);
      if (br && /^[−\-+]?\d/.test(br[1])) { s = br[1]; aside = br[2]; }
      var n = el("span", { class: "val" + (cls ? " " + cls : "") });
      if (aside) {
        var inner = valueNode(s, cls);
        inner.appendChild(el("small", { class: "val-aside", text: aside }));
        return inner;
      }
      var m = s.match(/^([−\-+]?[\d][\d,.]*)\s*(.*)$/);
      if (m && m[2].length <= 24) {
        n.appendChild(el("b", { class: "num", text: m[1] }));
        if (m[2]) n.appendChild(el("span", { class: "unit", text: m[2] }));
      } else {
        n.appendChild(document.createTextNode(s));
        if (s.length > 18) n.classList.add("is-text");
      }
      return n;
    }
    function meter(frac, title, tag) {
      var pct = Math.max(0, Math.min(1, frac)) * 100;
      var m = el("div", { class: "meter", title: title || null });
      if (tag) m.appendChild(el("span", { class: "meter-tag", text: tag }));
      var bar = el("span", { class: "meter-bar" });
      bar.appendChild(el("i", { style: "width:" + pct.toFixed(1) + "%" }));
      m.appendChild(bar);
      m.appendChild(el("span", { class: "meter-pct", text: fmtPct(frac) }));
      return m;
    }
    function tile(label, value, opt) {
      opt = opt || {};
      var t = el("div", { class: "tile" + (opt.wide ? " is-wide" : "") + (opt.muted ? " is-muted" : "") + (opt.stale ? " is-stale" : ""), title: opt.title || null });
      var ln = labelNode(label);
      if (opt.badge) ln.appendChild(opt.badge);
      t.appendChild(ln);
      t.appendChild(value && value.nodeType ? value : valueNode(value));
      (opt.shares || []).forEach(function (sh) { t.appendChild(meter(sh.frac, sh.title, sh.tag)); });
      if (opt.trend) t.appendChild(opt.trend);
      if (opt.extra) t.appendChild(el("span", { class: "tile-extra", text: opt.extra }));
      return t;
    }
    function isWideValue(text) {
      var s = String(text == null ? "" : text);
      return s.length > 14 || /[、，；\/]/.test(s);
    }
    function chip(text, opt) {
      opt = opt || {};
      var c = el(opt.onClick ? "button" : "span", {
        class: "chip" + (opt.cls ? " " + opt.cls : ""), type: opt.onClick ? "button" : null, title: opt.title || null,
        style: opt.color ? "--chip:" + opt.color : null
      });
      if (opt.icon) c.appendChild(opt.icon);
      if (text) c.appendChild(document.createTextNode(text));
      if (opt.onClick) c.addEventListener("click", function (ev) { ev.stopPropagation(); opt.onClick(); });
      return c;
    }
    function chips(list) {
      var w = el("div", { class: "chips" });
      list.forEach(function (c) { if (c) w.appendChild(c); });
      return w;
    }
    /* ---------- trend (data.history) ---------- */
    var QUALITY_TITLE = {
      prelim: "官方暫定數字，之後可能修正", estimate: "推估值，不是實測", canon: "原文寫明",
      inferred: "由原文推測，原文沒有寫明", fiction: "虛構設定"
    };
    function qBadge(q) {
      return q ? el("span", { class: "q-badge q-" + q, text: QUALITY_TEXT[q], title: QUALITY_TITLE[q] }) : null;
    }
    function shownIdx(h, arr) { return state.year == null ? lastIdx(arr) : h.years.indexOf(state.year); }
    /* Solid where years are consecutive, dashed across missing years, broken at a series break; dot = the year shown. */
    function sparkline(h, arr, big) {
      var W = 120, H = big ? 34 : 22, pad = 3, n = h.years.length, lo = Infinity, hi = -Infinity, count = 0;
      arr.forEach(function (v) { if (v != null) { lo = Math.min(lo, v); hi = Math.max(hi, v); count++; } });
      if (count < 2) return null;
      if (hi === lo) { hi += Math.abs(hi) * 0.05 || 1; lo -= Math.abs(lo) * 0.05 || 1; }
      function x(i) { return pad + (W - 2 * pad) * i / Math.max(1, n - 1); }
      function y(v) { return H - pad - (H - 2 * pad) * (v - lo) / (hi - lo); }
      var solid = "", dashed = "", prev = -1;
      arr.forEach(function (v, i) {
        if (v == null) return;
        var p = x(i).toFixed(1) + " " + y(v).toFixed(1);
        if (prev < 0 || crossesBreak(h, h.years[prev], h.years[i])) solid += "M" + p;
        else if (i - prev === 1) solid += "L" + p;
        else { dashed += "M" + x(prev).toFixed(1) + " " + y(arr[prev]).toFixed(1) + "L" + p; solid += "M" + p; }
        prev = i;
      });
      var s = svgEl("svg", { class: "spark" + (big ? " is-big" : ""), viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "none", "aria-hidden": "true" });
      if (dashed) s.appendChild(svgEl("path", { d: dashed, class: "spark-gap" }));
      s.appendChild(svgEl("path", { d: solid, class: "spark-line" }));
      var at = shownIdx(h, arr);
      if (at >= 0 && arr[at] != null) s.appendChild(svgEl("circle", { cx: x(at).toFixed(1), cy: y(arr[at]).toFixed(1), r: big ? 2.6 : 2.1, class: "spark-dot" }));
      return s;
    }
    function yearOnYear(m, arr, h, end) {
      if (end < 1 || arr[end] == null || arr[end - 1] == null || crossesBreak(h, h.years[end - 1], h.years[end])) return null;
      if (m.change === "diff") return fmtChange(m, arr[end] - arr[end - 1]);
      if (!(arr[end - 1] > 0)) return null;
      var x = (arr[end] / arr[end - 1] - 1) * 100;
      return (x > 0 ? "+" : x < 0 ? "−" : "±") + Math.abs(x).toFixed(1) + "%";
    }
    /* Card trend: sparkline, first/last year, change over SPAN years and against the year before. */
    function trendBlock(m, arr, big) {
      var h = m._hist;
      if (!h || !arr) return null;
      var sp = sparkline(h, arr, big);
      if (!sp) return null;
      var box = el("div", { class: "trend" + (big ? " is-big" : "") });
      box.appendChild(sp);
      var first = -1;
      arr.forEach(function (v, i) { if (first < 0 && v != null) first = i; });
      var end = shownIdx(h, arr), last = lastIdx(arr);
      if (big) {
        var yrs = el("div", { class: "trend-years" });
        yrs.appendChild(el("span", { text: String(h.years[first]) }));
        yrs.appendChild(el("span", { text: String(h.years[last]) }));
        box.appendChild(yrs);
      }
      var bits = [];
      var chg = changeBetween(m, arr, h, end, SPAN);
      if (chg) bits.push((big ? chg.from + "–" + chg.to + (m.change === "diff" ? " 共 " : " 每年平均 ") : "近 " + (chg.to - chg.from) + " 年 ") + fmtChange(m, chg.v));
      var yoy = big ? yearOnYear(m, arr, h, end) : null;
      if (yoy) bits.push("比上年 " + yoy);
      if (bits.length) box.appendChild(emphasizeNumbers(el("p", { class: "trend-text" }), bits.join(" · ")));
      else if (big) box.appendChild(el("p", { class: "trend-text is-muted", text: "這一年前後資料不足，算不出變化" }));
      var notes = h.breaks.map(function (b) { return b.year + " 年起口徑改變：" + b.note; });
      if (h.basis) notes.unshift("口徑：" + h.basis);
      if (notes.length) box.title = notes.join("\n");
      return box;
    }
    function selectFeature(id) {
      state.peek = null;
      state.sel = id;
      state.cmp = null;
      state.cmpPick = false;
      hideTip();
      renderMap();
      renderPanel();
    }
    /* Two-region comparison: A is the selection, B is state.cmp. Both must be regions of this place. */
    function compareIds() {
      return state.sel && state.cmp && state.cmp !== state.sel && regionById[state.sel] && regionById[state.cmp] ? [state.sel, state.cmp] : null;
    }
    function setCompare(id) {
      state.cmp = id && regionById[id] && id !== state.sel ? id : null;
      state.cmpPick = false;
      hideTip();
      renderMap();
      renderPanel();
    }
    function startPick(on) {
      state.cmpPick = !!on;
      renderMap();
      renderPanel();
    }
    function regionChip(r) {
      return r ? chip(r.name, { cls: "chip-region", color: solidFillOf(r), onClick: function () { selectFeature(r.id); } }) : null;
    }
    /* A section is a block with an optional heading; notes attach to it as a folded "i". */
    function openSection(title) {
      var sec = el("section", { class: "psec" });
      if (title) {
        var h = el("h3");
        h.appendChild(labelNode(title, "h3-text"));
        sec.appendChild(h);
      }
      panelBody.appendChild(sec);
      pctx.sec = sec;
      return sec;
    }
    function attachNote(text, target) {
      text = String(text == null ? "" : text).trim();
      if (!text) return;
      var sec = target || pctx.sec || openSection(null);
      var box = sec.querySelector(":scope > .psec-note");
      if (!box) {
        box = el("div", { class: "psec-note", hidden: true });
        var btn = el("button", { class: "info-btn", type: "button", "aria-label": "附註", "aria-expanded": "false", text: "i" });
        btn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          box.hidden = !box.hidden;
          btn.setAttribute("aria-expanded", box.hidden ? "false" : "true");
        });
        var h = sec.querySelector(":scope > h3");
        if (h) h.appendChild(btn);
        else { btn.classList.add("is-tail"); sec.appendChild(btn); }
        sec.appendChild(box);
      }
      box.appendChild(el("p", { text: text }));
    }
    function emphasizeNumbers(parent, text) {
      String(text).split(/(\d[\d,.]*\s*(?:%|％|倍)?)/).forEach(function (part, i) {
        if (!part) return;
        parent.appendChild(i % 2 ? el("b", { class: "num-inline", text: part }) : document.createTextNode(part));
      });
      return parent;
    }

    function sectorBar(parts) {
      var total = parts.reduce(function (a, p) { return a + (p.v > 0 ? p.v : 0); }, 0);
      if (!total) return null;
      var wrap = el("div", { class: "sector" });
      var bar = el("div", { class: "sector-bar" });
      var key = el("div", { class: "sector-key" });
      parts.forEach(function (p) {
        if (!(p.v > 0)) return;
        bar.appendChild(el("span", { style: "flex-grow:" + p.v + ";background:" + p.color, title: p.label + " " + p.v.toFixed(1) + "%" }));
        var k = el("span", { class: "sector-item" });
        k.appendChild(el("i", { style: "background:" + p.color }));
        k.appendChild(document.createTextNode(p.label));
        k.appendChild(el("b", { text: p.v.toFixed(1) + "%" }));
        key.appendChild(k);
      });
      wrap.appendChild(bar);
      wrap.appendChild(key);
      return wrap;
    }
    /* Horizontal bars, longest first: label, bar, value; rows can select a feature. */
    function barList(rows) {
      var max = rows.reduce(function (a, r) { return Math.max(a, r.v > 0 ? r.v : 0); }, 0);
      var list = el("div", { class: "barlist" });
      rows.forEach(function (r) {
        var row = el(r.onClick ? "button" : "div", { class: "barrow" + (r.cls ? " " + r.cls : ""), type: r.onClick ? "button" : null, title: r.title || null });
        var name = el("span", { class: "barrow-name" });
        if (r.rank != null) name.appendChild(el("span", { class: "barrow-rank", text: String(r.rank) }));
        if (r.color) name.appendChild(el("i", { class: "dot", style: "background:" + r.color }));
        name.appendChild(document.createTextNode(r.label));
        if (r.code) name.appendChild(el("small", { class: "qual", text: r.code }));
        row.appendChild(name);
        row.appendChild(valueNode(r.text, "barrow-val"));
        var track = el("span", { class: "barrow-track" });
        track.appendChild(el("i", { style: "width:" + (max > 0 && r.v > 0 ? (r.v / max) * 100 : 0).toFixed(1) + "%" + (r.color ? ";background:" + r.color : "") }));
        row.appendChild(track);
        if (r.onClick) row.addEventListener("click", function (ev) { ev.stopPropagation(); r.onClick(); });
        if (r.hoverId) {
          row.addEventListener("pointerenter", function () { highlightHover(r.hoverId); });
          row.addEventListener("pointerleave", function () { clearHoverStroke(); });
        }
        list.appendChild(row);
      });
      return list;
    }
    function emptyChip(text, iconId) {
      return chips([chip("—", { cls: "is-muted", title: text || "無資料", icon: iconId ? htmlIcon(iconId, 16) : null })]);
    }

    /* "占全國一般大學" → "全國": the meter only needs the frame of reference. */
    function shareTag(label) {
      var t = String(label || "").replace(/^占/, "").trim();
      if (t.charAt(0) === "全") return t.slice(0, 2);
      if (t.indexOf("本" + regionNoun) === 0) return "本" + regionNoun;
      var n = t.match(/^\d+\s*[^\s\d座]{1,2}/);
      return n ? n[0] : t.slice(0, 4);
    }
    function statShares(rw, m, c, r) {
      var out = [];
      if (c.status) return out;
      if (rw.share && m.total && c.v != null) out.push({ frac: c.v / m.total, tag: shareTag(m.shareLabel || "占全國"), title: (m.shareLabel || "占全國") + " " + fmtPct(c.v / m.total) });
      if (rw.shareOf) {
        var b = cellOf(rw.shareOf, r.id);
        if (!b.status && b.v) out.push({ frac: c.v / b.v, tag: shareTag(rw.shareOfLabel || "占"), title: (rw.shareOfLabel || "占") + " " + fmtPct(c.v / b.v) });
      }
      return out;
    }
    function statTile(rw, r) {
      var m = metricById[rw.metric];
      if (!m) return null;
      var c = cellOf(m.id, r.id);
      if (c.status && rw.hideMissing) return null;
      var txt = c.status && c.status !== "zero" ? "—" : cellText(m, c);
      var lbl = rw.label || m.label;
      var older = !c.status && c.year && m._newest && c.year < m._newest ? m._newest - c.year : 0;
      if (older) lbl += "（" + c.year + "）";
      var stale = older >= (m.staleAfter || 3);
      var trend = m._hist && !rw.noTrend ? trendBlock(m, m._hist.values[r.id], false) : null;
      return tile(lbl, txt, {
        muted: !!c.status, wide: isWideValue(txt) || !!c.extra, stale: stale,
        title: c.status && c.status !== "zero" ? cellText(m, c)
          : stale ? "比最新的" + regionNoun + "舊 " + older + " 年；可能已有新數據" : null,
        shares: statShares(rw, m, c, r), extra: c.extra || null, badge: qBadge(qualityOf(m, c)), trend: trend
      });
    }
    function featuresIn(s, r) {
      var list = s.source === "airports" ? airports : points;
      if (s.match === "geometry") {
        var f = geomById[r.id];
        return f ? list.filter(function (it) { return pointInGeom(it.lon, it.lat, f.geometry); }) : [];
      }
      return list.filter(function (it) { return it.region === r.id; });
    }
    function renderSection(s, r) {
      /* note: { text } fixed, or { field } read from the region (region panels only). */
      if (s.type === "note") {
        var nt = s.field ? (r && r[s.field]) : s.text;
        if (nt) attachNote(nt);
        return;
      }
      if (s.type === "kv") {
        /* rows: [label, value] fixed, or { label, field } read from the region. */
        var kvRows = (s.rows || []).map(function (kv) {
          if (kv && !Array.isArray(kv) && kv.field) return [kv.label, r ? r[kv.field] : null];
          return kv;
        }).filter(function (kv) { return kv && kv[1] != null && kv[1] !== ""; });
        if (!kvRows.length) return;
        var sec = s.title || !pctx.sec ? openSection(s.title) : pctx.sec;
        var grid = el("div", { class: "tiles" });
        kvRows.forEach(function (kv) { grid.appendChild(tile(kv[0], kv[1], { wide: isWideValue(kv[1]) })); });
        sec.appendChild(grid);
        return;
      }
      if (s.type === "ranking") { renderRanking(s, r); return; }
      if (s.type === "trend") {
        /* trend: national series from data.history, { metrics: [ids] }; region panels already show per-region trends. */
        var tg = el("div", { class: "tiles" });
        (s.metrics || []).forEach(function (id) {
          var tm = metricById[id], th = tm && tm._hist;
          if (!th || !th.national) return;
          var arr = th.national, at = shownIdx(th, arr);
          var has = at >= 0 && arr[at] != null;
          tg.appendChild(tile(tm.label + (has ? "（" + th.years[at] + "）" : ""), has ? fmtMetric(tm, arr[at]) : "—", {
            muted: !has, title: has ? null : (state.year || "") + " 年無資料", trend: trendBlock(tm, arr, false), badge: qBadge(tm.quality)
          }));
        });
        if (!tg.childNodes.length) return;
        var tsec = openSection(s.title || ((HISTORY && HISTORY.nationalLabel) || "全國") + "趨勢");
        tsec.appendChild(tg);
        attachNote("小折線是歷年走勢，圓點是現在看的年份；虛線跨過沒有資料的年份。變化是近 " + SPAN + " 年平均每年成長（比例類指標是增減的百分點）。", tsec);
        return;
      }
      if (!r) return;
      if (s.type === "rank") {
        var rs = openSection(s.title);
        var leads = rankedMetrics(r, s.rank, s.top || 3);
        if (!leads.length) { rs.appendChild(emptyChip(s.empty)); return; }
        rs.appendChild(barList(leads.map(function (it) {
          var c = cellOf(it.id, r.id), sh = statShares({ shareOf: s.shareOf, shareOfLabel: s.shareOfLabel }, it.metric, c, r)[0];
          return {
            label: it.label, code: it.metric.code, v: it.v, color: it.color,
            text: cellText(it.metric, c) + (sh ? " · " + fmtPct(sh.frac) : ""), title: sh ? sh.title : null
          };
        })));
        return;
      }
      if (s.type === "bar") {
        var parts = (s.parts || []).map(function (p) {
          var m = metricById[p.metric] || {};
          var c = cellOf(p.metric, r.id);
          return { label: p.label || m.label, v: c.status ? 0 : c.v, color: p.color };
        });
        var sb = sectorBar(parts);
        if (!sb) return;
        openSection(s.title).appendChild(sb);
        (s.parts || []).forEach(function (p) { pctx.shown[p.metric] = true; });
        return;
      }
      if (s.type === "stats") {
        var rows = s.rows || [];
        if (s.onlyIf && cellOf(s.onlyIf, r.id).status) rows = rows.slice(0, 1);
        rows = rows.filter(function (rw) { return !(pctx.shown[rw.metric] && !rw.share && !rw.shareOf); });
        var g = el("div", { class: "tiles" });
        rows.forEach(function (rw) {
          var t = statTile(rw, r);
          if (t) g.appendChild(t);
        });
        if (!g.childNodes.length) return;
        (s.title || !pctx.sec ? openSection(s.title) : pctx.sec).appendChild(g);
        return;
      }
      if (s.type === "features") {
        var found = featuresIn(s, r);
        var iconId = s.source === "airports" ? "airportIntl" : "port";
        var fs = s.title || !pctx.sec ? openSection(s.title) : pctx.sec;
        if (!found.length) {
          if (s.empty) fs.appendChild(emptyChip(s.empty, iconId));
        } else if (s.joinLabel || !s.valueField) {
          fs.appendChild(chips(found.map(function (it) {
            return chip(it.name, {
              icon: htmlIcon(s.source === "airports" ? (it.category === "international" ? "airportIntl" : "airportDom") : "port", 16),
              cls: "chip-feature", title: s.codeField && it[s.codeField] ? it[s.codeField] : null,
              onClick: function () { selectFeature(it.id); }
            });
          })));
        } else {
          fs.appendChild(barList(found.slice().sort(function (a, b) { return (b[s.valueField] || 0) - (a[s.valueField] || 0); }).map(function (it) {
            var v = it[s.valueField];
            return {
              label: it.name, code: s.codeField ? it[s.codeField] : null, v: v,
              text: v == null ? "—" : (s.valueFormat ? s.valueFormat(v) : fmtInt(v)),
              onClick: function () { selectFeature(it.id); }
            };
          })));
        }
        if (s.note) attachNote(s.note, fs);
      }
    }
    function renderSections(sections, r) {
      (sections || []).forEach(function (s) { renderSection(s, r); });
    }

    /* Full leaderboard for one numeric metric; tabs switch metric, rows select the region.
       { type: "ranking", title, metrics: [ids] (default: current colour view), top (default 10), labels: { id: "短名" } } */
    function rankable(m) { return !!(m && !m.categories && !m.overview && m._ranked && m._ranked.length); }
    function renderRanking(s, r) {
      var ids = (s.metrics && s.metrics.length ? s.metrics : [state.colorView]).filter(function (id) { return rankable(metricById[id]); });
      if (!ids.length) return;
      var cur = ids.indexOf(state.rankMetric) >= 0 ? state.rankMetric : ids.indexOf(state.colorView) >= 0 ? state.colorView : ids[0];
      var m = metricById[cur], baseM = m;
      if (state.delta && m._hist) m = deltaOf(m) || m;
      var sec = openSection(s.title || "排行榜");
      sec.classList.add("psec-ranking");
      if (ids.length > 1) {
        sec.appendChild(chips(ids.map(function (id) {
          var mm = metricById[id];
          var c = chip((s.labels && s.labels[id]) || splitQual(mm.label).main, {
            cls: "rank-tab", title: mm.label,
            onClick: function () { state.rankMetric = id; renderPanel(); }
          });
          c.setAttribute("aria-pressed", id === cur ? "true" : "false");
          return c;
        })));
      }
      var head = el("div", { class: "rank-head" });
      head.appendChild(labelNode(m.label + (state.year != null && baseM._hist ? "（" + state.year + "）" : ""), "rank-metric"));
      if (cur !== state.colorView && colorMetrics.indexOf(baseM) >= 0) {
        head.appendChild(chip("用此著色", {
          cls: "rank-paint", title: "地圖改用此指標著色",
          onClick: function () { state.colorView = cur; state.legendPin = null; renderSeg(); renderMap(); renderLegend(); renderPanel(); }
        }));
      }
      sec.appendChild(head);
      var list = m._ranked, top = s.top || 10;
      var cut = !state.rankOpen && list.length > top + 2;
      var shown = cut ? list.slice(0, top) : list.slice();
      var hit = r ? list.indexOf(r.id) : -1;
      if (cut && hit >= top) shown.push(r.id);
      sec.appendChild(barList(shown.map(function (id) {
        var c = m._cells[id], i = list.indexOf(id);
        return {
          rank: i + 1, label: regionById[id].name, v: c.v, text: cellText(m, c),
          color: m._colors[c.cls], cls: r && id === r.id ? "is-here" : (FLY && state.peek === id ? "is-peek" : null),
          title: rankText(m, id), hoverId: id,
          onClick: function () { if (FLY) peekOrFly(id); else selectFeature(id); }
        };
      })));
      if (list.length > top + 2) {
        var more = el("button", { class: "rank-more", type: "button", text: state.rankOpen ? "收起" : "展開全部 " + list.length + " 個" + regionNoun });
        more.addEventListener("click", function (ev) { ev.stopPropagation(); state.rankOpen = !state.rankOpen; renderPanel(); });
        sec.appendChild(more);
      }
      var rest = {};
      regions.forEach(function (rg) {
        var c = m._cells[rg.id];
        if (c.status) (rest[c.status] = rest[c.status] || []).push(rg.name);
      });
      Object.keys(rest).forEach(function (k) {
        sec.appendChild(el("p", { class: "rank-rest", text: (STATUS_TEXT[k] || k) + "（不排名）：" + rest[k].join("、") }));
      });
      if (m.legend) attachNote(m.legend, sec);
    }

    /* Metrics shown side by side: metrics.compare, else the current colour view, every mode's colour view and the tooltip metrics. */
    function compareMetricIds() {
      var seen = {}, out = [];
      var src = metricsDef.compare && metricsDef.compare.length ? metricsDef.compare
        : [state.colorView].concat(modes.map(function (md) { return md.colorView; }), metricsDef.tooltip || []);
      src.forEach(function (id) {
        var m = metricById[id];
        if (!m || m.overview || seen[id]) return;
        seen[id] = true;
        out.push(id);
      });
      return out;
    }
    function ratioText(x) { return x >= 10 ? x.toFixed(0) : x >= 1.995 ? x.toFixed(1) : x.toFixed(2); }
    function compareDelta(m, a, b, ca, cb) {
      if (m.categories || ca.status || cb.status) return "";
      if (/[%％]$/.test(cellText(m, ca)) && /[%％]$/.test(cellText(m, cb))) {
        var d = ca.v - cb.v;
        if (Math.abs(d) < 0.05) return "兩者相同";
        return (d > 0 ? a.name : b.name) + "高 " + Math.abs(d).toFixed(1) + " 個百分點";
      }
      if (!(ca.v > 0 && cb.v > 0)) return "";
      var hi = ca.v >= cb.v ? a : b, lo = hi === a ? b : a, x = Math.max(ca.v, cb.v) / Math.min(ca.v, cb.v);
      if (x < 1.005) return "兩者相近";
      return hi.name + "為" + lo.name + "的 " + ratioText(x) + " 倍";
    }
    function regionPicker(exclude, current) {
      var sel = el("select", { class: "cmp-select", "aria-label": "選擇對比的" + regionNoun });
      sel.appendChild(el("option", { value: "", text: current ? "換一個" + regionNoun + "…" : "從清單選" + regionNoun + "…" }));
      regions.forEach(function (rg) {
        if (rg.id === exclude || rg.id === current) return;
        sel.appendChild(el("option", { value: rg.id, text: rg.name }));
      });
      sel.addEventListener("click", function (ev) { ev.stopPropagation(); });
      sel.addEventListener("change", function () { if (sel.value) setCompare(sel.value); });
      return sel;
    }
    function pickBox(r) {
      var box = el("div", { class: "cmp-pick" });
      box.appendChild(el("p", { text: "在地圖上點另一個" + regionNoun + "，與「" + r.name + "」對比。" }));
      var row = el("div", { class: "cmp-pick-row" });
      row.appendChild(regionPicker(r.id, null));
      row.appendChild(chip("取消", { cls: "is-dim", onClick: function () { startPick(false); } }));
      box.appendChild(row);
      return box;
    }
    function fillComparePanel(a, b) {
      var head = chips([
        chip(a.name, { cls: "chip-cmp-a", color: SEL_STROKE, title: "只看" + a.name, onClick: function () { setCompare(null); } }),
        chip(b.name, { cls: "chip-cmp-b", color: CMP_B, title: "只看" + b.name, onClick: function () { selectFeature(b.id); } }),
        chip("⇄ 對調", { cls: "is-dim", title: "左右對調", onClick: function () { state.sel = b.id; state.cmp = a.id; renderMap(); renderPanel(); } })
      ]);
      panelHeader(regionNoun + "對比", a.name + " ↔ " + b.name, { color: "#2b2117", glyph: "⇄" }, head);
      var pr = el("div", { class: "cmp-pick-row" });
      pr.appendChild(regionPicker(a.id, b.id));
      panelBody.appendChild(pr);
      var sec = openSection("指標對照");
      var n = 0;
      compareMetricIds().forEach(function (id) {
        var m = metricById[id], ca = cellOf(id, a.id), cb = cellOf(id, b.id);
        if (ca.status === "missing" && cb.status === "missing") return;
        var blk = el("div", { class: "cmp-metric" + (id === state.colorView ? " is-current" : "") });
        var lb = labelNode(m.label, "cmp-label");
        if (m.legend) lb.title = m.legend;
        blk.appendChild(lb);
        if (m.categories) {
          blk.appendChild(chips([a, b].map(function (rg, k) {
            var c = k ? cb : ca;
            return chip(rg.name + "：" + cellText(m, c), { cls: "chip-cat", color: c.status ? null : m._colors[c.cls] });
          })));
        } else {
          blk.appendChild(barList([a, b].map(function (rg, k) {
            var c = k ? cb : ca;
            var rk = m._ranked ? m._ranked.indexOf(rg.id) : -1;
            return {
              label: rg.name, v: c.status ? 0 : c.v, code: rk >= 0 ? "#" + (rk + 1) + "/" + m._ranked.length : null,
              text: c.status && c.status !== "zero" ? "—" : cellText(m, c), color: k ? CMP_B : SEL_STROKE,
              title: c.status ? cellText(m, c) : rankText(m, rg.id), hoverId: rg.id
            };
          })));
          var dt = compareDelta(m, a, b, ca, cb);
          if (dt) blk.appendChild(emphasizeNumbers(el("p", { class: "cmp-delta" }), dt));
        }
        sec.appendChild(blk);
        n++;
      });
      if (!n) sec.appendChild(emptyChip("兩區都沒有可比較的指標"));
      attachNote("# 後面是全國" + regionNoun + "中的名次。倍數與百分點差只就同一指標、同一年份計算；無資料、未公開不參與。", sec);
    }

    /* Region hero: the value driving the current colours, its class on the ramp and its rank. */
    function regionHero(r) {
      var m = metricById[state.colorView];
      if (!m || m.overview) return null;
      var c = cellOf(m.id, r.id);
      var hero = el("div", { class: "hero" });
      var top = el("div", { class: "hero-top" });
      var hl = labelNode(m.label + (c.year ? "（" + c.year + "）" : ""), "hero-label");
      if (m.legend) hl.title = m.legend;
      var hq = qBadge(qualityOf(m, c));
      if (hq) hl.appendChild(hq);
      top.appendChild(hl);
      var i = m._ranked ? m._ranked.indexOf(r.id) : -1;
      if (i >= 0 && !m.categories) top.appendChild(el("span", { class: "rank-pill", title: rankText(m, r.id), text: (i + 1) + "/" + m._ranked.length }));
      hero.appendChild(top);
      var hv = valueNode(c.status && c.status !== "zero" ? "—" : cellText(m, c), "hero-val" + (c.status ? " is-muted" : ""));
      if (c.status) hv.title = cellText(m, c);
      hero.appendChild(hv);
      if (m._colors && m._colors.length > 1) {
        var strip = el("div", { class: "class-strip" });
        m._colors.forEach(function (col, k) {
          strip.appendChild(el("i", { class: !c.status && String(c.cls) === String(k) ? "is-on" : null, style: "background:" + col }));
        });
        hero.appendChild(strip);
      }
      if (m._hist) {
        var tb = trendBlock(m, m._hist.values[r.id], true);
        if (tb) hero.appendChild(tb);
        else hero.appendChild(el("p", { class: "trend-text is-muted", text: "沒有歷年資料" }));
      }
      return hero;
    }

    function fillRegionPanel(r) {
      var cmpBtn = chip(state.cmpPick ? "選擇對比中…" : "⇄ 對比", {
        cls: "chip-cmp-start", title: "與另一個" + regionNoun + "並排比較",
        onClick: function () { startPick(!state.cmpPick); }
      });
      cmpBtn.setAttribute("aria-pressed", state.cmpPick ? "true" : "false");
      var flyBtn = FLY ? chip("✈ 飛過去", { cls: "chip-fly", title: "鏡頭飛到" + r.name + "（也可以在地圖上再點一下）", onClick: function () { flyToRegion(r.id); } }) : null;
      panelHeader(regionNoun, r.name, mergeEmblem({ color: solidFillOf(r), glyph: String(r.name).charAt(0) }, officialEmblem(r.id)), chips([flyBtn, cmpBtn]));
      if (state.cmpPick) panelBody.appendChild(pickBox(r));
      if (r.place) {
        var enter = el("button", { class: "mk-enter", type: "button" });
        enter.appendChild(document.createTextNode("進入" + r.name + (r.placeLabel || "詳細地圖") + " "));
        enter.appendChild(el("span", { "aria-hidden": "true", text: "→" }));
        enter.addEventListener("click", function () { enterPlace(r); });
        panelBody.appendChild(enter);
        panelBody.appendChild(el("p", { class: "mk-enter-hint", text: "也可以按 Enter" }));
      }
      var it = activeIssue();
      if (it) {
        var box = el("div", { class: "issue-role" });
        var cm = metricById[state.colorView];
        var top = el("div", { class: "issue-role-top" });
        if (it.glyph) top.appendChild(el("span", { class: "issue-glyph", text: it.glyph, title: it.label }));
        if (cm && cm.categories) {
          var cc = cellOf(cm.id, r.id);
          top.appendChild(chip(cellText(cm, cc), { cls: "chip-cat", color: cc.status ? null : cm._colors[cc.cls] }));
        } else {
          top.appendChild(el("span", { class: "issue-role-k", text: it.label }));
        }
        box.appendChild(top);
        var role = issueRole(r.id);
        box.appendChild(el("p", { class: role ? null : "is-muted", text: role || "待補" }));
        panelBody.appendChild(box);
      } else {
        var hero = regionHero(r);
        if (hero) panelBody.appendChild(hero);
      }
      renderSections((metricsDef.panel || {}).region, r);
    }

    function fillIssuePanel(it) {
      panelHeader(issueDef.label || "議題", it.question || it.label, { color: it.color || "#3a2a1a", glyph: it.glyph || "?" });
      if (it.status) panelBody.appendChild(el("p", { class: "issue-status", text: it.status }));
      if (it.lead) panelBody.appendChild(el("p", { class: "issue-lead", text: it.lead }));
      if (it.points && it.points.length) {
        var ul = el("ul", { class: "issue-points" });
        it.points.forEach(function (t) { ul.appendChild(emphasizeNumbers(el("li"), t)); });
        panelBody.appendChild(ul);
      }
      renderSections(it.sections, null);
      if (it.links && it.links.length) {
        var ls = openSection("相關議題");
        ls.appendChild(chips(it.links.map(function (l) {
          var to = issueById[l.issue];
          if (!to) return null;
          return chip(to.label, {
            cls: "issue-link", title: l.why || null,
            icon: to.glyph ? el("span", { class: "issue-glyph", text: to.glyph }) : null,
            onClick: function () { switchIssue(to.id); }
          });
        })));
      }
      if (it.sources && it.sources.length) {
        var det = el("details", { class: "psec-sources" });
        det.appendChild(el("summary", { text: "出處 · " + it.sources.length }));
        var su = el("ul", { class: "issue-sources" });
        it.sources.forEach(function (t) { su.appendChild(el("li", { text: t })); });
        det.appendChild(su);
        panelBody.appendChild(det);
      }
    }

    function fillResourcePanel(id) {
      var parts = id.split(":");
      var r = regionById[parts[1]];
      var m = metricById[parts[2]];
      if (!r || !m) { fillNationalPanel(); return; }
      panelHeader(metricsDef.markerKicker || m.group || "", m.label, { color: "#2b2117", icon: m.marker && m.marker.icon }, chips([regionChip(r)]));
      renderSections(m.detail || [{ type: "stats", rows: [{ metric: m.id, share: true }] }], r);
    }

    function fillNationalPanel() {
      var natName = (cfg.name && (cfg.name.zhHant || cfg.name.native)) || "全國";
      panelHeader(cfg.summaryLabel || "全國摘要", natName, mergeEmblem({ color: theme.realm || "#6b2a1c", glyph: String(natName).charAt(0) }, officialEmblem(null)));
      if (cfg.takeaway && cfg.takeaway.text) {
        var tk = el("p", { class: "issue-lead" });
        if (cfg.takeaway.lead) tk.appendChild(el("strong", { text: cfg.takeaway.lead }));
        emphasizeNumbers(tk, cfg.takeaway.text);
        panelBody.appendChild(tk);
      }
      renderSections((metricsDef.panel || {}).national, null);
    }

    function coordText(lat, lon) {
      return Math.abs(lat).toFixed(2) + "°" + (lat >= 0 ? "N" : "S") + " " + Math.abs(lon).toFixed(2) + "°" + (lon >= 0 ? "E" : "W");
    }
    function codeLine(bits) {
      return el("p", { class: "code-line", text: bits.filter(Boolean).join(" · ") });
    }
    function hostRegion(lon, lat) {
      var host = null;
      regions.forEach(function (rg) { if (!host && pointInGeom(lon, lat, (geomById[rg.id] || {}).geometry)) host = rg; });
      return host;
    }

    function fillAirportPanel(ap) {
      var intl = ap.category === "international";
      var head = chips([
        ap.iata ? chip(ap.iata, { cls: "chip-code" }) : null,
        ap.icao ? chip(ap.icao, { cls: "chip-code is-dim" }) : null,
        chip(ap.categoryLabel || (intl ? "國際機場" : "國內機場"), { color: (TONES[intl ? "gateway" : "local"] || {}).ring }),
        ap.civilMilitary ? chip("民軍兼用", { cls: "is-dim" }) : null,
        regionChip(hostRegion(ap.lon, ap.lat))
      ]);
      panelHeader("機場", ap.name, { color: "#26303a", icon: intl ? "airportIntl" : "airportDom" }, head);
      var sec = openSection(null);
      var g = el("div", { class: "tiles" });
      if (ap.passengers != null) {
        var shares = ap.passengersIntl != null && ap.passengers ? [{ frac: ap.passengersIntl / ap.passengers, tag: "國際線", title: "其中國際線 " + fmtInt(ap.passengersIntl) + " 人" }] : [];
        g.appendChild(tile((ap.passengersYear || 2024) + " 年旅客", fmtInt(ap.passengers) + " 人", { wide: true, shares: shares }));
      } else {
        g.appendChild(tile("全年旅客", "—", { muted: true, title: "本圖未轉載官方分空港數字" }));
      }
      if (ap.operator) g.appendChild(tile("營運", ap.operator, { wide: isWideValue(ap.operator) }));
      sec.appendChild(g);
      [ap.passengersNote, ap.note].forEach(function (t) { attachNote(t, sec); });
      if (data.airports && data.airports.classificationSource) attachNote("分類：" + data.airports.classificationSource, sec);
      if (data.airports && data.airports.coordSource) attachNote("座標：" + data.airports.coordSource, sec);
      panelBody.appendChild(codeLine([coordText(ap.lat, ap.lon)]));
    }

    var LINE_SWATCH = {
      expressway: ["#C44A2A", 3], national: ["#7A6A50", 1.4], hsr: ["#1A1210", 3.2, null, true],
      main: ["#3F3A34", 1.6], branch: ["#5A554C", 1.1, "4 2"], subway: ["#3A4A5C", 1.5], light_rail: ["#7A5A28", 1.1, "4 2"]
    };
    function fillLinePanel(ln, isRail) {
      var sw = LINE_SWATCH[ln.kind];
      var head = chips([
        chip(lineKindLabel(ln.kind), { icon: sw ? lineSwatch(sw[0], sw[1], sw[2], sw[3]) : null }),
        ln.ref ? chip(ln.ref, { cls: "chip-code" }) : null
      ]);
      panelHeader(isRail ? "鐵路" : "公路", ln.nameZh || ln.name || (ln.ref ? ln.ref : lineKindLabel(ln.kind)),
        { color: isRail ? "#2a2520" : "#8a3420", glyph: isRail ? "鐵" : "路" }, head);
      var sec = openSection(null);
      var g = el("div", { class: "tiles" });
      if (ln.name && ln.nameZh) g.appendChild(tile("名稱", ln.name, { wide: true }));
      if (ln.operator) g.appendChild(tile("管理者", ln.operator, { wide: true }));
      if (g.childNodes.length) sec.appendChild(g);
      var meta = isRail ? (data.railways || {}) : (data.roads || {});
      var bits = [];
      if (isRail) {
        if (meta.source) bits.push(meta.source);
        if (meta.snapshot) bits.push("OSM 資料時點 " + meta.snapshot);
        if (meta.license) bits.push("授權 " + meta.license);
        if (meta.simplification) bits.push(meta.simplification);
      } else if (ln.kind === "expressway") {
        if (meta.sourceExpressway) bits.push(meta.sourceExpressway);
        if (meta.sourceExpresswayTimestamp) bits.push("OSM 資料時點 " + meta.sourceExpresswayTimestamp);
        if (meta.license) bits.push("授權 " + meta.license);
      } else {
        if (meta.sourceNational) bits.push(meta.sourceNational);
        if (meta.sourceNationalSnapshot) bits.push("OSM 資料時點 " + meta.sourceNationalSnapshot);
        if (meta.note) bits.push(meta.note);
      }
      bits.forEach(function (b) { attachNote(b, sec); });
    }

    function fillPortPanel(pt) {
      var tier = portTier(pt);
      var head = chips([
        tier ? chip(splitQual(tier.label).main, { color: (TONES[tier.tone] || {}).ring, title: tier.label }) : null,
        regionChip(regionById[pt.region])
      ]);
      panelHeader("港口", pt.name, { color: "#123a52", icon: "port" }, head);
      var sec = openSection(null);
      var g = el("div", { class: "tiles" });
      g.appendChild(tile((PT_YEAR ? PT_YEAR + " 年" : "") + "貨運量", fmtInt(pt.rt) + " " + PT_UNIT, {
        wide: true, shares: nationalRt ? [{ frac: pt.rt / nationalRt, tag: "全國", title: "占全國 " + fmtPct(pt.rt / nationalRt) }] : []
      }));
      if (pt.teu != null) g.appendChild(tile("2024 年貨櫃", fmtInt(pt.teu) + " 萬TEU"));
      sec.appendChild(g);
      attachNote(pt.regionNote ? "歸屬：" + pt.regionNote : "", sec);
      attachNote(pt.note, sec);
      panelBody.appendChild(codeLine([pt.locode, coordText(pt.lat, pt.lon)]));
    }

    var lastPanelSel;
    function renderPanel() {
      scheduleUrlSync();
      panelBody.innerHTML = "";
      pctx = { sec: null, shown: {} };
      panel.hidden = false;
      if (!regionById[state.sel]) state.cmpPick = false;
      if (state.cmp && !compareIds()) state.cmp = null;
      var panelKey = state.sel + "|" + state.issue + "|" + state.cmp;
      if (panelKey !== lastPanelSel) {
        lastPanelSel = panelKey;
        panel.classList.remove("is-entering");
        void panel.offsetWidth;
        panel.classList.add("is-entering");
        panel.scrollTop = 0;
      }
      panel.classList.toggle("is-idle", !state.sel && !state.issue);
      closeBtn.hidden = !state.sel;
      if (!state.sel) {
        if (activeIssue()) fillIssuePanel(activeIssue());
        else fillNationalPanel();
        return;
      }
      if (String(state.sel).indexOf("res:") === 0) { fillResourcePanel(state.sel); return; }
      if (airportById[state.sel]) { fillAirportPanel(airportById[state.sel]); return; }
      if (railwayById[state.sel] || roadById[state.sel]) { fillLinePanel(railwayById[state.sel] || roadById[state.sel], !!railwayById[state.sel]); return; }
      if (compareIds()) { fillComparePanel(regionById[state.sel], regionById[state.cmp]); return; }
      if (regionById[state.sel]) { fillRegionPanel(regionById[state.sel]); return; }
      var pt = null;
      points.forEach(function (p) { if (p.id === state.sel) pt = p; });
      if (pt) { fillPortPanel(pt); return; }
      fillNationalPanel();
    }

    function buildSources() {
      var ul = el("ol", { class: "sources" });
      (Array.isArray(data.sources) ? data.sources : (data.sources && data.sources.items) || []).forEach(function (s) {
        var li = el("li");
        if (s.href) li.appendChild(el("a", { href: s.href, text: s.title }));
        else li.appendChild(document.createTextNode(s.title));
        var extra = [];
        if (s.site || s.agency) extra.push(s.site || s.agency);
        if (s.date || s.year) extra.push(s.date || s.year);
        if (s.covers) extra.push(s.covers);
        if (extra.length) li.appendChild(document.createTextNode(" — " + extra.join(" · ")));
        ul.appendChild(li);
      });
      return ul;
    }

    function viewportAspect() {
      var r = svg.getBoundingClientRect();
      if (r.width > 40 && r.height > 40) return r.width / r.height;
      return (window.innerWidth || 1200) / (window.innerHeight || 800);
    }
    /* Icons are sized in map units so they stay nearly constant on screen.
       If only the viewBox changes, they would scale with zoom; counteract that
       in the same frame as applyView, before renderMap rebuilds strokes/labels. */
    function markScreenIcon(node, x, y, k) {
      var s = k * markerScale(zoomK());
      node.setAttribute("data-screen-mark", "1");
      node.setAttribute("data-mark-x", String(x));
      node.setAttribute("data-mark-y", String(y));
      node.setAttribute("data-mark-k", String(k));
      node.setAttribute("transform", "translate(" + x + "," + y + ") scale(" + s + ")");
      return node;
    }
    function syncScreenMarks() {
      var nodes = svg.querySelectorAll("[data-screen-mark]");
      if (!nodes.length) return;
      var mf = markerScale(zoomK()), i, node, k, s;
      for (i = 0; i < nodes.length; i++) {
        node = nodes[i];
        k = parseFloat(node.getAttribute("data-mark-k"));
        if (!isFinite(k)) k = 1;
        s = k * mf;
        node.setAttribute("transform", "translate(" + node.getAttribute("data-mark-x") + "," + node.getAttribute("data-mark-y") + ") scale(" + s + ")");
      }
    }
    function applyView() {
      svg.setAttribute("viewBox", cam.x + " " + cam.y + " " + cam.w + " " + cam.h);
      syncScreenMarks();
      scheduleUrlSync();
    }
    function fitWidthForAspect(aspect) {
      var pad = 12;
      var cw = size.w + pad * 2, ch = size.h + pad * 2;
      var clear = fitClearBox();
      if (clear) {
        /* config.ui.fitClear: fit the whole map into the strip the side panels leave open. */
        cw /= clear.fx; ch /= clear.fy;
      }
      if (aspect > cw / ch) return ch * aspect;
      return cw;
    }
    /* Share of the viewport not covered by the top-left panel and the inspector/rail (wide screens only). */
    var fitClearCache = null;
    function fitClearBox() {
      if (!(cfg.ui && cfg.ui.fitClear) || typeof hudTL === "undefined" || !svg) return null;
      /* Keyed on the window size so the hot path (zoomK runs many times per frame) never forces a layout. */
      var key = global.innerWidth + "x" + global.innerHeight;
      if (fitClearCache && fitClearCache.key === key) return fitClearCache.box;
      var r = svg.getBoundingClientRect();
      if (!hudTL.isConnected || r.width < 900 || r.height < 300) { fitClearCache = { key: hudTL.isConnected ? key : "", box: null }; return null; }
      var left = hudTL.getBoundingClientRect().right - r.left + 10;
      var rightEdge = panel.getBoundingClientRect().left;
      if (rail) rightEdge = Math.min(rightEdge, rail.getBoundingClientRect().left);
      var right = r.right - rightEdge + 10;
      var box = left > 0 && right > 0 && left + right < r.width * 0.75
        ? { fx: (r.width - left - right) / r.width, fy: 1, shiftPx: (left - right) / 2, w: r.width } : null;
      fitClearCache = { key: key, box: box };
      return box;
    }
    function zoomOutPad() {
      /* Default 1.2 keeps other place packs unchanged. A place may set config.outPad (>= 1)
         so a wide map can zoom out further from the fitted view without changing fitCam. */
      var v = cfg && cfg.outPad;
      if (typeof v === "number" && isFinite(v) && v >= 1) return v;
      return OUT_PAD;
    }
    function clampCam() {
      var aspect = viewportAspect();
      cam.h = cam.w / aspect;
      var fitW = fitWidthForAspect(aspect);
      var minW = fitW / MAX_ZOOM;
      var maxW = fitW * zoomOutPad();
      if (cam.w < minW) { cam.w = minW; cam.h = cam.w / aspect; }
      if (cam.w > maxW) { cam.w = maxW; cam.h = cam.w / aspect; }
    }
    function fitCam() {
      var aspect = viewportAspect();
      cam.w = fitWidthForAspect(aspect);
      cam.h = cam.w / aspect;
      cam.x = (size.w - cam.w) / 2;
      cam.y = (size.h - cam.h) / 2;
      var clear = fitClearBox();
      if (clear) cam.x -= clear.shiftPx * cam.w / clear.w;
    }
    function clientToSvg(ev) {
      var r = svg.getBoundingClientRect();
      var s = Math.min(r.width / cam.w, r.height / cam.h);
      var ox = r.left + (r.width - cam.w * s) / 2;
      var oy = r.top + (r.height - cam.h * s) / 2;
      return { x: (ev.clientX - ox) / s + cam.x, y: (ev.clientY - oy) / s + cam.y };
    }
    function svgToClient(x, y) {
      var r = svg.getBoundingClientRect();
      var s = Math.min(r.width / cam.w, r.height / cam.h);
      var ox = r.left + (r.width - cam.w * s) / 2;
      var oy = r.top + (r.height - cam.h * s) / 2;
      return { clientX: ox + (x - cam.x) * s, clientY: oy + (y - cam.y) * s };
    }
    function zoomCam(svgX, svgY, factor) {
      var oldW = cam.w, oldH = cam.h, oldX = cam.x, oldY = cam.y;
      cam.w = oldW * factor;
      clampCam();
      cam.x = svgX - (svgX - oldX) * (cam.w / oldW);
      cam.y = svgY - (svgY - oldY) * (cam.h / oldH);
      applyView();
    }
    function zoomAt(svgX, svgY, factor) {
      zoomCam(svgX, svgY, factor);
      /* Wheel/trackpad can fire many events per frame. Update the viewBox now;
         rebuild zoom-dependent strokes and labels at most once per frame. */
      scheduleRenderMap();
    }
    function focusOn(x, y, scale) {
      var aspect = viewportAspect();
      var fitW = fitWidthForAspect(aspect);
      cam.w = fitW / (scale || 3);
      cam.h = cam.w / aspect;
      clampCam();
      cam.x = x - cam.w / 2;
      cam.y = y - cam.h / 2;
      applyView();
    }
    function applyQueryCamera() {
      var at = String((query.get && query.get("at")) || "").split(",").map(parseFloat);
      if (at.length === 3 && at.every(isFinite) && at[2] > 0) {
        var xy = project(at[0], at[1], proj);
        focusOn(xy[0], xy[1], at[2]);
        return;
      }
      var focus = query.get && query.get("focus");
      var scale = parseFloat(query.get && query.get("scale"));
      if (focus) {
        var loc = null;
        points.forEach(function (p) { if (p.id === focus) loc = project(p.lon, p.lat, proj); });
        airports.forEach(function (p) { if (p.id === focus) loc = project(p.lon, p.lat, proj); });
        regions.forEach(function (r) { if (r.id === focus) loc = project(r.lon, r.lat, proj); });
        if (loc) { focusOn(loc[0], loc[1], isFinite(scale) && scale > 0 ? scale : 3.5); return; }
      }
      if (isFinite(scale) && scale > 1) { focusOn(size.w / 2, size.h / 2, scale); return; }
      fitCam();
      applyView();
    }

    /* Address bar follows the view, so a copied link reopens the same mode, selection, comparison and camera.
       Keys this engine does not manage (e.g. hover) are left alone. */
    var urlReady = false, urlTimer = 0;
    var skinInUrl = !!(query.get && query.get("skin"));
    var URL_KEYS = ["mode", "issue", "color", "mat", "on", "off", "sel", "cmp", "rank", "at", "focus", "scale", "brief", "src", "skin", "year", "chg"];
    function scheduleUrlSync() {
      if (!urlReady || !global.history || typeof global.history.replaceState !== "function") return;
      if (urlTimer) return;
      urlTimer = setTimeout(function () { urlTimer = 0; syncUrl(); }, URL_SYNC_MS);
    }
    function viewParam() {
      var z = fitWidthForAspect(viewportAspect()) / cam.w;
      var cx = cam.x + cam.w / 2, cy = cam.y + cam.h / 2;
      if (Math.abs(z - 1) < 0.03 && Math.abs(cx - size.w / 2) < size.w * 0.01 && Math.abs(cy - size.h / 2) < size.h * 0.01) return null;
      var ll = unproject(cx, cy);
      return ll[0].toFixed(3) + "," + ll[1].toFixed(3) + "," + z.toFixed(2);
    }
    function syncUrl() {
      var p;
      try { p = new URLSearchParams(location.search); } catch (e) { return; }
      URL_KEYS.forEach(function (k) { p.delete(k); });
      var it = activeIssue(), md = modeById[state.mode] || {};
      var baseLayers = (it ? it.layers : md.layers) || [];
      var baseColor = (it && it.colorView) || md.colorView;
      if (state.mode !== modes[0].id) p.set("mode", state.mode);
      if (it) p.set("issue", it.id);
      if (state.colorView && state.colorView !== baseColor) p.set("color", state.colorView);
      var on = layerIds.filter(function (k) { return state[k] && baseLayers.indexOf(k) < 0; });
      var off = layerIds.filter(function (k) { return !state[k] && baseLayers.indexOf(k) >= 0; });
      if (on.length) p.set("on", on.join(","));
      if (off.length) p.set("off", off.join(","));
      if (state.sel) p.set("sel", state.sel);
      if (compareIds()) p.set("cmp", state.cmp);
      if (!state.sel && state.rankMetric) p.set("rank", state.rankMetric);
      if (state.year != null) p.set("year", String(state.year));
      if (state.delta) p.set("chg", "1");
      var at = viewParam();
      if (at) p.set("at", at);
      if (state.briefOpen) p.set("brief", "1");
      if (state.srcOpen) p.set("src", "1");
      if (skinInUrl) p.set("skin", state.skin);
      var qs = p.toString().replace(/%2C/gi, ",").replace(/%3A/gi, ":");
      var next = location.pathname + (qs ? "?" + qs : "") + location.hash;
      if (next === location.pathname + location.search + location.hash) return;
      try { global.history.replaceState(global.history.state, "", next); } catch (e) {}
    }

    function showStickyHover() {
      var id = query.get && query.get("hover");
      if (!id) return;
      var kind = "port";
      if (regionById[id]) kind = "region";
      else if (airportById[id]) kind = "airport";
      else if (railwayById[id]) kind = "railway";
      else if (roadById[id]) kind = "road";
      else if (String(id).indexOf("res:") === 0) kind = "resource";
      var loc = null;
      if (kind === "region") loc = project(regionById[id].lon, regionById[id].lat, proj);
      points.forEach(function (p) { if (p.id === id) loc = project(p.lon, p.lat, proj); });
      airports.forEach(function (p) { if (p.id === id) loc = project(p.lon, p.lat, proj); });
      if ((kind === "railway" || kind === "road") && (railwayById[id] || roadById[id])) {
        var ln = railwayById[id] || roadById[id];
        if (ln.coords && ln.coords.length) {
          var mid = ln.coords[Math.floor(ln.coords.length / 2)];
          loc = project(mid[0], mid[1], proj);
        }
      }
      if (!loc) return;
      var ev = svgToClient(loc[0], loc[1]);
      setHover(kind, id, ev);
    }

    mapRoot.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      stopFly();
      var p = clientToSvg(ev);
      ix.wheel = true;
      beginInteraction();
      zoomCam(p.x, p.y, Math.exp(ev.deltaY * 0.0015));
      /* A cheap map keeps rebuilding every frame; a heavy one shows the baked lines and
         rebuilds strokes and labels once the wheel settles. */
      /* Atlas pages (camera "fly") always wait for the wheel to settle: few paths, but long coasts with glow and masks. */
      if (lastRenderMs < 16 && !bake.items.length && !FLY) scheduleRenderMap();
      clearTimeout(ix.wheelTimer);
      ix.wheelTimer = setTimeout(function () { ix.wheel = false; endInteraction(); }, WHEEL_SETTLE_MS);
    }, { passive: false });

    mapRoot.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0) return;
      stopFly();
      drag.on = true; drag.moved = false; drag.lx = ev.clientX; drag.ly = ev.clientY; drag.id = ev.pointerId;
      drag.rect = svg.getBoundingClientRect();
    });
    mapRoot.addEventListener("pointermove", function (ev) {
      if (!drag.on) return;
      var dx = ev.clientX - drag.lx, dy = ev.clientY - drag.ly;
      if (!drag.moved && dx * dx + dy * dy < 25) return;
      if (!drag.moved) {
        drag.moved = true;
        mapRoot.classList.add("svg-grabbing");
        try { mapRoot.setPointerCapture(ev.pointerId); } catch (e) {}
        ix.drag = true;
        beginInteraction();
      }
      hideTip();
      var r = drag.rect || svg.getBoundingClientRect();
      var s = Math.min(r.width / cam.w, r.height / cam.h);
      cam.x -= dx / s; cam.y -= dy / s;
      drag.lx = ev.clientX; drag.ly = ev.clientY;
      applyView();
    });
    function endDrag(ev) {
      if (!drag.on) return;
      drag.on = false;
      mapRoot.classList.remove("svg-grabbing");
      if (ev && drag.id != null) { try { mapRoot.releasePointerCapture(drag.id); } catch (e) {} }
      drag.id = null;
      drag.rect = null;
      /* Pan only moves the viewBox; zoom-dependent strokes are unchanged, so do not rebuild the tree. */
      if (ix.drag) { ix.drag = false; endInteraction(); }
    }
    mapRoot.addEventListener("pointerup", endDrag);
    mapRoot.addEventListener("pointercancel", endDrag);
    mapRoot.addEventListener("click", function () {
      if (drag.moved) { drag.moved = false; return; }
      if (state.cmpPick) { startPick(false); return; }
      state.sel = null;
      state.peek = null;
      renderMap();
      renderPanel();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if (skinMenu && !skinMenu.hidden) { openSkinMenu(false); ev.preventDefault(); return; }
        if (state.srcOpen) { openModal(false); ev.preventDefault(); return; }
        if (state.cmpPick) { startPick(false); return; }
        if (compareIds()) { setCompare(null); return; }
        if (state.sel || state.peek) { state.sel = null; state.peek = null; renderMap(); renderPanel(); }
      }
    });
    window.addEventListener("resize", function () {
      var cx = cam.x + cam.w / 2, cy = cam.y + cam.h / 2;
      cam.h = cam.w / viewportAspect();
      clampCam();
      cam.x = cx - cam.w / 2; cam.y = cy - cam.h / 2;
      applyView();
      renderMap();
    });

    renderSeg();
    renderLegend();
    renderMap();
    renderPanel();
    syncBrief();
    openModal(!!state.srcOpen);
    applyQueryCamera();
    requestAnimationFrame(function () {
      if (!(query.get && (query.get("focus") || query.get("scale") || query.get("at")))) {
        fitCam();
        applyView();
        renderMap();
      } else {
        applyQueryCamera();
        renderMap();
      }
      atlasArrive();
      /* Loading screen (#mk-boot, see js/boot.js): fade it out once the first frame is drawn. */
      var bootEl = document.getElementById("mk-boot");
      if (bootEl) {
        requestAnimationFrame(function () { bootEl.classList.add("is-done"); });
        setTimeout(function () { if (bootEl.parentNode) bootEl.parentNode.removeChild(bootEl); }, 900);
      }
      showStickyHover();
      urlReady = true;
      scheduleUrlSync();
    });
  }

  global.MapKit = { boot: boot, project: project, viewSize: viewSize };
})(window);
