/* 指標定義、色階、檔案卡。 */
window.MapKitPlace = window.MapKitPlace || {};
(function () {
  var P = window.MapKitPlace;
  function num(v) {
    if (v == null || v !== v) return "—";
    return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function num1(v) {
    if (v == null || v !== v) return "—";
    return (Math.round(v * 10) / 10).toLocaleString("en-US", { maximumFractionDigits: 1 });
  }
  function num2(v) {
    if (v == null || v !== v) return "—";
    return (Math.round(v * 100) / 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
  }
  function pct(v) {
    if (v == null || v !== v) return "—";
    return (Math.round(v * 10) / 10).toFixed(1) + "%";
  }
  function tonne(v) {
    if (v == null || v !== v) return "—";
    if (v === 0) return "0";
    return num(v) + " 公噸";
  }
  function kzBn(v) {
    if (v == null || v !== v) return "—";
    return num2(v) + " 十億 Kz";
  }
  function kzTh(v) {
    if (v == null || v !== v) return "—";
    return num1(v) + " 千 Kz";
  }
  var nat = {"pop": 36604681, "popRegionsSum": 36604681, "popResidual": 0, "areaKm2": 1246700, "areaRegionsSum": 1244652.2, "areaNote": "全國陸域常見值 1,246,700 km²（世界銀行／慣用）；省面積為 Natural Earth 等積參考，加總與全國欄不同屬口徑差，不攤省。", "grdp": 104011.088, "grdpRegionsSum": 104011.088, "grdpResidual": 0.0, "gdpPerCapita": 2841.5, "agroVab": 22417.166, "portsCargo": 18141901.67, "portsLuanda": 16637827.67, "portsLobito": 1504074.0, "portsNote": "色階僅含已核對全年公噸的羅安達港與洛比托港。卡賓達／索約／納米貝等港無同口徑全年表，省記 0；ARCCLA 認證進口季報與石油碼頭殘差只寫摘要，不攤省。", "gdpNote": "INE PIB Provincial 2015–2024（2026-02）當期價，單位十億寬扎（Mil Milhões de Kz）。建制為 Lei 18/16 之 18 省；不把數字拆給 Lei 14/24 新省。世界地圖 WDI 美元 GDP 不作為本包色階。", "popNote": "人口為 RGPH 2024 常住（2024-09-19）36,604,681；21 省刊布值已加總回 18 省（羅安達含 Ícolo e Bengo；莫希科含 Moxico Leste；寬多－庫邦戈含 Cuando+Cubango）。人均 PIB 用 INE Q5 官方分母，與普查加總口徑不同。"};
  var items = [
    {
      id: "pop", label: "人口", group: "人口", btnIcon: "btn-layer-pop",
      format: num, ramp: ["#e8eef6", "#b8cce0", "#7a9fbf", "#4a6f94", "#2a4468"],
      year: 2024, quality: "official", classes: 5,
      legend: "INE RGPH 2024 常住（2024-09-19）。刊布為 21 省，本圖加總回 18 省（帳戶建制）。省加總差額 0。",
      values: {"BGO": 716335, "BGU": 2597638, "BIE": 2264874, "CAB": 903370, "CCU": 709217, "CNO": 659097, "CUS": 2327981, "CNN": 1806417, "HUA": 2691902, "HUI": 3302866, "LUA": 10188967, "LNO": 1742217, "LSU": 893936, "MAL": 1298250, "MOX": 985327, "NAM": 815708, "UIG": 2017921, "ZAI": 682658},
      total: nat.pop, qtyLabel: "人口", shareLabel: "占全國"
    },
    {
      id: "density", label: "人口密度", group: "人口",
      format: function (v) { return v == null ? "—" : num1(v) + " 人/km²"; },
      ramp: ["#f3efe6", "#d9cbb0", "#b89a6c", "#8a6a3c", "#4a371c"],
      year: 2024, quality: "estimate", classes: 5,
      legend: "本圖用人口÷Natural Earth 等積參考面積；不是年報已刊密度欄。",
      values: {"BGO": 21.1, "BGU": 65.4, "BIE": 31.4, "CAB": 134.8, "CCU": 3.6, "CNO": 27.8, "CUS": 42.1, "CNN": 23.5, "HUA": 81.3, "HUI": 41.9, "LUA": 3635.7, "LNO": 16.5, "LSU": 11.5, "MAL": 15.2, "MOX": 4.9, "NAM": 14.1, "UIG": 32.5, "ZAI": 18.8}
    },
    {
      id: "areaKm2", label: "面積", group: "人口",
      format: function (v) { return v == null ? "—" : num1(v) + " km²"; },
      ramp: ["#eef2ea", "#cfd9c4", "#9aaf84", "#6a8254", "#3e5230"],
      year: 2022, quality: "estimate", classes: 5,
      legend: "Natural Earth 10m 幾何等積參考（km²）。全國陸域摘要用慣用 1,246,700 km²；差額不攤省。",
      values: {"BGO": 33991.6, "BGU": 39715.4, "BIE": 72138.3, "CAB": 6701.7, "CCU": 197794.4, "CNO": 23730.1, "CUS": 55248.4, "CNN": 77029.4, "HUA": 33129.6, "HUI": 78767.1, "LUA": 2802.5, "LNO": 105281.7, "LSU": 77679.0, "MAL": 85140.4, "MOX": 199093.4, "NAM": 58005.1, "UIG": 62069.6, "ZAI": 36334.5},
      total: nat.areaKm2, qtyLabel: "全國陸域（慣用）", shareLabel: "—"
    },
    {
      id: "grdp", label: "地區 GDP", group: "經濟", btnIcon: "btn-layer-economy",
      format: kzBn, ramp: ["#eef6f2", "#bfe0d0", "#7fb89a", "#3e8f6a", "#1a5a40"],
      year: 2024, quality: "official", classes: 5,
      legend: "INE PIB Provincial 2024 當期價（Mil Milhões de Kwanzas＝十億寬扎）。18 省加總＝全國 104,011.09。建制 Lei 18/16。",
      values: {"BGO": 2249.447, "BGU": 7832.657, "BIE": 2961.753, "CAB": 5193.856, "CCU": 630.789, "CNO": 2363.218, "CUS": 4615.757, "CNN": 831.511, "HUA": 3567.66, "HUI": 3269.389, "LUA": 32289.425, "LNO": 2298.713, "LSU": 3089.028, "MAL": 4357.984, "MOX": 2732.118, "NAM": 1263.378, "UIG": 6046.64, "ZAI": 18417.765},
      total: nat.grdp, qtyLabel: "地區 GDP", shareLabel: "占全國"
    },
    {
      id: "gdpPerCapita", label: "人均 GDP", group: "經濟",
      format: kzTh, ramp: ["#f6f0e8", "#e0d0b8", "#c4a078", "#8f6a3e", "#5a3e1a"],
      year: 2024, quality: "official", classes: 5,
      legend: "INE Quadro 5：PIB per Capita 2024 當期價（Milhares de kz＝千寬扎）。分母為帳戶口徑，不是本圖普查加總。",
      values: {"BGO": 3140.2, "BGU": 3015.3, "BIE": 1307.7, "CAB": 5749.4, "CCU": 889.4, "CNO": 3585.5, "CUS": 1982.7, "CNN": 460.3, "HUA": 1325.3, "HUI": 989.9, "LUA": 3169.1, "LNO": 1319.4, "LSU": 3455.5, "MAL": 3356.8, "MOX": 2772.8, "NAM": 1548.8, "UIG": 2996.5, "ZAI": 26979.5}
    },
    {
      id: "goods", label: "工業占 VAB", group: "產業", btnIcon: "btn-layer-industry",
      format: pct, ramp: ["#F3E5D8", "#E0C4A8", "#C48A58", "#A86A3C", "#6B3E1E"],
      year: 2024, quality: "official", classes: 5,
      legend: "INE Q6：工業／（農牧漁＋工業＋服務）占省級 VAB。石油產區（扎伊爾、卡賓達）工業比重高。",
      values: {"BGO": 24.79, "BGU": 16.42, "BIE": 6.46, "CAB": 64.93, "CCU": 30.77, "CNO": 12.88, "CUS": 10.13, "CNN": 45.62, "HUA": 8.39, "HUI": 14.76, "LUA": 22.1, "LNO": 14.81, "LSU": 42.21, "MAL": 7.4, "MOX": 10.67, "NAM": 30.77, "UIG": 5.38, "ZAI": 95.51}
    },
    {
      id: "agroVab", label: "農牧漁 VAB", group: "農糧",
      format: kzBn, ramp: ["#e8f3ea", "#c5e0c8", "#88c090", "#3e8f4a", "#1a5a24"],
      year: 2024, quality: "official", classes: 5,
      legend: "INE Q6 農牧漁（Agropecuária）當期價，改以十億寬扎著色。不是糧食公噸；省級穀物公噸表本版未取得。",
      values: {"BGO": 1029.456, "BGU": 1598.387, "BIE": 1455.154, "CAB": 749.159, "CCU": 140.482, "CNO": 1016.247, "CUS": 2574.293, "CNN": 61.191, "HUA": 1373.618, "HUI": 969.712, "LUA": 1145.077, "LNO": 1019.185, "LSU": 1055.511, "MAL": 2488.529, "MOX": 1443.069, "NAM": 319.23, "UIG": 3578.79, "ZAI": 400.076},
      total: nat.agroVab, qtyLabel: "農牧漁 VAB", shareLabel: "占加總"
    },
    {
      id: "portsCargo", label: "港口貨運", group: "物流", btnIcon: "btn-layer-ports",
      format: tonne, ramp: ["#e6eef6", "#b4cce0", "#6f9ab8", "#3f6f90", "#1f4460"],
      year: 2024, quality: "official", classes: 5,
      legend: "已列全年公噸：羅安達港 16,637,828；洛比托港 1,504,074。無已列港的省記 0。卡賓達／索約／納米貝等全年可比公噸待補，不攤。",
      values: {"BGO": 0.0, "BGU": 1504074.0, "BIE": 0.0, "CAB": 0.0, "CCU": 0.0, "CNO": 0.0, "CUS": 0.0, "CNN": 0.0, "HUA": 0.0, "HUI": 0.0, "LUA": 16637827.67, "LNO": 0.0, "LSU": 0.0, "MAL": 0.0, "MOX": 0.0, "NAM": 0.0, "UIG": 0.0, "ZAI": 0.0},
      total: nat.portsCargo, qtyLabel: "已列港合計", shareLabel: "占已列"
    }
  ];

  P.metrics = {
    items: items,
    classes: 5,
    tooltip: ["pop", "grdp", "gdpPerCapita", "goods", "agroVab", "portsCargo"],
    compare: ["pop", "grdp", "gdpPerCapita", "goods", "agroVab", "portsCargo"],
    panel: {
      region: [
        { type: "stats", rows: [
          { label: "人口（2024）", metric: "pop" },
          { label: "密度", metric: "density" },
          { label: "面積（參考）", metric: "areaKm2" },
          { label: "地區 GDP（2024）", metric: "grdp" },
          { label: "人均 GDP", metric: "gdpPerCapita" },
          { label: "工業占 VAB", metric: "goods" },
          { label: "農牧漁 VAB", metric: "agroVab" },
          { label: "港口貨運", metric: "portsCargo" }
        ]},
        { type: "note", text: "建制為 18 省（INE 帳戶）。卡賓達飛地真實座標。未列港全年公噸的省港口為 0。" }
      ],
      national: [
        { type: "ranking", title: "排行榜", metrics: ["pop", "grdp", "gdpPerCapita", "goods", "agroVab", "portsCargo"], top: 5,
          labels: { grdp: "GDP", gdpPerCapita: "人均", goods: "工業", agroVab: "農牧漁", portsCargo: "港口" } },
        { type: "kv", title: "全國摘要", rows: [
          { label: "人口（RGPH 2024）", field: "pop" },
          { label: "地區 GDP 合計", field: "grdp" },
          { label: "人均 GDP（INE）", field: "gdpPerCapita" },
          { label: "已列港貨運", field: "portsCargo" },
          { label: "陸域（慣用）", field: "areaKm2" }
        ]},
        { type: "note", text: "GDP 單位十億寬扎。人口已加總回 18 省，差額 0。石油／未列港殘差見限制說明，不按人口分攤。世界地圖 WDI 美元 GDP 不作本包色階。" }
      ]
    },
    nationalFormats: {
      pop: num, grdp: kzBn, gdpPerCapita: kzTh, portsCargo: tonne, areaKm2: function (v) { return num(v) + " km²"; }
    }
  };
})();
