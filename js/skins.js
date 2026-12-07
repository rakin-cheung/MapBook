/* Map kit visual skins. Loaded before js/map-kit.js; the engine shows a picker when this file is present.
   Each skin overrides keys of the engine's built-in CK3 look (see CK3_SKIN in map-kit.js); panel styling lives in css/skins.css
   under `.skin-<id>`. Skins only change presentation: data classes, legend order and values never change.

   Keys (all optional):
     label, desc, swatch[3]           picker text and colour chips
     land, sea, seaDeep, seaShallow   base land fill, sea centre / edge, coastal glow
     seaGlow, seaGlowAmt              tint mixed into the sea centre
     seaMid                           gradient offset (0–1) where `sea` gives way to `seaDeep`; lower = deeper offshore
     seaTex[rgb], seaNoise, seaContrast, seaTexOp     procedural sea texture
     paperTint[rgb], paperNoise, paperContrast, paperOp  procedural paper over land
     waves {kind: ck3|hand|none, color, op}
     grid {color, op, w}              graticule
     glow [[width, opacity] x3]       blurred coastal glow strokes (colour = seaShallow)
     rings {color, ops[3]}            offshore water lines
     coastHi {color, op, w}, coastLine {color, w, op}
     regionStroke {color, op, w}, bevel (bool)
     sel, hover                       selection and hover colours
     tones {gateway, regional, local, airGateway, airLocal}  facility rings {ring, inner, disc, ringW}
     tone {sat, light, mix, mixAmt}   treatment applied to every data fill (hue and class order kept)
     seqRamp [colours]                repaint numeric metrics on this ramp (low → high); categories use catTone || tone
     catTone {…}                      like tone, for categorical metrics only
     bloom {blur, op}                 blurred, screened copy of the fills (light glow)
     zones [colours]                  overview fills, neighbours get different colours
     deco ["neatline", "ships"]       map ornaments (not data)
     relief (false = hide the place's shaded-relief image), toneLegend (legend sentence explaining facility rings)
     margin, ink, seal                neatline colours
*/
window.MapKitSkins = {
  items: [
    {
      id: "atlas",
      label: "測繪年鑑",
      desc: "民國測繪圖集 × 日本統計地圖：米黃舊紙、圖廓、測繪印",
      swatch: ["#e4e3d4", "#f6f0e1", "#b3261e"],
      land: "#f7f2e5", sea: "#e3e4d6", seaDeep: "#d9d8c6", seaShallow: "#c9d2cc",
      seaGlow: "#eeeee2", seaGlowAmt: 0.5,
      seaTex: [120, 100, 70], seaNoise: [[6, 0.4], [24, 0.3], [128, 0.3]], seaContrast: 1.6, seaTexOp: 0.16,
      paperTint: [120, 88, 46], paperNoise: [[5, 0.3], [18, 0.3], [128, 0.4]], paperContrast: 1.5, paperOp: 0.22,
      waves: { kind: "none" },
      grid: { color: "#5b4c3a", op: 0.28, w: 0.45 },
      glow: [],
      rings: { color: "#4f6f7c", ops: [0.62, 0.42, 0.24] },
      coastHi: { op: 0 },
      coastLine: { color: "#2e2720", w: 0.95, op: 0.95 },
      regionStroke: { color: "#4a3e30", op: 0.75, w: 0.5 },
      bevel: false,
      sel: "#b3261e", hover: "#7a1a12",
      tones: {
        gateway: { ring: "#b3261e", inner: "#2e2720", disc: "#fbf6ea", ringW: 0.09 },
        /* atlas keeps the red / blue / grey meaning, so the default legend sentence still applies */
        regional: { ring: "#2f4f68", inner: "#8fa7b6", disc: "#f4f1e8" },
        local: { ring: "#6a6255", inner: "#b3a892", disc: "#efe9dc", ringW: 0.06 }
      },
      tone: { sat: 0.7, mix: "#f6f0e1", mixAmt: 0.12 },
      zones: ["#f7f2e5", "#efe6d1", "#f3ebd8", "#e9dfc8"],
      deco: ["neatline"],
      margin: "#ece3cb", ink: "#2e2720", seal: "#b3261e"
    },
    {
      id: "vice",
      label: "霓虹海岸",
      desc: "亮青海水、白砂淺灘、粉紅港點，外海壓深",
      swatch: ["#0a4f78", "#19b9cf", "#ff3d9a"],
      land: "#f2ece2", sea: "#12a9c6", seaDeep: "#021a36", seaShallow: "#73f0e2", seaMid: 0.3,
      seaGlow: "#5fe3ea", seaGlowAmt: 0.32,
      seaTex: [255, 255, 255], seaNoise: [[3, 0.5], [9, 0.3], [48, 0.2]], seaContrast: 1.8, seaTexOp: 0.08,
      paperTint: [70, 40, 70], paperOp: 0.1,
      waves: { kind: "ck3", color: "#eaffff", op: 0.16 },
      grid: { color: "#c8f6ff", op: 0.07, w: 0.6 },
      glow: [[30, 0.22], [16, 0.32], [7, 0.55]],
      rings: { color: "#d9fff6", ops: [0.7, 0.4, 0.2] },
      coastHi: { color: "#fff4dc", op: 0.95, w: 2.6 },
      coastLine: { color: "#0a3a4c", w: 1.0, op: 0.7 },
      regionStroke: { color: "#ffffff", op: 0.9, w: 1.0 },
      bevel: false,
      sel: "#ff3d9a", hover: "#ffd1e8",
      tones: {
        gateway: { ring: "#ff2d8a", inner: "#ffd166", disc: "#fff0f7", ringW: 0.11 },
        regional: { ring: "#ff6fb5", inner: "#ffc2df", disc: "#fff6fa" },
        local: { ring: "#b06d9a", inner: "#e9c6dc", disc: "#f8f0f5", ringW: 0.06 },
        airGateway: { ring: "#1a8fb8", inner: "#9bf0ff", disc: "#effcff", ringW: 0.1 },
        airLocal: { ring: "#6d7f8a", inner: "#cbd8de", disc: "#f2f6f7", ringW: 0.06 }
      },
      tone: { sat: 1.22, light: 0.03 },
      toneLegend: "港口外框：桃紅為國家門戶，粉紅為區域，灰紫為地方；機場藍框為國際、灰框為國內。",
      zones: ["#f4eee4", "#efe3d8", "#e8efe4", "#f2e6ea"],
      deco: []
    },
    {
      id: "hyrule",
      label: "水彩石板",
      desc: "水彩淡海、鼠尾草與沙色分區、石板面板",
      swatch: ["#86b3b4", "#c9d1a8", "#e8a33a"],
      land: "#e2dab8", sea: "#8fbdbc", seaDeep: "#5f8e98", seaShallow: "#d3e8d8",
      seaGlow: "#c2ded4", seaGlowAmt: 0.4,
      seaTex: [40, 84, 92], seaNoise: [[2, 0.45], [5, 0.35], [14, 0.2]], seaContrast: 2.4, seaTexOp: 0.2,
      paperTint: [86, 74, 40], paperNoise: [[3, 0.4], [8, 0.3], [40, 0.3]], paperContrast: 2.0, paperOp: 0.36,
      waves: { kind: "none" },
      grid: { color: "#f3f1de", op: 0.1, w: 0.6 },
      glow: [[24, 0.18], [12, 0.24], [5, 0.34]],
      rings: { color: "#f4f5e6", ops: [0.42, 0.24, 0.12] },
      coastHi: { color: "#f6eed2", op: 0.6, w: 2.4 },
      coastLine: { color: "#4b5848", w: 1.0, op: 0.7 },
      regionStroke: { color: "#5d6350", op: 0.55, w: 0.8 },
      bevel: true,
      sel: "#f0a832", hover: "#fff4d6",
      tones: {
        gateway: { ring: "#e0922a", inner: "#ffd27a", disc: "#f7f0da", ringW: 0.1 },
        regional: { ring: "#c98a3a", inner: "#f0cf94", disc: "#f3efdc" },
        local: { ring: "#9b8a62", inner: "#d4c79e", disc: "#ebe6d2", ringW: 0.06 },
        airGateway: { ring: "#3f5f63", inner: "#9fc3bf", disc: "#eef0e3", ringW: 0.1 },
        airLocal: { ring: "#6f766a", inner: "#bcc2b2", disc: "#e8e8dc", ringW: 0.06 }
      },
      tone: { sat: 0.62, mix: "#e9e1c2", mixAmt: 0.2 },
      toneLegend: "港口外框：琥珀為國家門戶，淺琥珀為區域，褐灰為地方；機場石板青為國際、灰框為國內。",
      zones: ["#c9d1a8", "#e3d7ae", "#b6c59b", "#d9c99c", "#d0d8b6"],
      deco: []
    },
    {
      id: "civ",
      label: "寶石陶土",
      desc: "寶石綠與陶土填色、手繪海、木石橫幅帶青金；帆船只是裝飾",
      swatch: ["#2a7aa0", "#6fae8c", "#d0885a"],
      land: "#ead8aa", sea: "#2c82a6", seaDeep: "#103a5a", seaShallow: "#78cdca",
      seaGlow: "#5fbac8", seaGlowAmt: 0.28,
      seaTex: [220, 240, 240], seaNoise: [[3, 0.5], [7, 0.3], [40, 0.2]], seaContrast: 2.0, seaTexOp: 0.12,
      paperTint: [110, 70, 30], paperOp: 0.3,
      waves: { kind: "hand", color: "#e8f8f2", op: 0.42 },
      grid: { color: "#d8eef0", op: 0.05, w: 0.6 },
      glow: [[26, 0.2], [14, 0.28], [6, 0.42]],
      rings: { color: "#c4f0e6", ops: [0.55, 0.3, 0.14] },
      coastHi: { color: "#f6e3b0", op: 0.75, w: 3.0 },
      coastLine: { color: "#3b2414", w: 1.6, op: 0.95 },
      regionStroke: { color: "#4a2a14", op: 0.85, w: 1.1 },
      bevel: true,
      sel: "#ffd24a", hover: "#fff1c0",
      tones: {
        gateway: { ring: "#1f4e8c", inner: "#e6c15a", disc: "#f7ecd0", ringW: 0.11 },
        regional: { ring: "#2f7d5b", inner: "#a8d8b8", disc: "#eef3e4" },
        local: { ring: "#8a5a34", inner: "#d9a77a", disc: "#efe0c8", ringW: 0.06 }
      },
      tone: { sat: 1.22, light: 0.02 },
      toneLegend: "外框顏色＝重要度：青金為國家門戶，翠綠為區域，陶土為地方。",
      zones: ["#6fae8c", "#d4895a", "#9cc98a", "#c46f48", "#7fbfa0", "#e0a46e"],
      deco: ["ships"]
    },
    {
      id: "night",
      label: "衛星夜景",
      desc: "近黑海面、都會暖金燈火；數值越高越亮，港口是沿岸燈",
      swatch: ["#05080d", "#7a5520", "#ffd77a"],
      land: "#15161a", sea: "#070a10", seaDeep: "#020305", seaShallow: "#1b2433", seaMid: 0.5,
      seaGlow: "#0e1520", seaGlowAmt: 0.5,
      seaTex: [120, 140, 170], seaNoise: [[3, 0.5], [9, 0.3], [64, 0.2]], seaContrast: 1.6, seaTexOp: 0.05,
      paperTint: [0, 0, 0], paperNoise: [[8, 0.3], [40, 0.3], [128, 0.4]], paperContrast: 1.8, paperOp: 0.22,
      waves: { kind: "none" },
      grid: { color: "#6f86a8", op: 0.06, w: 0.5 },
      glow: [[22, 0.18], [10, 0.22], [4, 0.3]],
      rings: { color: "#3a4c66", ops: [0.22, 0.1, 0.05] },
      coastHi: { color: "#d9a441", op: 0.22, w: 1.6 },
      coastLine: { color: "#000000", w: 1.0, op: 0.7 },
      regionStroke: { color: "#000000", op: 0.55, w: 0.6 },
      bevel: false,
      sel: "#ffe08a", hover: "#ffd27a",
      tones: {
        gateway: { ring: "#ffc65a", inner: "#fff1c4", disc: "#ffe9b0", ringW: 0.11 },
        regional: { ring: "#d9a441", inner: "#f3d48a", disc: "#f0d79a" },
        local: { ring: "#8a7448", inner: "#b89c62", disc: "#b9a275", ringW: 0.06 }
      },
      seqRamp: ["#1c1a16", "#3e3019", "#7c5621", "#d39a3a", "#ffe7a6"],
      catTone: { sat: 0.85, light: -0.35 },
      zones: ["#17181c", "#1b1c20", "#191a1e"],
      bloom: { blur: 5, op: 0.55 },
      toneLegend: "燈越亮＝越重要：亮金為國家門戶，暗金為區域，昏黃為地方。",
      deco: []
    },
    {
      id: "clean",
      label: "簡約資訊",
      desc: "淺色底、白色界線、原始數據色，不加紋理與裝飾",
      swatch: ["#e9eef2", "#f4f4f2", "#2563eb"],
      land: "#efefec", sea: "#e6ecf0", seaDeep: "#dfe6eb", seaShallow: "#e6ecf0", seaMid: 0.7,
      seaGlow: "#eef2f5", seaGlowAmt: 0.5,
      seaTexOp: 0, paperOp: 0,
      waves: { kind: "none" },
      grid: { color: "#9aa6b2", op: 0.18, w: 0.5 },
      glow: [],
      rings: { color: "#ffffff", ops: [0, 0, 0] },
      coastHi: { op: 0 },
      coastLine: { color: "#8b96a0", w: 0.8, op: 0.9 },
      regionStroke: { color: "#ffffff", op: 1, w: 1.0 },
      bevel: false,
      sel: "#111827", hover: "#111827",
      tones: {
        gateway: { ring: "#1f2937", inner: "#9ca3af", disc: "#ffffff", ringW: 0.1 },
        regional: { ring: "#4b5563", inner: "#d1d5db", disc: "#ffffff" },
        local: { ring: "#9ca3af", inner: "#e5e7eb", disc: "#ffffff", ringW: 0.06 }
      },
      toneLegend: "外框深淺＝重要度：黑框為國家門戶，深灰為區域，淺灰為地方。",
      tone: null,
      zones: null,
      relief: false,
      deco: []
    }
  ]
};
