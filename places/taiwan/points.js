/* 港口：7 座國際商港。rt 為 2025 年貨物吞吐量（公噸，進口＋出口＋國內貨物）。
   貨量：臺灣港務公司開放資料「臺灣地區國際商港貨物吞吐量」2025 年 1–12 月加總；公噸數字與第一步相同。
   teu：同公司「臺灣地區國際商港貨櫃裝卸量」（dataset 8368）2025 年 1–12 月「總計」加總，單位 TEU。
   座標：臺灣港務公司「港口資訊」公布的地理位置代表座標（度分秒換算）；高雄港取第一港口。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.points = {
  "year": 2025,
  "unit": "公噸",
  "nationalTotal": 216937540,
  "basis": "國際商港貨物吞吐量，含進口貨、出口貨與國內貨物；7 港加總等於表中「國際商港」列",
  "teuUnit": "TEU",
  "nationalTeu": 13546118,
  "teuBasis": "國際商港貨櫃裝卸量「總計」（進港＋出港），2025 年 12 個月加總；7 港加總等於表中「國際商港」列",
  "items": [
    { "id": "p-khh", "name": "高雄港", "lon": 120.2569, "lat": 22.6169, "rt": 98653906, "teu": 8885854.75, "region": "64000", "labelAnchor": "end", "labelDx": -10, "unlocode": "TWKHH", "coordNote": "第一港口代表座標 東經120°15′25″、北緯22°37′01″；第二港口為東經120°18′26″、北緯22°33′21″" },
    { "id": "p-txg", "name": "臺中港", "lon": 120.5169, "lat": 24.2900, "rt": 64154621, "teu": 1590768.25, "region": "66000", "labelAnchor": "end", "labelDx": -10, "unlocode": "TWTXG", "coordNote": "東經120°31′01″、北緯24°17′24″" },
    { "id": "p-tpe", "name": "臺北港", "lon": 121.3581, "lat": 25.1636, "rt": 23294714, "teu": 1463657.75, "region": "65000", "labelAnchor": "end", "labelDx": -12, "coordNote": "東經121°21′29″、北緯25°09′49″。UN/LOCODE 的 TWTPE 是臺北市座標，本圖不採用" },
    { "id": "p-kel", "name": "基隆港", "lon": 121.7396, "lat": 25.1574, "rt": 15191462, "teu": 1603563.25, "region": "10017", "labelAnchor": "start", "unlocode": "TWKEL", "coordNote": "東經121°44′22.5″、北緯25°09′26.5″" },
    { "id": "p-hun", "name": "花蓮港", "lon": 121.6264, "lat": 23.9864, "rt": 8197056, "teu": 0, "region": "10015", "labelAnchor": "start", "unlocode": "TWHUN", "coordNote": "東經121°37′35″、北緯23°59′11″" },
    { "id": "p-apg", "name": "安平港", "lon": 120.1650, "lat": 22.9692, "rt": 3776515, "teu": 2270, "region": "67000", "labelAnchor": "end", "labelDx": -10, "unlocode": "TWAPG", "coordNote": "東經120°09′54″、北緯22°58′09″" },
    { "id": "p-suo", "name": "蘇澳港", "lon": 121.8733, "lat": 24.5961, "rt": 3669266, "teu": 4, "region": "10002", "labelAnchor": "start", "unlocode": "TWSUO", "coordNote": "東經121°52′24″、北緯24°35′46″" }
  ]
};
