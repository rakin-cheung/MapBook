# 世界地圖剩餘國家包 — 交接說明

寫作時間：2026-12-07（台北時間）。給要接著做國家包的人或 AI。這不是產品規格，細節以手冊與各包出處為準。

## 現況

- 正本：`/workspace/map-kit/`（一套零依賴 HTML／SVG 地圖集；根目錄 `index.html` 只做目錄，不要覆寫成單張地圖頁）。
- 世界底圖：`places/world/`。有詳圖的國家靠 `places/world/indicators.js` 的 `place` 欄與各國 `config.parent` 雙向連結。
- 世界圖一共 **178** 個地區（不全是主權國家）。截至 2026-12-07 爭議區交完時：
  - **172** 個已有詳圖，且已連上世界圖。世界圖裡有 GDP 的地區都已連上。
  - **6** 個沒有 GDP，仍未做：北韓 PRK、西撒哈拉 ESH、福克蘭群島 FLK、法屬南部領地 ATF、北賽普勒斯 CYN、索馬利蘭 SOL。沒有可靠來源就不要編造數字。
- 有 GDP 的爭議區已做完。不要自動做上面 6 個無 GDP 的地區。北賽普勒斯不要畫進賽普勒斯的可選區，索馬利蘭不要畫進索馬利亞的可選區。

## 必讀

先讀，再動手：

- `docs/agents/handbook-real-place-data.md` — 真實地方資料手冊（第一步要齊什麼）
- `docs/agents/playbook-real-place.md` — 新建真實地方包
- `docs/agents/playbook-world.md` — 世界圖連結與重建
- 需要時再看 `playbook-data.md`、`playbook-layers.md`、`contracts.md`

加或改包之後：

```bash
node tools/build-catalog.js
node tools/build-world.js
node tools/check-place.js <id>
node tools/check-place.js world
```

目標是該包與世界圖都通過、盡量 0 WARN。不要順便去修既有、與本題無關的 WARN（例如新加坡檔案卡片、世界圖既有頂點提示）。

引擎 `js/map-kit.js` 的 md5 必須維持 `3311c5e122c3e049fa0840ea09e28404`。沒有使用者同意或手冊要求，不要改引擎。

## 使用者已定、必須遵守

- 介面文案用繁體中文。離線 `file://` 必須能開。
- **只交本機正本**。不要上傳 deed.page，也不要刪已有的臨時站。可準備精簡包（world＋本包＋engine／完整 `icons/`），但不要 PUT。不要覆寫正本根目錄 `index.html`。zip 或拷到使用者磁碟，只在他要求時做。
- 數字與位置都要有出處與年份。查不到就標無資料（`null`），不要發明，不要按人口或其他比例把全國數字攤到各區，也不要把「未分配／Extra-Regio／海外／No distribuido」攤進已畫的區。
- 沒有可再散布的地區 GDP／GVA 時：改模式名稱（不要叫 GDP），各單位無資料，全國數字只寫摘要。可用手冊允許的次佳官方指標（家戶所得、稅收、普查產出等），並改名。
- 中大型國家做手冊**第一步**：範圍與邊界、人口與面積、經濟、產業、有官方表才做的農糧、有官方表才做的物流／港口。小國或資料難找時，可只做基本內容（範圍、邊界、人口、面積；經濟比照上條）。
- 港口：有官方分單位噸數表時，沒有已列港的單位記 0，不是無資料；表上空白或隱藏才是無資料。沒有分單位表時，各單位一律無資料（不要填假 0），全國噸數只寫摘要。內陸國亦同。
- 不畫地鐵／輕軌。公路只畫幹線。可選圖層預設關閉。不手繪山區。
- 單位對齊官方帳戶年代，不要把舊表數字拆到新行政區。殘差只寫摘要。
- 鄰境用 `contextLand`：不可選、不著色、不入本國統計。爭議或他國已在世界圖獨立列出的地區，不要畫成本國無爭議可選區；官方數字若包含或排除該地，寫在摘要並註明。這不是主權判斷。不要在未獲指派時順便改另一國的包。
- 飛地、離島用真實座標，必要時加大 `config.outPad`。不要造陸橋，也不要為了插圖去改引擎。引擎目前不能處理跨 180° 經線的幾何（紐西蘭查塔姆群島因此未畫入，官方數字留在坎特伯里，見 `places/new-zealand/`）。
- 歐洲按國家分開做，不要做成一個歐盟／NUTS 總包。目錄沒有「中美洲」或「加勒比」組：中美洲與加勒比海地區用 `north-america`。
- 介面名稱跟世界圖走（例如象牙海岸、迦納、克羅地亞、剛果民主共和國）。
- 一次只做當前題目。做完就停，等真實反饋，不要自行開視覺大修、WebGL 重寫或全國遊戲地圖平台。
- 平行建包時，只寫自己的 `places/<id>/`，重建目錄與世界圖時不要蓋掉其他新包的條目。

