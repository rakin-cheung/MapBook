/* 載入畫面：放在 <div id="mk-boot"> 之後同步載入。讓載入畫面跟著使用者選的畫面風格（與地圖同一個 localStorage 鍵）。
   地圖畫好後，js/map-kit.js 會把 #mk-boot 淡出並移除。 */
(function () {
  "use strict";
  if (typeof document === "undefined") return;
  var b = document.getElementById("mk-boot");
  if (!b) return;
  try {
    var s = window.localStorage.getItem("mapkit.skin");
    if (s && s !== "ck3" && /^[a-z0-9-]+$/.test(s)) { b.classList.add("skin-" + s); b.classList.add("mk-skinned"); }
  } catch (e) {}
  /* 從目錄或上層地圖飛進來時，不再顯示標題動畫，直接接上前一頁的暗場 */
  try { if (window.sessionStorage.getItem("mapkit.nav")) b.classList.add("is-handoff"); } catch (e2) {}
})();
