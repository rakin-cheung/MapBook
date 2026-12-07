/* 地圖目錄（index.html）的全站設定：世界與分組。每張地圖自己的條目寫在 places/<id>/config.js 的 "catalog"，
   tools/build-catalog.js 掃描每個 places/<id>/ 後產生 js/catalog-data.js。刪掉一張地圖的資料夾再重建，目錄就不會再列出它。
   worlds：每個世界一個畫面，互不混在同一張圖上。kind: "real" 只有一個（現實世界，世界底圖，地方標在真實位置）；
     kind: "fiction" 一本小說／一個項目一個世界（自己的海圖，裡面每張地圖是一座島）。左上的世界切換可以切換。
   groups：清單分組，每組屬於一個 world，可以折疊。地圖多了就加新的組（例如現實世界的「歐洲」，或小說裡的「北境諸國」）。
   沒有地圖的世界與分組不會顯示，所以先登記再做地圖也可以。 */
window.MapKitCatalog = {
  title: "地圖冊",
  kicker: "MapBook",
  lead: "零依賴的分層地圖。點一下地方看介紹，再點一下飛進去。",
  worlds: [
    { id: "earth", kind: "real", label: "現實世界", lead: "地方標在真實位置上。" },
    { id: "paradis", kind: "fiction", label: "《進擊的巨人》", sub: "範本", lead: "虛構範本：帕拉迪島三重同心圓城牆世界（瑪利亞、羅塞、席娜）。所有設定依原著與推測標註。" }
  ],
  groups: [
    { id: "world", world: "earth", label: "總圖" },
    { id: "east-asia", world: "earth", label: "東亞" },
    { id: "southeast-asia", world: "earth", label: "東南亞" },
    { id: "europe", world: "earth", label: "歐洲" },
    { id: "south-asia", world: "earth", label: "南亞" },
    { id: "central-asia", world: "earth", label: "中亞" },
    { id: "middle-east", world: "earth", label: "中東" },
    { id: "north-america", world: "earth", label: "北美" },
    { id: "south-america", world: "earth", label: "南美" },
    { id: "oceania", world: "earth", label: "大洋洲" },
    { id: "africa", world: "earth", label: "非洲" },
    { id: "template", world: "paradis", label: "帕拉迪島" }
  ]
};
