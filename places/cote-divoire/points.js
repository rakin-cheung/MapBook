/* 港口點：PAA／PASP 2024 貨運公噸。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.points = {
  "year": 2024,
  "unit": "公噸（PAA＋PASP 合計口徑）",
  "displayedTotal": 47504621,
  "note": "座標為公開約位，不是官方碼頭座標。本表僅阿必尚、聖佩德羅；無已列港的區記 0。兩港加總等於全國可比合計，差額 0。",
  "items": [
    {
      "id": "abidjan",
      "name": "阿必尚港",
      "nameEn": "Port Autonome d'Abidjan",
      "lon": -4.0167,
      "lat": 5.3,
      "region": "AB",
      "cargo": 40102908,
      "coordSource": "公開約位／非官方碼頭座標"
    },
    {
      "id": "sanpedro",
      "name": "聖佩德羅港",
      "nameEn": "Port Autonome de San-Pédro",
      "lon": -6.6361,
      "lat": 4.7467,
      "region": "BS",
      "cargo": 7401713,
      "coordSource": "公開約位／非官方碼頭座標"
    }
  ]
};
