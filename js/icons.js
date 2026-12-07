/* 地圖標記圖示。設計師切圖在 icons/cut/<檔名>.png，以 imageSrc 優先顯示。
   每個符號都有 data-icon 槽位。無切圖時回退為下方線稿。 */
(function (global) {
  "use strict";
  global.MapKitIcons = {
    /* Okabe–Ito 色相：港口藍、石灰石橘、無煙煤黑、鐵礦朱、稻米綠、漁業青 */
    port: {
      label: "港口",
      fill: "#0072B2",
      stroke: "#f3f8fc",
      imageSrc: "icons/cut/marker-port.png",
      shapes: [
        { d: "M2.5 15 L5 19.5 H19 L21.5 15 H16.2 L15 10.5 H9 L7.8 15 Z", fill: "#0072B2" },
        { d: "M9 10.5 V7.5 H15 V10.5 Z", fill: "#005A8C" },
        { d: "M11.2 7.5 V4.5 H12.8 V7.5 Z", fill: "#003F66" }
      ]
    },
    limestone: {
      label: "石灰石",
      fill: "#E69F00",
      stroke: "#f8f1d8",
      imageSrc: "icons/cut/marker-limestone.png",
      shapes: [
        { d: "M4 19.5 H20 L17.2 15.2 H6.8 Z", fill: "#E69F00" },
        { d: "M6.2 15.2 H17.8 L15.2 11.2 H8.8 Z", fill: "#C98900" },
        { d: "M8.8 11.2 H15.2 L13.4 7.6 H10.6 Z", fill: "#A87200" }
      ]
    },
    coal: {
      label: "無煙煤",
      fill: "#222",
      stroke: "#f0ece4",
      imageSrc: "icons/cut/marker-anthracite.png",
      shapes: [
        { d: "M12 2.8 L21 9 L18.5 19.5 L7 21.2 L3 12.5 L7.5 5 Z", fill: "#2A2A2A" },
        { d: "M12 2.8 L13.5 11.5 L7 21.2 L3 12.5 L7.5 5 Z", fill: "#444" }
      ]
    },
    iron: {
      label: "鐵礦",
      fill: "#D55E00",
      stroke: "#fde8d8",
      imageSrc: "icons/cut/marker-iron.png",
      shapes: [
        { d: "M7 7.2 H17 L21 17.2 H3 Z", fill: "#D55E00" },
        { d: "M8 7.2 V5.6 H16 V7.2 Z", fill: "#B34D00" }
      ]
    },
    rice: {
      label: "稻米",
      fill: "#009E73",
      stroke: "#e8f7f1",
      imageSrc: "icons/cut/marker-rice.png",
      shapes: [
        { d: "M12 22 V8", fill: "none", stroke: "#046649", "stroke-width": 1.6, "stroke-linecap": "round" },
        { d: "M12 10 Q7.2 8.6 7.6 13 Q10.8 13.2 12 11.2 Z", fill: "#009E73" },
        { d: "M12 13.2 Q6.4 12.6 7 17 Q10.8 16.4 12 14.4 Z", fill: "#009E73" },
        { d: "M12 10 Q16.8 8.6 16.4 13 Q13.2 13.2 12 11.2 Z", fill: "#14B084" },
        { d: "M12 13.2 Q17.6 12.6 17 17 Q13.2 16.4 12 14.4 Z", fill: "#14B084" },
        { d: "M12 8 Q10.6 6 12 4.2 Q13.4 6 12 8 Z", fill: "#00785A" }
      ]
    },
    fish: {
      label: "漁業",
      fill: "#56B4E9",
      stroke: "#eaf6fc",
      imageSrc: "icons/cut/marker-fish.png",
      shapes: [
        { d: "M3 12 C5.5 6.8 13 6.2 18.5 12 C13 17.8 5.5 17.2 3 12 Z", fill: "#56B4E9" },
        { d: "M18.2 12 L23 7.2 V16.8 Z", fill: "#2C9AD4" },
        { type: "circle", cx: 7.2, cy: 11, r: 1.15, fill: "#12364A" }
      ]
    },
    airportIntl: {
      label: "國際機場",
      fill: "#2A3238",
      stroke: "#f4ede0",
      shapes: [
        { type: "circle", cx: 12, cy: 12, r: 10.2, fill: "#F4EDE0" },
        { type: "circle", cx: 12, cy: 12, r: 9.1, fill: "none", stroke: "#2A3238", "stroke-width": 1.2 },
        { d: "M12 4.2 L13.1 10.2 L20.5 9.4 L21 11.2 L13.2 13.1 L15.6 19.6 L13.7 20.3 L12 14.6 L10.3 20.3 L8.4 19.6 L10.8 13.1 L3 11.2 L3.5 9.4 L10.9 10.2 Z", fill: "#2A3238" }
      ]
    },
    airportDom: {
      label: "國內機場",
      fill: "#4A5560",
      stroke: "#f4ede0",
      shapes: [
        { type: "circle", cx: 12, cy: 12, r: 9.2, fill: "#F4EDE0" },
        { d: "M12 5 L12.9 10.4 L19.6 9.8 L20 11.3 L13 13 L15 18.8 L13.3 19.4 L12 14.2 L10.7 19.4 L9 18.8 L11 13 L4 11.3 L4.4 9.8 L11.1 10.4 Z", fill: "#4A5560" }
      ]
    },
    /* 工具列按鈕切圖（深色面板用淺色板）。無對應切圖的視圖按鈕只用文字。 */
    buttons: {
      "btn-layer-ports": "icons/cut/btn-layer-ports.png",
      "btn-layer-materials": "icons/cut/btn-layer-materials.png",
      "btn-layer-industry": "icons/cut/btn-layer-industry.png",
      "btn-view-overview": "icons/cut/btn-view-overview.png",
      "btn-view-rice": "icons/cut/btn-view-rice.png",
      "btn-view-fish": "icons/cut/btn-view-fish.png",
      "btn-reset-view": "icons/cut/btn-reset-view.png",
      "btn-help": "icons/cut/btn-help.png",
      "btn-sources": "icons/cut/btn-sources.png"
    }
  };
})(window);