## 目錄組

在該包 `config.js` 的 `catalog` 指定，`order` 不要跟同組既有包重複：

`east-asia`、`southeast-asia`、`south-asia`、`central-asia`、`middle-east`、`europe`、`north-america`、`south-america`、`oceania`、`africa`。

## 已做包裡、接著做時不要互相矛盾的例子

- 中國 `china`：只畫中國大陸 31 個省級單位；臺灣、香港、澳門不是該包的可選區（後三者已有獨立包或獨立處理）。
- 塞爾維亞 `serbia`：世界圖已有科索沃 XKX；科索沃是 contextLand，不是塞爾維亞可選區。不要把科索沃併進塞爾維亞包。
- 委內瑞拉：世界圖已有蓋亞 GUY；不要把埃塞奎博畫成委內瑞拉無爭議可選區。
- 摩洛哥／烏克蘭／阿根廷／古巴／瓜地馬拉／巴基斯坦等：爭議或特殊管轄已在各包摘要註明，不要改寫既有處理，也不要去改美國包來畫關塔那摩。
- 波多黎各是美國未建制領土，不是主權國家；已註明，且未改 `places/us/`。
- 阿爾及利亞停在 48 省帳戶年代；安哥拉地區 GDP 對齊 18 省，未改畫 2025 年新省並回推。

各包的單位、年份、缺漏寫在該包 `sources.js`、摘要與 `ATTRIBUTION.md`（若有）。

## 已連上世界圖的包

格式：世界圖 id、中文名、資料夾。

