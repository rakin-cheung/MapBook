/* 港口：貨量來自馬來西亞交通部《馬來西亞運輸統計 2025》表 3.2，2025 年各港合計，單位千運費噸，本圖改為運費噸（×1,000）。本圖列入該表全部 15 列，故已列港加總等於該表全國總計 605,441 千運費噸，不是另估的全國分攤。沙巴在官方表是合計一列，不拆到亞庇、山打根、斗湖等港。座標優先 UN/LOCODE；該碼無座標時改用 Natural Earth 10m ports（公有領域）或在 coordSource 註明的有限精度備援，不是自行估的碼頭樁位。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.points = {
  "year": 2025,
  "unit": "運費噸（freight weight tonnes）",
  "nationalTotal": 605441000,
  "displayedTotal": 605443000,
  "items": [
    {
      "id": "port-tewe",
      "name": "直落伊娃",
      "nameMs": "Teluk Ewa",
      "lon": 99.8,
      "lat": 6.3667,
      "rt": 2335000,
      "region": "02",
      "locode": "MYLGK",
      "coordSource": "UN/LOCODE MYLGK（Langkawi，功能含港；不是碼頭測量點）"
    },
    {
      "id": "port-pen",
      "name": "檳城港",
      "nameMs": "Pulau Pinang",
      "lon": 100.3167,
      "lat": 5.4167,
      "rt": 30724000,
      "region": "07",
      "locode": "MYPEN",
      "coordSource": "UN/LOCODE MYPEN 0525N 10019E"
    },
    {
      "id": "port-pkg",
      "name": "巴生港",
      "nameMs": "Klang",
      "lon": 101.4,
      "lat": 3.0,
      "rt": 248706000,
      "region": "10",
      "locode": "MYPKG",
      "coordSource": "UN/LOCODE MYPKG 0300N 10124E"
    },
    {
      "id": "port-tbr",
      "name": "丹絨布魯阿斯港",
      "nameMs": "Tanjung Bruas",
      "lon": 102.1234,
      "lat": 2.2489,
      "rt": 548000,
      "region": "04",
      "locode": "MYTKL",
      "coordSource": "UN/LOCODE MYTKL（Tanjong Kling）無座標；改用 Natural Earth 10m ports「Malacca」（公有領域）約位，不是碼頭樁位"
    },
    {
      "id": "port-pdi",
      "name": "波德申港",
      "nameMs": "Port Dickson",
      "lon": 101.7886,
      "lat": 2.5361,
      "rt": 15130000,
      "region": "05",
      "locode": "MYPDI",
      "coordSource": "UN/LOCODE MYPDI 無座標；Natural Earth 10m ports「Port Dickson」（公有領域）"
    },
    {
      "id": "port-joh",
      "name": "柔佛港（巴西古當）",
      "nameMs": "Johor (Pasir Gudang)",
      "lon": 103.8903,
      "lat": 1.4389,
      "rt": 30256000,
      "region": "01",
      "locode": "MYPGU",
      "coordSource": "UN/LOCODE MYPGU 無座標；本圖暫用維基百科 Johor Port 條目所列 1°26′20″N 103°53′25″E（2026-12-04 查閱），不是官方港界樁，精度有限"
    },
    {
      "id": "port-tpp",
      "name": "丹絨佩拉帕斯港",
      "nameMs": "Tanjung Pelepas",
      "lon": 103.55,
      "lat": 1.3667,
      "rt": 153992000,
      "region": "01",
      "locode": "MYTPP",
      "coordSource": "UN/LOCODE MYTPP 0122N 10333E"
    },
    {
      "id": "port-kua",
      "name": "關丹港",
      "nameMs": "Kuantan",
      "lon": 103.4167,
      "lat": 3.9833,
      "rt": 21339000,
      "region": "06",
      "locode": "MYTGE",
      "coordSource": "UN/LOCODE MYTGE（Tanjung Gelang／關丹港）0359N 10325E"
    },
    {
      "id": "port-kem",
      "name": "甘馬挽港",
      "nameMs": "Kemaman",
      "lon": 103.4592,
      "lat": 4.2494,
      "rt": 7802000,
      "region": "11",
      "locode": "MYKEM",
      "coordSource": "UN/LOCODE MYKEM 無座標；Natural Earth 10m ports「Kemaman」（公有領域）"
    },
    {
      "id": "port-kch",
      "name": "古晉港",
      "nameMs": "Kuching",
      "lon": 110.3833,
      "lat": 1.55,
      "rt": 10426000,
      "region": "13",
      "locode": "MYPND",
      "coordSource": "UN/LOCODE MYPND（Pending，古晉港區）0133N 11023E"
    },
    {
      "id": "port-raj",
      "name": "拉讓港",
      "nameMs": "Rajang",
      "lon": 111.35,
      "lat": 2.1333,
      "rt": 1496000,
      "region": "13",
      "locode": "MYTMP",
      "coordSource": "UN/LOCODE MYTMP（Tanjung Manis）0208N 11121E"
    },
    {
      "id": "port-btu",
      "name": "民都魯港",
      "nameMs": "Bintulu",
      "lon": 113.085,
      "lat": 3.275,
      "rt": 45114000,
      "region": "13",
      "locode": "MYBTU",
      "coordSource": "UN/LOCODE MYBTU／MYTKI（Tanjong Kidurong）無座標；本圖暫用公開港口名錄約位（約 3.275°N 113.085°E），不是官方港界樁，精度有限"
    },
    {
      "id": "port-myy",
      "name": "美里港",
      "nameMs": "Miri",
      "lon": 113.96,
      "lat": 4.38,
      "rt": 3350000,
      "region": "13",
      "locode": "MYMYY",
      "coordSource": "UN/LOCODE MYMYY 無座標；Natural Earth 10m ports「Miri」（公有領域）"
    },
    {
      "id": "port-sbh",
      "name": "沙巴港口（官方合計）",
      "nameMs": "Sabah (official aggregate)",
      "lon": 116.0667,
      "lat": 5.9667,
      "rt": 29083000,
      "region": "12",
      "locode": "MYBKI",
      "coordSource": "MOT 表 3.2 把沙巴各港合成一列，本圖不拆分；點位用 UN/LOCODE MYBKI（亞庇）0558N 11604E 作代表位置"
    },
    {
      "id": "port-lbu",
      "name": "納閩港",
      "nameMs": "Labuan",
      "lon": 115.2333,
      "lat": 5.2833,
      "rt": 5142000,
      "region": "15",
      "locode": "MYLBU",
      "coordSource": "UN/LOCODE MYLBU 0517N 11514E"
    }
  ]
};
