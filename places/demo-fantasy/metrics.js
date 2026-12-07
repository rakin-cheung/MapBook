/* 指標：控制勢力、區域機能（類別型，原著設定）與城牆半徑、環帶面積（數值型，依官方半徑）。不編造分區人口或經濟數字。 */
(function (P) {
  "use strict";
  P.metrics = {
    regionNoun: "牆區",
    tooltip: ["faction", "radius_km"],
    items: [
      {
        id: "faction", label: "控制勢力", group: "勢力",
        quality: "canon",
        legend: "845 年瑪利亞之牆陷落後控制勢力（原著設定）",
        categories: [
          { id: "royal", label: "王政・憲兵團", color: "#5e3c7a" },
          { id: "garrison", label: "駐屯兵團防線", color: "#8c6d3b" },
          { id: "fallen", label: "巨人淪陷區", color: "#a83a2a" },
          { id: "wild", label: "牆外巨人領域", color: "#556158" }
        ],
        values: {
          "sina": "royal",
          "rose": "garrison",
          "maria": "fallen",
          "outside": "wild"
        }
      },
      {
        id: "role", label: "區域機能", group: "地理與社會",
        quality: "canon",
        legend: "845 年瑪利亞之牆陷落後各環定位（原著設定）",
        categories: [
          { id: "capital", label: "王都中樞與特權區", color: "#6a4c93" },
          { id: "frontier", label: "農牧生產與前線防衛", color: "#8d99ae" },
          { id: "abandoned", label: "原開拓耕地（棄守）", color: "#b56576" },
          { id: "expedition", label: "調查兵團壁外調查域", color: "#52796f" }
        ],
        values: {
          "sina": "capital",
          "rose": "frontier",
          "maria": "abandoned",
          "outside": "expedition"
        }
      },
      {
        id: "radius_km", label: "城牆半徑", group: "地理與社會",
        quality: "canon",
        format: function (v) { return v + " km"; },
        ramp: ["#efe2c8", "#c99b6a", "#7a4426"], classes: 3,
        legend: "官方設定城牆半徑（km）；牆外無固定半徑",
        field: "radius_km"
      },
      {
        id: "area_km2", label: "環帶面積", group: "地理與社會",
        quality: "inferred",
        format: function (v) { return (v / 10000).toFixed(1) + " 萬 km²"; },
        ramp: ["#e6ece8", "#89b09a", "#2d6a4f"], classes: 3,
        total: 723823, shareLabel: "占三牆總面積",
        legend: "依官方半徑（250 / 380 / 480 km）幾何推算之環帶面積；瑪利亞外環約占 37.3%",
        field: "area_km2"
      }
    ],
    panel: {
      region: [
        { type: "stats", title: "概況", rows: [{ metric: "faction" }, { metric: "role" }, { metric: "radius_km" }, { metric: "area_km2", share: true }] },
        { type: "features", title: "代表城鎮／要衝", source: "points", match: "region", empty: "無主要城鎮標記" }
      ],
      national: [
        { type: "ranking", title: "城牆幾何尺度排行", metrics: ["radius_km", "area_km2"], top: 4, labels: { radius_km: "半徑", area_km2: "環帶面積" } },
        {
          type: "kv",
          rows: [
            ["王都", "席娜之牆・米特拉斯"],
            ["時間點", "845 年瑪利亞之牆陷落後"],
            ["牆體高度", "約 50 公尺（原著設定）"],
            ["人口變動", "牆內總人口約百萬餘；846 年奪還戰動員 25 萬人（約兩成）僅百餘生還"],
            ["資料依據", "原著／官方「現在可以公開的情報」；環帶面積依官方半徑推算"]
          ]
        }
      ]
    }
  };
})(window.MapKitPlace = window.MapKitPlace || {});