IND 印度 `india`；CHN 中國 `china`；USA 美國 `us`；JPN 日本 `japan`；DEU 德國 `germany`；GBR 英國 `uk`；FRA 法國 `france`；ITA 義大利 `italy`；RUS 俄羅斯 `russia`；CAN 加拿大 `canada`；BRA 巴西 `brazil`；ESP 西班牙 `spain`；MEX 墨西哥 `mexico`；AUS 澳洲 `australia`；TUR 土耳其 `turkey`；IDN 印度尼西亞 `indonesia`；NLD 荷蘭 `netherlands`；SAU 沙烏地阿拉伯 `saudi`；IRL 愛爾蘭 `ireland`；BEL 比利時 `belgium`；POL 波蘭 `poland`；CHE 瑞士 `switzerland`；ARG 阿根廷 `argentina`；SWE 瑞典 `sweden`；ISR 以色列 `israel`；AUT 奧地利 `austria`；THA 泰國 `thailand`；ARE 阿聯 `uae`；NOR 挪威 `norway`；VNM 越南 `vietnam`；PHL 菲律賓 `philippines`；DNK 丹麥 `denmark`；COL 哥倫比亞 `colombia`；BGD 孟加拉 `bangladesh`；ROU 羅馬尼亞 `romania`；ZAF 南非 `south-africa`；PAK 巴基斯坦 `pakistan`；CZE 捷克 `czechia`；PRT 葡萄牙 `portugal`；EGY 埃及 `egypt`；CHL 智利 `chile`；IRN 伊朗 `iran`；FIN 芬蘭 `finland`；NGA 奈及利亞 `nigeria`；KAZ 哈薩克 `kazakhstan`；PER 秘魯 `peru`；GRC 希臘 `greece`；NZL 新西蘭 `new-zealand`；IRQ 伊拉克 `iraq`；DZA 阿爾及利亞 `algeria`；MAR 摩洛哥 `morocco`；QAT 卡達 `qatar`；UKR 烏克蘭 `ukraine`；HUN 匈牙利 `hungary`；UZB 烏茲別克 `uzbekistan`；KWT 科威特 `kuwait`；SVK 斯洛伐克 `slovakia`；KEN 肯亞 `kenya`；PRI 波多黎各 `puerto-rico`；DOM 多明尼加 `dominican-republic`；BGR 保加利亞 `bulgaria`；ECU 厄瓜多爾 `ecuador`；GHA 迦納 `ghana`；ETH 衣索比亞 `ethiopia`；AGO 安哥拉 `angola`；GTM 瓜地馬拉 `guatemala`；OMN 阿曼 `oman`；HRV 克羅地亞 `croatia`；LKA 斯里蘭卡 `sri-lanka`；CUB 古巴 `cuba`；CRI 哥斯大黎加 `costa-rica`；LUX 盧森堡 `luxembourg`；SRB 塞爾維亞 `serbia`；CIV 象牙海岸 `cote-divoire`；KOR 韓國 `korea`；TWN 臺灣 `taiwan`；HKG 香港 `hongkong`；SGP 新加坡 `singapore`；MYS 馬來西亞 `malaysia`；VEN 委內瑞拉 `venezuela`；LTU 立陶宛 `lithuania`；BLR 白俄羅斯 `belarus`；COD 剛果民主共和國 `congo-drc`；SVN 斯洛維尼亞 `slovenia`；LVA 拉脫維亞 `latvia`；EST 愛沙尼亞 `estonia`；ISL 冰島 `iceland`；PAN 巴拿馬 `panama`；HND 宏都拉斯 `honduras`；SLV 薩爾瓦多 `el-salvador`；NIC 尼加拉瓜 `nicaragua`；BLZ 貝里斯 `belize`；HTI 海地 `haiti`；JAM 牙買加 `jamaica`；BHS 巴哈馬 `bahamas`；TTO 千里達及托巴哥 `trinidad-and-tobago`；BOL 玻利維亞 `bolivia`；PRY 巴拉圭 `paraguay`；URY 烏拉圭 `uruguay`；SUR 蘇利南 `suriname`；KHM 柬埔寨 `cambodia`；LAO 寮國 `laos`；TLS 東帝汶 `timor-leste`；BRN 汶萊 `brunei`；MNG 蒙古國 `mongolia`。

另有範本 `places/demo-fantasy/`，不是現實國家包。

（上面為交接用清單；以 `places/world/indicators.js` 裡有 `place` 的列為準。古巴世界圖 GDP 年份是 2020，其餘多數是 WDI 2025 名目美元，排名不要另編一套。）

## 第 17 批（已交完）

| 資料夾 | 世界圖 | 目錄組 | 注意 |
|---|---|---|---|
| `venezuela` | VEN 委內瑞拉 | south-america | 埃塞奎博／蓋亞見上文 |
| `lithuania` | LTU 立陶宛 | europe | 單位對齊 Eurostat／官方帳戶年代 |
| `belarus` | BLR 白俄羅斯 | europe | 官方站若難開，缺漏就標明，不要編造 |
| `congo-drc` | COD 剛果民主共和國 | africa | 26 省或舊 11 省對齊帳戶，不要混用；不要做成剛果共和國 COG |

## 歐洲四國（已交完；下一階段不要自動開）

GISCO NUTS 2024 區界，Eurostat 區域帳。沒有鐵路、公路、陰影、盾徽、議題。大陸三國有 `contextLand`；冰島沒有相連陸地。

