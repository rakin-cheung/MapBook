/* 香港港口。貨量以整個港口的官方口徑列出；座標是葵青貨櫃碼頭一帶的代表位置。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.points = {
  "year": 2025,
  "unit": "公噸",
  "nationalTotal": 169637000,
  "nationalTeu": 12995000,
  "basis": "官方貨物與貨櫃數字均以整個香港港口計，不是分區或分碼頭的完整貨運量。圖上只放一個代表點，表示港口位置，不把 169,637 千公噸計入任何一區的著色。",
  "items": [
    {
      "id": "hk-port",
      "name": "香港港口（代表點：葵青貨櫃碼頭一帶）",
      "lon": 114.127,
      "lat": 22.348,
      "rt": 169637000,
      "teu": 12995000,
      "kwaiTsingTeu": 9659000,
      "otherTeu": 3336000,
      "labelAnchor": "right",
      "note": "代表座標不是官方單一測站。2025 年港口貨物吞吐量 169,637 千公噸、貨櫃 12,995 千 TEU（其中葵青貨櫃碼頭 9,659 千 TEU，葵青貨櫃碼頭以外 3,336 千 TEU）。「以外」並未再按區或設施完整分列，故不另估點。"
    }
  ]
};
