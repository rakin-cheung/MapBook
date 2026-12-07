/* 區域清單（必要）：引擎只畫這裡列出的區域。lon／lat 是標籤位置。其餘欄位供 metrics.js 用 field 讀取。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.indicators = {
  "year": "845 年",
  "regions": [
    { "id": "sina", "name": "席娜之牆內環", "lon": 6.5, "lat": 45.55, "radius_km": 250, "area_km2": 196350 },
    { "id": "rose", "name": "羅塞之牆中環", "lon": 6.5, "lat": 46.95, "radius_km": 380, "area_km2": 257296 },
    { "id": "maria", "name": "瑪利亞之牆外環", "lon": 6.5, "lat": 48.20, "radius_km": 480, "area_km2": 270177 },
    { "id": "outside", "name": "牆外荒野", "lon": 11.2, "lat": 48.50, "radius_km": null, "area_km2": null }
  ]
};
