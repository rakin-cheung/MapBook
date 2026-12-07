/* 市道產業專長：KOSIS DT_1FS1104 2024 年中分類出貨額。細分類僅有全國合計。 */
window.MapKitPlace = window.MapKitPlace || {};
window.MapKitPlace.specialization = {
  "year": 2024,
  "unit": "百萬韓元",
  "unitNote": "出貨額合計、生產額、附加價值；事業體數為從業員 10 名以上。",
  "basis": "國家數據處「礦業·製造調查」（登錄基礎），從業員 10 名以上事業體。韓國標準產業分類第 10 次修訂中分類。",
  "table": "시도/산업분류별 출하액,생산액,부가가치 및 주요생산비(10명 이상)",
  "tableId": "DT_1FS1104",
  "orgId": "101",
  "href": "https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1FS1104",
  "fileDate": "2026-03-03",
  "retrieved": "2026-12-01",
  "limitation": "市道層僅公開到中分類。半導體製造（C261）與船舶及遊艇建造（C311）的市道別出貨額未列入本表，因此不估算該細分類的市道佔比，也不把中分類數字當成半導體或造船本身。部分市道因事業體過少，出貨額以保密符號處理。濟州等未出現在部分中分類列的，標為本表無該市道列。",
  "nationalFine": {
    "note": "以下細分類只有全國合計，沒有市道列。",
    "C261": {
      "label": "半導體製造",
      "est": 515,
      "ship": 209979030,
      "prod": 210779375,
      "va": 125318775
    },
    "C2611": {
      "label": "電子積體電路製造",
      "est": 137,
      "ship": 198980281,
      "prod": 199497802,
      "va": 119347872
    },
    "C26111": {
      "label": "記憶體用電子積體電路製造",
      "est": 48,
      "ship": 174831427,
      "prod": 175206908,
      "va": 108967577
    },
    "C311": {
      "label": "船舶及遊艇建造",
      "est": 1301,
      "ship": 57077182,
      "prod": 57630979,
      "va": 16991771
    },
    "C3111": {
      "label": "船舶及水上浮體結構物建造",
      "est": 1293,
      "ship": 57053256,
      "prod": 57606907,
      "va": 16978172
    },
    "C31111": {
      "label": "鋼船建造",
      "est": 72,
      "ship": 44296195,
      "prod": 44784444,
      "va": 11122321
    },
    "C241": {
      "label": "一次鋼鐵製造",
      "est": 1952,
      "ship": 117222533,
      "prod": 116476500,
      "va": 26571141
    },
    "C192": {
      "label": "石油精製品製造",
      "est": 137,
      "ship": 178725197,
      "prod": 178438008,
      "va": 44423067
    },
    "C201": {
      "label": "基礎化學物質製造",
      "est": 637,
      "ship": 89507098,
      "prod": 89274501,
      "va": 21022402
    }
  },
  "series": [
    {
      "id": "electronics",
      "code": "C26",
      "label": "電子·通信",
      "fullLabel": "電子零件、電腦、影像音響及通信裝備製造",
      "includes": "含半導體、顯示器、印刷電路板、電腦與通訊設備等，不是半導體單獨分類。",
      "national": {
        "est": 3436,
        "ship": 340388398,
        "prod": 341530085,
        "va": 169321812
      }
    },
    {
      "id": "transport",
      "code": "C31",
      "label": "其他運輸裝備",
      "fullLabel": "其他運輸裝備製造",
      "includes": "含船舶及遊艇建造，亦含鐵路、航空器等。全國細分類「船舶及遊艇建造」（C311）出貨額占本中分類約 79%，但市道別 C311 未公開，故不以造船出貨額單獨著色。",
      "national": {
        "est": 1736,
        "ship": 72243481,
        "prod": 73311389,
        "va": 23830723
      }
    },
    {
      "id": "auto",
      "code": "C30",
      "label": "汽車",
      "fullLabel": "汽車及拖車製造",
      "includes": "含整車、引擎、車體、拖車及零件，不是整車廠單獨分類。",
      "national": {
        "est": 4899,
        "ship": 294139305,
        "prod": 294588528,
        "va": 89005494
      }
    },
    {
      "id": "metals",
      "code": "C24",
      "label": "一次金屬",
      "fullLabel": "一次金屬製造",
      "includes": "含鋼鐵及非鐵金屬。全國細分類「一次鋼鐵」（C241）出貨額占本中分類約 64%，市道別 C241 未公開，故不以鋼鐵單獨著色。",
      "national": {
        "est": 3202,
        "ship": 182072326,
        "prod": 182143092,
        "va": 37294641
      }
    },
    {
      "id": "chem",
      "code": "C20",
      "label": "化學",
      "fullLabel": "化學物質及化學製品製造（不含醫藥）",
      "includes": "含基礎化學、肥料、化粧品等，不是石油化學單獨分類。全國細分類「基礎化學物質」（C201）出貨額有全國合計，市道別未公開。",
      "national": {
        "est": 3496,
        "ship": 193552497,
        "prod": 194003592,
        "va": 56375332
      }
    },
    {
      "id": "refine",
      "code": "C19",
      "label": "石油製品",
      "fullLabel": "焦炭、煤磚及石油精製品製造",
      "includes": "全國細分類「石油精製品」（C192）出貨額占本中分類約 99.8%，但市道別 C192 未公開；部分市道出貨額因事業體過少而保密。",
      "national": {
        "est": 157,
        "ship": 179139378,
        "prod": 178854488,
        "va": 44564596
      }
    }
  ],
  "regions": {
    "11": {
      "id": "11",
      "name": "首爾",
      "manufacturing": {
        "est": 3817,
        "ship": 36145356,
        "prod": 36572408,
        "va": 17726300
      },
      "electronics": {
        "est": 329,
        "ship": 3411987,
        "prod": 3411267,
        "va": 1255940
      },
      "transport": {
        "est": 10,
        "ship": 83833,
        "prod": 84363,
        "va": 40474
      },
      "auto": {
        "est": 11,
        "ship": 33140,
        "prod": 33280,
        "va": 17727
      },
      "metals": {
        "est": 15,
        "ship": 89338,
        "prod": 89001,
        "va": 22826
      },
      "refine": {
        "est": 2,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "chem": {
        "est": 120,
        "ship": 3242858,
        "prod": 3377505,
        "va": 1982955
      }
    },
    "21": {
      "id": "21",
      "name": "釜山",
      "manufacturing": {
        "est": 4160,
        "ship": 54098961,
        "prod": 54553654,
        "va": 19665434
      },
      "electronics": {
        "est": 59,
        "ship": 1924664,
        "prod": 1934792,
        "va": 933796
      },
      "transport": {
        "est": 106,
        "ship": 2558532,
        "prod": 2683894,
        "va": 836203
      },
      "auto": {
        "est": 250,
        "ship": 6525342,
        "prod": 6670194,
        "va": 2032609
      },
      "metals": {
        "est": 310,
        "ship": 8843936,
        "prod": 8895595,
        "va": 2110169
      },
      "refine": {
        "est": 6,
        "ship": 531541,
        "prod": 535099,
        "va": 153686
      },
      "chem": {
        "est": 72,
        "ship": 1813151,
        "prod": 1826485,
        "va": 670555
      }
    },
    "22": {
      "id": "22",
      "name": "大邱",
      "manufacturing": {
        "est": 3160,
        "ship": 38820123,
        "prod": 38767161,
        "va": 13395339
      },
      "electronics": {
        "est": 59,
        "ship": 1395401,
        "prod": 1385138,
        "va": 570153
      },
      "transport": {
        "est": 9,
        "ship": 47406,
        "prod": 46551,
        "va": 21481
      },
      "auto": {
        "est": 290,
        "ship": 8055494,
        "prod": 8091837,
        "va": 2327122
      },
      "metals": {
        "est": 91,
        "ship": 2196111,
        "prod": 2214232,
        "va": 352538
      },
      "refine": {
        "est": 1,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "chem": {
        "est": 41,
        "ship": 531952,
        "prod": 527492,
        "va": 250958
      }
    },
    "23": {
      "id": "23",
      "name": "仁川",
      "manufacturing": {
        "est": 4674,
        "ship": 99313136,
        "prod": 98792361,
        "va": 35006970
      },
      "electronics": {
        "est": 389,
        "ship": 13340348,
        "prod": 13320521,
        "va": 3627306
      },
      "transport": {
        "est": 20,
        "ship": 123001,
        "prod": 125032,
        "va": 64455
      },
      "auto": {
        "est": 198,
        "ship": 11979162,
        "prod": 11859642,
        "va": 3659533
      },
      "metals": {
        "est": 223,
        "ship": 8989174,
        "prod": 8953331,
        "va": 1839547
      },
      "refine": {
        "est": 9,
        "ship": 11373484,
        "prod": 11330096,
        "va": 2406112
      },
      "chem": {
        "est": 245,
        "ship": 3857299,
        "prod": 3866699,
        "va": 1470873
      }
    },
    "24": {
      "id": "24",
      "name": "光州",
      "manufacturing": {
        "est": 1300,
        "ship": 48796434,
        "prod": 48751166,
        "va": 16371230
      },
      "electronics": {
        "est": 64,
        "ship": 3509542,
        "prod": 3482711,
        "va": 765040
      },
      "transport": {
        "est": 2,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "auto": {
        "est": 188,
        "ship": 23724751,
        "prod": 23721323,
        "va": 7928106
      },
      "metals": {
        "est": 69,
        "ship": 1123886,
        "prod": 1122632,
        "va": 249594
      },
      "refine": {
        "missing": true,
        "note": "本表無該市道列"
      },
      "chem": {
        "est": 21,
        "ship": 148446,
        "prod": 147976,
        "va": 64802
      }
    },
    "25": {
      "id": "25",
      "name": "大田",
      "manufacturing": {
        "est": 1025,
        "ship": 22431701,
        "prod": 22567876,
        "va": 9948131
      },
      "electronics": {
        "est": 114,
        "ship": 3484603,
        "prod": 3475118,
        "va": 1379081
      },
      "transport": {
        "est": 19,
        "ship": 242089,
        "prod": 245440,
        "va": 98717
      },
      "auto": {
        "est": 35,
        "ship": 672439,
        "prod": 667249,
        "va": 360698
      },
      "metals": {
        "est": 20,
        "ship": 247277,
        "prod": 248418,
        "va": 57890
      },
      "refine": {
        "est": 1,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "chem": {
        "est": 71,
        "ship": 2104934,
        "prod": 2186162,
        "va": 1148490
      }
    },
    "26": {
      "id": "26",
      "name": "蔚山",
      "manufacturing": {
        "est": 1855,
        "ship": 278359128,
        "prod": 278866515,
        "va": 76541531
      },
      "electronics": {
        "est": 4,
        "ship": 148041,
        "prod": 151289,
        "va": 45586
      },
      "transport": {
        "est": 327,
        "ship": 17383107,
        "prod": 17372829,
        "va": 5731131
      },
      "auto": {
        "est": 322,
        "ship": 71250858,
        "prod": 71384757,
        "va": 19720101
      },
      "metals": {
        "est": 82,
        "ship": 26035368,
        "prod": 26498867,
        "va": 3666213
      },
      "refine": {
        "est": 29,
        "ship": 83202221,
        "prod": 83064630,
        "va": 17668609
      },
      "chem": {
        "est": 176,
        "ship": 45382255,
        "prod": 45091266,
        "va": 12563816
      }
    },
    "29": {
      "id": "29",
      "name": "世宗",
      "manufacturing": {
        "est": 347,
        "ship": 11373459,
        "prod": 11436951,
        "va": 4539744
      },
      "electronics": {
        "est": 17,
        "ship": 1619012,
        "prod": 1616369,
        "va": 843954
      },
      "transport": {
        "est": 1,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "auto": {
        "est": 19,
        "ship": 712005,
        "prod": 724740,
        "va": 291404
      },
      "metals": {
        "est": 18,
        "ship": 237494,
        "prod": 233001,
        "va": 55344
      },
      "refine": {
        "missing": true,
        "note": "本表無該市道列"
      },
      "chem": {
        "est": 43,
        "ship": 1785337,
        "prod": 1799332,
        "va": 705732
      }
    },
    "31": {
      "id": "31",
      "name": "京畿",
      "manufacturing": {
        "est": 26214,
        "ship": 557169595,
        "prod": 558945488,
        "va": 253304200
      },
      "electronics": {
        "est": 1690,
        "ship": 210233743,
        "prod": 210759276,
        "va": 118868857
      },
      "transport": {
        "est": 77,
        "ship": 837622,
        "prod": 850648,
        "va": 309691
      },
      "auto": {
        "est": 930,
        "ship": 69232347,
        "prod": 69319681,
        "va": 23252092
      },
      "metals": {
        "est": 956,
        "ship": 19086716,
        "prod": 19166615,
        "va": 3822314
      },
      "refine": {
        "est": 20,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "chem": {
        "est": 1158,
        "ship": 24884140,
        "prod": 24977830,
        "va": 9887213
      }
    },
    "32": {
      "id": "32",
      "name": "江原",
      "manufacturing": {
        "est": 1118,
        "ship": 17607230,
        "prod": 17954554,
        "va": 7938073
      },
      "electronics": {
        "est": 16,
        "ship": 92388,
        "prod": 85083,
        "va": 38938
      },
      "transport": {
        "est": 2,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "auto": {
        "est": 32,
        "ship": 1632357,
        "prod": 1638382,
        "va": 474942
      },
      "metals": {
        "est": 19,
        "ship": 311526,
        "prod": 271045,
        "va": 65927
      },
      "refine": {
        "est": 4,
        "ship": 43655,
        "prod": 43800,
        "va": 11094
      },
      "chem": {
        "est": 58,
        "ship": 661403,
        "prod": 675216,
        "va": 359779
      }
    },
    "33": {
      "id": "33",
      "name": "忠北",
      "manufacturing": {
        "est": 3790,
        "ship": 123831470,
        "prod": 123922585,
        "va": 48350642
      },
      "electronics": {
        "est": 122,
        "ship": 20074805,
        "prod": 20195330,
        "va": 12798249
      },
      "transport": {
        "est": 12,
        "ship": 534581,
        "prod": 541827,
        "va": 164545
      },
      "auto": {
        "est": 220,
        "ship": 11936291,
        "prod": 12019911,
        "va": 2894677
      },
      "metals": {
        "est": 144,
        "ship": 3698640,
        "prod": 3692758,
        "va": 646271
      },
      "refine": {
        "est": 6,
        "ship": 84304,
        "prod": 87977,
        "va": 32994
      },
      "chem": {
        "est": 340,
        "ship": 9225634,
        "prod": 9216299,
        "va": 4252419
      }
    },
    "34": {
      "id": "34",
      "name": "忠南",
      "manufacturing": {
        "est": 4823,
        "ship": 252623225,
        "prod": 253071696,
        "va": 82528517
      },
      "electronics": {
        "est": 147,
        "ship": 40928173,
        "prod": 41226478,
        "va": 16300839
      },
      "transport": {
        "est": 17,
        "ship": 419252,
        "prod": 435646,
        "va": 200662
      },
      "auto": {
        "est": 646,
        "ship": 34650206,
        "prod": 34636755,
        "va": 9880981
      },
      "metals": {
        "est": 257,
        "ship": 26275571,
        "prod": 26193339,
        "va": 5762986
      },
      "refine": {
        "est": 17,
        "ship": 37337092,
        "prod": 37241188,
        "va": 10751018
      },
      "chem": {
        "est": 345,
        "ship": 33585983,
        "prod": 33541694,
        "va": 6888364
      }
    },
    "35": {
      "id": "35",
      "name": "全北",
      "manufacturing": {
        "est": 1905,
        "ship": 49357749,
        "prod": 49551565,
        "va": 15499376
      },
      "electronics": {
        "est": 31,
        "ship": 800213,
        "prod": 804882,
        "va": 360651
      },
      "transport": {
        "est": 27,
        "ship": 499066,
        "prod": 502813,
        "va": 175286
      },
      "auto": {
        "est": 244,
        "ship": 8952679,
        "prod": 9009226,
        "va": 2777811
      },
      "metals": {
        "est": 83,
        "ship": 5475488,
        "prod": 5458630,
        "va": 961494
      },
      "refine": {
        "est": 6,
        "ship": 42939,
        "prod": 44125,
        "va": 16883
      },
      "chem": {
        "est": 143,
        "ship": 7475400,
        "prod": 7577213,
        "va": 2365472
      }
    },
    "36": {
      "id": "36",
      "name": "全南",
      "manufacturing": {
        "est": 2109,
        "ship": 149714036,
        "prod": 149753971,
        "va": 39209455
      },
      "electronics": {
        "est": 14,
        "ship": 143163,
        "prod": 144860,
        "va": 55578
      },
      "transport": {
        "est": 283,
        "ship": 10577114,
        "prod": 10549521,
        "va": 3306503
      },
      "auto": {
        "est": 27,
        "ship": 192929,
        "prod": 192947,
        "va": 63445
      },
      "metals": {
        "est": 93,
        "ship": 27578671,
        "prod": 27449053,
        "va": 6309494
      },
      "refine": {
        "est": 11,
        "ship": 44997213,
        "prod": 44979783,
        "va": 13153830
      },
      "chem": {
        "est": 162,
        "ship": 47017296,
        "prod": 47267035,
        "va": 9451901
      }
    },
    "37": {
      "id": "37",
      "name": "慶北",
      "manufacturing": {
        "est": 5472,
        "ship": 165090325,
        "prod": 165257267,
        "va": 48406020
      },
      "electronics": {
        "est": 267,
        "ship": 36519766,
        "prod": 36714450,
        "va": 10433859
      },
      "transport": {
        "est": 79,
        "ship": 646295,
        "prod": 640424,
        "va": 247749
      },
      "auto": {
        "est": 705,
        "ship": 18889655,
        "prod": 18956493,
        "va": 6055655
      },
      "metals": {
        "est": 365,
        "ship": 38946594,
        "prod": 38792335,
        "va": 8024975
      },
      "refine": {
        "est": 21,
        "ship": 305055,
        "prod": 305735,
        "va": 110603
      },
      "chem": {
        "est": 297,
        "ship": 9108428,
        "prod": 9201459,
        "va": 3279556
      }
    },
    "38": {
      "id": "38",
      "name": "慶南",
      "manufacturing": {
        "est": 7571,
        "ship": 179478289,
        "prod": 180681991,
        "va": 59619574
      },
      "electronics": {
        "est": 112,
        "ship": 2557243,
        "prod": 2588270,
        "va": 966596
      },
      "transport": {
        "est": 745,
        "ship": 38278805,
        "prod": 39219114,
        "va": 12625697
      },
      "auto": {
        "est": 782,
        "ship": 25699650,
        "prod": 25662111,
        "va": 7268591
      },
      "metals": {
        "est": 456,
        "ship": 12933682,
        "prod": 12861386,
        "va": 3344909
      },
      "refine": {
        "est": 24,
        "ship": 490214,
        "prod": 493333,
        "va": 99037
      },
      "chem": {
        "est": 191,
        "ship": 2670003,
        "prod": 2666055,
        "va": 1007551
      }
    },
    "39": {
      "id": "39",
      "name": "濟州",
      "manufacturing": {
        "est": 230,
        "ship": 2188179,
        "prod": 2224208,
        "va": 1002277
      },
      "electronics": {
        "est": 2,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "transport": {
        "missing": true,
        "note": "本表無該市道列"
      },
      "auto": {
        "missing": true,
        "note": "本表無該市道列"
      },
      "metals": {
        "est": 1,
        "ship": null,
        "prod": null,
        "va": null,
        "suppressed": true
      },
      "refine": {
        "missing": true,
        "note": "本表無該市道列"
      },
      "chem": {
        "est": 13,
        "ship": 57978,
        "prod": 57874,
        "va": 24896
      }
    }
  }
};
