/* 議題：845 年瑪利亞之牆陷落。標出希干希納區突破口、托洛斯特區防線與撤退路線。 */
(function (P) {
  "use strict";
  P.issues = {
    items: [
      {
        id: "fall-845", label: "845 年陷落", glyph: "牆", color: "#a83a2a", layers: ["walls", "ports"],
        question: "845 年瑪利亞之牆陷落後，人類的防線如何收縮？",
        lead: "超大型巨人與鎧之巨人攻破希干希納區與瑪利亞之牆，人類棄守外環領土，退守至羅塞之牆內的托洛斯特區一帶。",
        points: [
          "希干希納區南門遭突破，瑪利亞之牆全區淪為巨人支配領域。",
          "難民與殘餘兵力沿南側幹道經托洛斯特區撤入羅塞之牆內，形成新的最前線。"
        ],
        metric: {
          label: "845 年陷落後防線定位",
          quality: "canon",
          categories: [
            { id: "core", label: "王都核心後方", color: "#5e3c7a" },
            { id: "frontline", label: "駐屯兵團新前線", color: "#b88a3b" },
            { id: "lost", label: "陷落撤離區", color: "#a83a2a" },
            { id: "outside", label: "牆外巨人領域", color: "#556158" }
          ],
          values: { "sina": "core", "rose": "frontline", "maria": "lost", "outside": "outside" }
        },
        regionNotes: {
          "sina": "王政與憲兵團駐守的核心區，接納少數權貴並維持既有秩序。",
          "rose": "成為人類對抗巨人的最前線，托洛斯特區承受主要防衛壓力。",
          "maria": "希干希納區遭攻破後全環棄守，淪為巨人淪陷區。",
          "outside": "長期處於人類控制之外，僅有調查兵團定期壁外調查（845 年後更難深入）。"
        },
        overlay: {
          lines: [
            {
              kind: "path",
              label: "845 年難民撤退路線（推測）",
              legend: "845 年希干希納區至托洛斯特區撤退路線（推測）",
              labelAt: [6.75, 41.80],
              coords: [[6.5, 41.15], [6.5, 41.80], [6.5, 42.45], [6.5, 43.25]]
            }
          ],
          points: [
            { kind: "event", label: "希干希納區突破口", lon: 6.5, lat: 41.15, note: "845 年超大型巨人踢破南門、鎧之巨人撞破內門的起點（原著設定；座標推測）。" },
            { kind: "pass", label: "托洛斯特區防線", lon: 6.5, lat: 42.45, note: "瑪利亞之牆陷落後，羅塞之牆南端最重要的前線甕城（原著設定；座標推測）。" }
          ]
        },
        sources: ["依《進擊的巨人》原著設定；部分分區數值與座標為推測／虛構。"]
      }
    ]
  };
})(window.MapKitPlace = window.MapKitPlace || {});
