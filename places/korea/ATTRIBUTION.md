# 韓國題：素材與出處

數字與港口座標複用已查證稿，母本在 `/workspace/korea-map-draft/`。本資料夾沒有新編的產量或座標。

## 底圖與界線

- 淡陰影地形：Natural Earth, 50m Shaded Relief（SR_50M）。公共領域。來源：https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/  
  已裁切並按同一套等距經緯投影放置，見 `assets/relief.png` 與 `assets/relief.json`。
- 市道界線：統計廳 2018 年市道，經 [southkorea-maps](https://github.com/southkorea/southkorea-maps) 釋出的 GeoJSON，本稿再簡化。見 `regions.geojson` / `geometry.js`。

## 統計

完整條目與年份見 `sources.js`。主要包括：國家數據處 2024 年地區所得（暫定）、KOSIS DT_1C91、麗水地方海洋水產廳港灣貨運量、e-나라지표、海洋水產部貨櫃統計、KIGAM 2025 礦業年報（2024 年數據）、稻米與漁業調查、KEEI《2024 能源統計年報》（數據至 2023 年）、UNECE UN/LOCODE。

## 交通層

- 民航機場名單：國土交通部《제6차 공항개발 종합계획 (2021～2025년)》，國際 8、國內 7。座標：OurAirports `airports.csv`（2026-12-01 下載）。仁川 2024 年旅客：仁川國際空港公社 2025-01-16 報道。
- 高速公路：OpenStreetMap `highway=motorway`，Overpass 擷取，OSM 時點 2026-05-31。授權 ODbL。
- 國道：OpenStreetMap `highway=trunk`（韓國社群慣例），經 HOTOSM／HDX `hotosm_kor_roads` 2026-11-03 匯出。授權 ODbL。
- 鐵路：OpenStreetMap `railway=rail` 具名線，經 HOTOSM／HDX `hotosm_kor_railways` 2026-11-03 匯出。授權 ODbL。
- 線位均已簡化，不是官方完整線路線位檔。使用 OSM 衍生幾何時須保留出處與 ODbL 授權標示。