| 資料夾 | 世界圖 | 目錄組 | 注意 |
|---|---|---|---|
| `slovenia` | SVN 斯洛維尼亞 | europe order 61 | 12 個 NUTS-3，人口／GDP／產業 2024。穀物只到 NUTS-2，細區無資料。科佩爾港全在濱海喀斯特，其餘有列港的區記 0 |
| `latvia` | LVA 拉脫維亞 | europe order 62 | 著色用 2023（2024 五區 GDP 未公布）。面積與港口是 2024。穀物無分區。Extra-Regio LVZZ 不攤進五區 |
| `estonia` | EST 愛沙尼亞 | europe order 63 | 2024。穀物無分區。分港保密，五區港口無資料，全國噸數只在摘要 |
| `iceland` | ISL 冰島 | europe order 64 | Eurostat 無地區 GDP，停在全國一區。穀物與海港是全國數，畫在這一區上 |

## 中美加勒比薄覆蓋（已交完）

`tools/scaffold-place.js` 已可用。這 9 國各區人口、面積、地區經濟、產業、農糧、港口都是無資料，全國世界銀行數字只在摘要。沒有鐵路、公路、陰影、盾徽、議題，也不做人均模式。目錄組 `north-america`，order 81–89。

| 資料夾 | 世界圖 | 注意 |
|---|---|---|
| `panama` | PAN 巴拿馬 | geoBoundaries 2017，13 區（含三個特區）。鄰國：哥斯大黎加、哥倫比亞。授權是 ODbL 1.0，不是 CC BY |
| `honduras` | HND 宏都拉斯 | 18 區。鄰國：瓜地馬拉、薩爾瓦多、尼加拉瓜。ODbL 1.0 |
| `el-salvador` | SLV 薩爾瓦多 | 14 區，2021。鄰國：瓜地馬拉、宏都拉斯。CC BY-SA 2.0 |
| `nicaragua` | NIC 尼加拉瓜 | geoBoundaries 缺 5 省，改用 Natural Earth 10m 的 17 區（公有領域）。大西洋南北區圖上仍是舊名 |
| `belize` | BLZ 貝里斯 | 6 區，2006。鄰國：墨西哥、瓜地馬拉。CC BY 2.5 |
| `haiti` | HTI 海地 | 10 區。鄰國：多明尼加。ODbL 1.0 |
| `jamaica` | JAM 牙買加 | 14 區，2011。島，沒有相連陸地。CC BY-SA 2.0 |
| `bahamas` | BHS 巴哈馬 | 32 區，界線年代 2017–2020。島，沒有相連陸地。CC BY 4.0。世界圖名目 GDP 年是 2024 |
| `trinidad-and-tobago` | TTO 千里達及托巴哥 | 14 區，2017。島，沒有相連陸地。ODbL 1.0 |

## 南美薄覆蓋（已交完）

沿用 `tools/scaffold-place.js`。這 4 國各區人口、面積、地區經濟、產業、農糧、港口都是無資料，全國世界銀行數字只在摘要。沒有鐵路、公路、陰影、盾徽、議題，也不做人均模式。目錄組 `south-america`，order 46–49（委內瑞拉是 45）。

| 資料夾 | 世界圖 | 注意 |
|---|---|---|
| `bolivia` | BOL 玻利維亞 | geoBoundaries 2015，9 個省。鄰國：秘魯、巴西、巴拉圭、阿根廷、智利。Public Domain（GeoBolivia）。內陸，貨櫃無資料 |
| `paraguay` | PRY 巴拉圭 | 18 區（17 省加亞松森），2012。鄰國：玻利維亞、巴西、阿根廷。CC BY 4.0。貨櫃年是 2020 |
| `uruguay` | URY 烏拉圭 | 19 個省，2017。鄰國：阿根廷、巴西（南面是海）。ODbL 1.0 |
| `suriname` | SUR 蘇利南 | 10 個區，2017。鄰國：圭亞那、法屬圭亞那、巴西。ODbL 1.0。可選區是蘇利南自己的區，不含埃塞奎博。法屬圭亞那只是鄰境標籤，不是新的可選國 |

