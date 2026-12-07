/* 地方設定：名稱、範圍、投影、說明。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.config = {
  "id": "hongkong",
  "catalog": {
    "group": "east-asia",
    "order": 60,
    "name": "香港",
    "sub": "18 個區議會分區",
    "desc": "城市包：按現用 18 區畫分區，不是港島／九龍／新界三塊。人口、住戶入息、產業、農糧與港口，附糧食、能源與山地議題。",
    "tags": [
      "人口",
      "經濟",
      "產業",
      "農糧與資源",
      "物流與港口",
      "山地範圍"
    ]
  },
  "parent": { "page": "world", "id": "HKG", "label": "世界地圖" },
  "title": "香港 18 區：人口、地區收入、產業、農糧與港口",
  "name": {
    "zhHant": "香港（18 區議會分區）",
    "en": "Hong Kong (18 District Council districts)"
  },
  "lang": "zh-Hant",
  "projection": {
    "type": "equirectangular",
    "standardParallel": 22.36,
    "lonMin": 113.8,
    "lonMax": 114.48,
    "latMin": 22.13,
    "latMax": 22.74,
    "pad": [
      36,
      28,
      36,
      48
    ],
    "innerWidth": 700
  },
  "summaryLabel": "全港摘要",
  "relief": {
    "src": "assets/relief.png",
    "lonMin": 113.8,
    "lonMax": 114.48,
    "latMin": 22.13,
    "latMax": 22.59,
    "opacity": 0.55,
    "source": "AWS Terrain Tiles（Mapzen terrarium，zoom 12；底層含 NASA SRTM、NOAA ETOPO1 等，2026-12-02 下載），按本圖投影窗重採樣後以 Horn 山體陰影繪製",
    "license": "DEM 來源見 AWS Terrain Tiles／其底層公開 DEM 授權；本圖陰影由同一格網產生",
    "url": "https://registry.opendata.aws/terrain-tiles/"
  },
  "emblem": {
    "src": "assets/crests/national.svg",
    "kind": "emblem",
    "alt": "香港特別行政區區徽",
    "source": "Wikimedia Commons；File:Regional Emblem of Hong Kong.svg。該檔在 Commons 標為公有領域（PD-PRC-GB：強制性國家標準，依原國家版權局權司［1999］50號及著作權法第 5 條不適用著作權保護）。",
    "license": "Public domain (PD-PRC-GB mandatory standard)",
    "href": "https://commons.wikimedia.org/wiki/File:Regional_Emblem_of_Hong_Kong.svg",
    "downloaded": "2026-12-02"
  },
  "layers": [
    {
      "id": "ports",
      "label": "港口",
      "on": false,
      "btnIcon": "btn-layer-ports"
    },
    {
      "id": "airports",
      "label": "機場",
      "on": false
    },
    {
      "id": "railways",
      "label": "鐵路",
      "on": false
    },
    {
      "id": "metro",
      "label": "地鐵／輕鐵",
      "on": false
    },
    {
      "id": "roads",
      "label": "公路",
      "on": false
    },
    {
      "id": "contours",
      "label": "山地範圍",
      "type": "lines",
      "source": "contours",
      "clipToLand": true,
      "legend": "山地範圍：每 100 m 一層，100–700 m 多層平滑外框（不是精確等高線；平滑後沒有可畫的 800／900 m 圈）",
      "style": {
        "color": "#2a1608",
        "width": 2,
        "opacity": 0.95,
        "halo": "#f3e6c8",
        "majorEvery": 200,
        "majorWidth": 3,
        "fill": true,
        "fillFrom": "#d4b07a",
        "fillTo": "#3a1e08",
        "fillOpacityMin": 0.3,
        "fillOpacityMax": 0.66,
        "fillLegend": "高程帶：平地不著色；山谷較淺、山體越高越深（平滑示意）"
      }
    }
  ],
  "modes": [
    {
      "id": "people",
      "label": "人口",
      "colorView": "pop",
      "layers": [
      ]
    },
    {
      "id": "economy",
      "label": "經濟",
      "colorView": "income",
      "layers": [
      ]
    },
    {
      "id": "industry",
      "label": "產業",
      "colorView": "industryGroup",
      "layers": [
      ]
    },
    {
      "id": "resources",
      "label": "農糧與資源",
      "colorView": "agriProd",
      "layers": [
      ]
    },
    {
      "id": "logistics",
      "label": "物流與港口",
      "colorView": "portsCargo",
      "layers": [
        "ports",
        "airports",
        "railways",
        "roads"
      ]
    }
  ],
  "lineLabels": {
    "hsr": "廣深港高鐵",
    "subway": "地鐵",
    "light_rail": "輕鐵"
  },
  "lineLegend": {
    "hsr": "廣深港高速鐵路（香港段）",
    "main": "重鐵（港鐵東鐵綫、屯馬綫等；OSM railway=rail）",
    "branch": "支線",
    "expressway": "高速公路（OSM motorway）",
    "national": "主幹路（OSM trunk）",
    "subway": "地鐵（OSM railway=subway：港島綫、荃灣綫、觀塘綫、將軍澳綫、南港島綫、東涌綫、機場快綫、迪士尼綫）",
    "light_rail": "輕鐵（OSM railway=light_rail：新界西北輕鐵。與地鐵同一開關）"
  },
  "portTiers": [
    {
      "min": 100000000,
      "label": "門戶港（年吞吐量 ≥ 1 億公噸；本圖為整個香港港口）",
      "tone": "gateway",
      "scale": 1.12
    },
    {
      "min": 10000000,
      "label": "區域港（≥ 1,000 萬公噸）",
      "tone": "regional"
    },
    {
      "min": 0,
      "label": "地方港",
      "tone": "local",
      "scale": 0.86
    }
  ],
  "yearNote": "人口與面積 2025 年年中；住戶入息與勞動人口 2025 年；機構從業人數 2025 年 12 月；全港 GDP、商品貿易、港口貨物與貨櫃 2025 年；機場旅客 2025 年；本地農業與糧食供應比率 2025 年；能源平衡 2025 年；重鐵與公路為 OSM（時間戳 2026-12-02T05:26:21Z）；地鐵與輕鐵為 OSM（Geofabrik 香港截取檔 2026-12-01T23:57:48Z）；山地範圍與陰影底圖為 AWS Terrain Tiles（2026-12-02 下載）",
  "intro": [
    "本圖是城市／特別行政區包，不是國家包。分區用現用的 18 個區議會分區，邊界取自政府統計處 2021 年人口普查經空間數據共享平台提供的區界（與現行 18 區一致），並已裁成陸地，包括離島區各島與西貢、南區等離島。非正式的「港島／九龍／新界」只作為檔案卡上的地理習慣分組，不是本圖的行政分區，也不用來著色。",
    "圖幅只畫香港特別行政區實際管轄範圍，不把深圳等鄰近內地城市畫成本圖行政區。落馬洲河套區 0.97 km² 已納入特區範圍，但尚未劃入任何區議會分區，故不作為一區著色，面積也不計入 18 區合計。",
    "全港數字是特區總計；地區數字是 18 區。政府統計處不編製區議會分區 GDP，經濟模式用的是 2025 年家庭住戶每月入息中位數，圖例已寫明這不是 GDP，也沒有用匯率或人口占比去分攤全港 GDP。"
  ],
  "notes": [
    "人口是 2025 年年中陸上人口，不是戶籍人口，也不含水上人口。陸地面積是計算密度所用、不包括水塘；與其他刊物的總面積可能稍有不同。18 區人口加總與全港欄如有四捨五入差額，全國用全國欄。",
    "住戶每月入息中位數來自綜合住戶統計調查，涵蓋陸上非住院人口，進位至最接近的百位數。這是每戶入息水準，不是地區經濟規模，也不是人均 GDP。",
    "產業著色用 2025 年 12 月機構從業人數（公務員除外）的主導行業組，按機構所在地，不是居住地，也不包括漁農業等該調查不涵蓋的行業。這不是分區增加價值。",
    "漁農自然護理署公布 2025 年全港蔬菜、花卉、雜糧及果樹耕地面積，以及本地蔬菜、活豬、活家禽佔供應的比率；沒有同一口徑的 18 區產量，農糧模式的地區圖因此全部為無資料斜線，不用產量或耕地去估算分區自給率。",
    "港口貨物與貨櫃吞吐量都以整個香港港口計。圖上港口點只標位置；物流模式不會把全港 169,637 千公噸計入葵青區或其他任何一區。葵青貨櫃碼頭與「以外」的 TEU 分列已寫在說明，但「以外」並未再按區完整分列，故不另估點。",
    "鐵路圖層畫 OSM 標為 railway=rail 的重鐵（東鐵綫、屯馬綫、廣深港高鐵香港段等）。「地鐵／輕鐵」是同一個圖層開關：地鐵取 railway=subway（港島綫、荃灣綫、觀塘綫、將軍澳綫、南港島綫、東涌綫、機場快綫、迪士尼綫），輕鐵取 railway=light_rail 的新界西北輕鐵。兩者線型不同（地鐵實線、輕鐵較細虛線），但只有一個按鈕。分類以 OSM 標籤為準，不是港鐵業務產品名。東涌綫與機場快綫在 OSM 標為 subway，故畫在此層，不與已入重鐵層的東鐵、屯馬重複。公路只畫高速公路與主幹路。重鐵與地鐵海港段若線接觸 18 區陸地則保留隧道，以免把維港過海畫斷；線位已排除深圳境內路段。",
    "山地範圍是平滑示意，不是精確等高線。間距 100 公尺，可見 100 至 700 公尺；平滑後本圖沒有可畫的 800／900 公尺外框。高程來自 AWS Terrain Tiles（2026-12-02 下載）。大帽山官方峰高 957 公尺（香港主水平基準）取自地政總署《香港地理資料》2026 年 1 月，不以 DEM 最高點冒充官方峰高。"
  ],
  "limitations": [
    "沒有官方的 18 區 GDP、分區出口依存度或分區糧食自給率，本圖不估算、不分攤。",
    "機構從業人數調查不包括公務員與漁農業等未涵蓋行業，故不能把它當成全區所有工作人口。",
    "農糧模式沒有分區產量或完整的官方 18 區耕地面積數列可用，地區著色為無資料。",
    "官方沒有按 18 區劃分的港口貨物吞吐量；葵青貨櫃碼頭以外的 3,336 千 TEU 沒有再按設施完整分列。",
    "本圖沒有按區的年間失業率官方表（2025 年按區報告書提供勞動人口與參與率，但未在同一出處給出 18 區失業率）。",
    "18 區盾徽／區旗未找到可清楚再利用授權的官方素材，故各區使用後備字標，不用 AI 生成假紋章。",
    "落馬洲河套區尚未劃入區議會分區，不在本圖 18 區之內。",
    "新界以北的相連陸地是示意用地：來源為 Natural Earth 10m Land 5.1.1（2022-05-09，公有領域），裁到略大於本圖圖幅的範圍後扣除 18 區陸地。淡色、不可選、不著色，沒有深圳或內地的人口、GDP、產業或港口數字，也不是鄰國／鄰市政區圖。海岸取自該全球陸地面，與本圖區界在深圳河一帶可能有微小出入。圖幅北邊約到北緯 22.74°，只為看出北面是陸地而不是海。相連陸地上不畫本圖的山地範圍。",
    "「地鐵／輕鐵」圖層不含機場旅客捷運系統（OSM 雖標 railway=light_rail，但不是新界西北輕鐵），也不含車廠、側線與交叉渡線。OSM 另有「大嶼山及機場鐵路」走廊別名，與東涌綫／機場快綫重複，本圖不另畫。分類以 OSM 標籤為準，與港鐵業務名稱不一定一一對應。本圖軌道層沒有車站點。"
  ],
  "credits": [
    "區界：政府統計處《2021 年人口普查（區議會分區統計數字及分界）》，經空間數據共享平台（CSDI）下載，EPSG:4326；已簡化。授權：政府開放數據／CSDI 使用條款，須標示出處。",
    "人口、面積、密度：政府統計處表 110-02001（2025 年年中陸上人口）",
    "家庭住戶每月入息中位數：政府統計處表 130-06806 及《2025 年按區議會分區劃分的人口及住戶統計數字》（2026-03-26 出版）",
    "機構從業人數：政府統計處表 215-16002（2025 年 12 月，公務員除外）",
    "勞動人口：政府統計處表 210-06821（2025 年）",
    "全港名目 GDP：政府統計處表 310-31001（2025 年，修訂數字）；按經濟活動劃分見表 310-34101（當時基本價格，不可與開支面名目 GDP 代兌）",
    "對外商品貿易：政府統計處表 410-50001（2025 年）",
    "港口貨物：政府統計處表 410-55110（2025 年）；貨櫃分列：海事處《香港港口統計數字一覽》2026 年編訂（數字由統計處提供）",
    "機場旅客與貨運：香港機場管理局 2026-01-15 新聞稿；座標：OurAirports（VHHH）",
    "本地農業與糧食供應比率：漁農自然護理署「香港的農業」網頁（2025 年）",
    "能源平衡：政府統計處表 915-91001（2025 年）",
    "鐵公路：OpenStreetMap（ODbL，時間戳 2026-12-02T05:26:21Z），已裁到 18 區陸地並簡化",
    "地鐵與新界西北輕鐵：OpenStreetMap（ODbL），Geofabrik 香港截取檔 hong-kong-261201.osm.pbf，檔案時間 2026-12-01T23:57:48Z；須標示 © OpenStreetMap contributors",
    "陰影地形與山地範圍：AWS Terrain Tiles（Mapzen terrarium，zoom 12，2026-12-02 下載；底層含 SRTM、ETOPO1 等）",
    "官方峰高：地政總署測繪處《香港地理資料》2026 年 1 月（香港主水平基準）",
    "區徽：Wikimedia Commons File:Regional Emblem of Hong Kong.svg（PD-PRC-GB）",
    "相連陸地示意：Natural Earth 10m Land 5.1.1（2022-05-09，公有領域）；已扣除本圖 18 區，不是深圳市或廣東省政區圖，也沒有內地統計"
  ]
};