## 東南亞與蒙古薄覆蓋（已交完）

沿用 `tools/scaffold-place.js`。這 5 國各區人口、面積、地區經濟、產業、農糧、港口都是無資料，全國世界銀行數字只在摘要。沒有鐵路、公路、陰影、盾徽、議題，也不做人均模式。柬埔寨、寮國、東帝汶、汶萊在 `southeast-asia`，order 71–74（馬來西亞是 70）。蒙古國在 `east-asia`，order 70（香港是 60）。

| 資料夾 | 世界圖 | 注意 |
|---|---|---|
| `cambodia` | KHM 柬埔寨 | geoBoundaries 2017，25 區。鄰國：泰國、寮國、越南。ODbL 1.0 |
| `laos` | LAO 寮國 | 18 省（含永珍市與永珍省），2017。鄰國：中國、緬甸、泰國、柬埔寨、越南。ODbL 1.0。內陸，貨櫃無資料 |
| `timor-leste` | TLS 東帝汶 | 13 區，2017。鄰國：印度尼西亞。歐庫西是飛地，沒有陸橋。ODbL 1.0。阿陶羅島畫在帝力裡；2022 年起它是獨立市，這張圖沒有拆出來。貨櫃年是 2019，產業占比是 2024 |
| `brunei` | BRN 汶萊 | 4 區，2007，Public Domain（Wikimedia Commons）。淡布隆與本土之間是馬來西亞，沒有陸橋。貨櫃年是 2023 |
| `mongolia` | MNG 蒙古國 | 22 區（21 省加烏蘭巴托），2017。鄰國：俄羅斯、中國。ODbL 1.0。內陸，貨櫃無資料 |

## 其餘 51 國薄覆蓋（已交完）

沿用 `tools/scaffold-place.js`。這 51 國各區人口、面積、地區經濟、產業、農糧、港口都是無資料，全國世界銀行數字只在摘要。沒有鐵路、公路、陰影、盾徽、議題，也不做人均模式。巴爾幹四國依這次指示做成薄覆蓋，沒有改做 Eurostat 第一步。

目錄：大洋洲 order 30–70（巴布亞紐幾內亞、斐濟、索羅門群島、萬那杜、新喀里多尼亞）；中亞 30–50（吉爾吉斯、塔吉克、土庫曼）；歐洲 65–68（阿爾巴尼亞、波士尼亞與赫塞哥維納、北馬其頓、蒙特內哥羅）；北美 90（格陵蘭）；中東 26–27（約旦、黎巴嫩）；南亞 30–40（尼泊爾、不丹）；非洲 53–86（突尼西亞、吉布地，以及其餘撒哈拉以南 32 國，資料夾 `congo-republic` 是剛果共和國）。

區界大多是 geoBoundaries gbOpen ADM1，授權以各國 `sources.js` 為準，不是一律 CC BY。下面這些沒有照那份檔原樣畫：

| 資料夾 | 注意 |
|---|---|
| `fiji` | 換日線以西的勞群島小島沒有畫入。2006 年界線沒有羅圖馬 |
| `new-caledonia` | geoBoundaries 沒有 ADM1，改用 Natural Earth 10m 的 3 省 |
| `niger` | geoBoundaries 把大區併在一起，改用 Natural Earth 的 8 區 |
| `mozambique` | 馬普托市從馬普托省分開，用 Natural Earth |
| `north-macedonia` | geoBoundaries 只有 2 區，改用 Natural Earth 的 84 個市鎮，含後來已合併的舊市鎮 |
| `uganda` / `malawi` | 畫的是傳統大區（4 個、3 個），不是縣 |
| `mali` | 梅納卡、陶代尼沒有拆出來 |
| `kyrgyzstan` | 比什凱克、奧什市沒有從州裡拆出來 |
| `turkmenistan` | 阿什哈巴德畫在阿哈爾裡 |
| `nepal` | 界線檔用城市名，圖上科西、馬德西是現用省名 |
| `namibia` | 卡普里維現稱贊比西；卡萬戈還沒拆成東、西。零面積的 Cunene 已略過 |
| `sierra-leone` | 2017 年的西北省沒有從 2014 年界線拆開 |
| `greenland` | 東北格陵蘭國家公園單獨成區，不是市鎮 |
| `mauritania` | 努瓦克肖特後來拆成三區，界線仍是一區 |
| `montenegro` | 2017 年市鎮界，後來分出的市鎮沒有拆開 |

島嶼沒有相連陸地：斐濟、索羅門群島、萬那杜、新喀里多尼亞、格陵蘭、馬達加斯加。其餘有陸鄰的，鄰國只作不可選陸地。

## 爭議區（已交完；無 GDP 的 6 個不要自動開）

賽普勒斯先查了 Eurostat：`nama_10r_3gdp` 只有 CY000 一區，數字與全國相同，所以做滿第一步，畫在政府管治範圍這一區。北賽普勒斯不畫成可選區。科索沃在同一張表沒有資料，做成自己的薄覆蓋，沒有併進塞爾維亞。

其餘 14 國是薄覆蓋：各區人口、面積、地區經濟、產業、農糧、港口都是無資料，全國世界銀行數字只在摘要。沒有鐵路、公路、陰影、盾徽、議題，也不做人均模式。

| 資料夾 | 世界圖 | 目錄 | 注意 |
|---|---|---|---|
| `georgia` | GEO 喬治亞 | europe 69 | 12 區，2015。阿布哈茲留在圖內。南奧塞梯沒有拆出 |
| `moldova` | MDA 摩爾多瓦 | europe 70 | 37 區，2020。外涅斯特、本德爾留在圖內 |
| `armenia` | ARM 亞美尼亞 | europe 71 | 11 區，2005。不含卡拉巴赫 |
| `azerbaijan` | AZE 亞塞拜然 | europe 72 | 只有本部與納希契凡。卡拉巴赫在本部裡。不造陸橋 |
| `kosovo` | XKX 科索沃 | europe 73 | 7 區，2021。Eurostat 無地區帳 |
| `cyprus` | CYP 賽普勒斯 | europe 74 | Eurostat 2024 一區。北賽普勒斯只是鄰境 |
| `syria` | SYR 敘利亞 | middle-east 28 | 14 省，2017。行政界，不是控制範圍 |
| `palestine` | PSE 巴勒斯坦 | middle-east 29 | 約旦河西岸與加薩。不造陸橋，不改以色列 |
| `yemen` | YEM 葉門 | middle-east 30 | 22 區，2017。含索科特拉 |
| `afghanistan` | AFG 阿富汗 | south-asia 50 | 34 省，2007 |
| `myanmar` | MMR 緬甸 | southeast-asia 75 | geoBoundaries 缺欽邦、克耶邦，改 Natural Earth 14 區。內比都沒有拆出 |
| `guyana` | GUY 圭亞那 | south-america 50 | 10 區含埃塞奎博行政區。不改委內瑞拉 |
| `libya` | LBY 利比亞 | africa 87 | 22 區，2021。geoBoundaries 來源標為 Natural Earth |
| `sudan` | SDN 蘇丹 | africa 88 | 19 區，2020。阿卜耶伊單獨成區，不畫進南蘇丹 |
| `south-sudan` | SSD 南蘇丹 | africa 89 | 10 州，2020。不含阿卜耶伊 |
| `somalia` | SOM 索馬利亞 | africa 90 | 13 區。索馬利蘭五區只作鄰境 |

區界授權以各國 `sources.js` 為準。這不是主權判斷，也不改鄰國既有的包。

## 下一階段（這次不做）

世界圖有 GDP 的地區都已有詳圖。剩下 6 個沒有 GDP，未獲准不要開始，也不要編造數字：北韓、西撒哈拉、福克蘭群島、法屬南部領地、北賽普勒斯、索馬利蘭。

科索沃已是自己的包。圭亞那不要再改 `places/venezuela/` 的埃塞奎博處理。完整名單以活抽 `places/world/indicators.js` 為準。
