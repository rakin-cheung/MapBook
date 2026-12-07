#!/usr/bin/env node
/* 檢查哪些出處「該有新數據了」（只讀、離線，不改任何檔）。
   用法：node tools/check-fresh.js                 掃描所有 places/<id>/sources.js
         node tools/check-fresh.js world korea     只看這幾個地方包
         node tools/check-fresh.js --today=2027-03-01 --strict
   規則：上次日期（published 發布日，沒有就用 accessed 查閱日）＋ cadence 更新週期 ＝ 預計下次；今天已過就列為「該更新了」。
   缺 cadence 或缺日期的出處列為「無法判斷」，這就是要補的出處欄位（格式見 docs/agents/contracts.md〈出處欄位〉）。
   --strict：有「該更新了」時結束碼為 1（給定時工作用）。 */
"use strict";
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.join(__dirname, "..");
var args = process.argv.slice(2);
var strict = args.indexOf("--strict") >= 0;
var todayArg = (args.filter(function (a) { return a.indexOf("--today=") === 0; })[0] || "").slice(8);
var today = todayArg ? new Date(todayArg + "T00:00:00Z") : new Date();
if (isNaN(today)) { console.error("--today 要寫成 YYYY-MM-DD"); process.exit(2); }
var only = args.filter(function (a) { return a.indexOf("--") !== 0; });

var MONTHS = { monthly: 1, quarterly: 3, yearly: 12, biennial: 24, "census-5y": 60, "census-10y": 120 };
var LABEL = { monthly: "每月", quarterly: "每季", yearly: "每年", biennial: "每兩年", "census-5y": "5 年普查", "census-10y": "10 年普查", irregular: "不定期", static: "不再更新" };

function parseDate(s) {
  var m = String(s || "").match(/^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/);
  if (!m) return null;
  /* 只有年份當作年中、只有年月當作月中，不早報也不晚報太多 */
  return new Date(Date.UTC(+m[1], m[2] ? +m[2] - 1 : 6, m[3] ? +m[3] : m[2] ? 15 : 1));
}
function addMonths(d, n) { var x = new Date(d); x.setUTCMonth(x.getUTCMonth() + n); return x; }
function ymd(d) { return d.toISOString().slice(0, 10); }
function load(id, file) {
  var f = path.join(ROOT, "places", id, file);
  if (!fs.existsSync(f)) return null;
  var sb = {}; sb.window = sb; vm.createContext(sb);
  try { vm.runInContext(fs.readFileSync(f, "utf8"), sb, { filename: file }); } catch (e) { return null; }
  return sb.MapKitPlace || null;
}

var ids = fs.readdirSync(path.join(ROOT, "places")).filter(function (d) {
  return fs.existsSync(path.join(ROOT, "places", d, "sources.js")) && (!only.length || only.indexOf(d) >= 0);
});
if (!ids.length) { console.log("找不到要檢查的 sources.js"); process.exit(0); }

var overdueTotal = 0, unknownTotal = 0;
console.log("今天 " + ymd(today) + "；檢查 " + ids.length + " 個地方包\n");
ids.forEach(function (id) {
  var P = load(id, "sources.js") || {};
  var items = Array.isArray(P.sources) ? P.sources : (P.sources && P.sources.items) || [];
  var overdue = [], ok = [], unknown = [], other = [];
  items.forEach(function (s) {
    var name = (s.id ? s.id + " " : "") + (s.title || "（無標題）");
    if (s.from) { other.push(name + "：跟著 " + s.from + " 地方包更新"); return; }
    if (!s.cadence) { unknown.push(name + "：缺 cadence"); return; }
    if (!MONTHS[s.cadence]) { other.push(name + "：" + (LABEL[s.cadence] || s.cadence)); return; }
    var base = parseDate(s.published) || parseDate(s.accessed);
    if (!base) { unknown.push(name + "：缺 published／accessed"); return; }
    var due = addMonths(base, MONTHS[s.cadence]);
    var days = Math.round((today - due) / 864e5);
    var line = name + "（" + LABEL[s.cadence] + "，上次 " + ymd(base).slice(0, s.published && String(s.published).length < 10 ? String(s.published).length : 10) + "）";
    if (days > 0) overdue.push(line + "：過了預計時間 " + days + " 天" + (s.api ? "；可用 api 直接查" : ""));
    else ok.push(line + "：下次約 " + ymd(due).slice(0, 7));
  });

  /* 歷年數列：最後一年有數字的年份，比出處寫的 dataYear 舊就提醒重建 */
  var H = load(id, "history.js");
  var hist = H && H.history;
  var histNotes = [];
  if (hist && hist.items) {
    var byId = {};
    items.forEach(function (s) { if (s.id) byId[s.id] = s; });
    Object.keys(hist.items).forEach(function (k) {
      var it = hist.items[k], years = it.years || hist.years || [], last = -1;
      Object.keys(it.values || {}).forEach(function (rid) {
        (it.values[rid] || []).forEach(function (v, i) { if (v != null && i > last) last = i; });
      });
      var src = it.src && byId[it.src];
      if (last >= 0 && src && src.dataYear && years[last] < src.dataYear - 1) histNotes.push(k + "：數列到 " + years[last] + "，出處寫 " + src.dataYear);
    });
  }

  overdueTotal += overdue.length;
  unknownTotal += unknown.length;
  console.log("■ " + id + "：" + items.length + " 條出處 · 該更新 " + overdue.length + " · 正常 " + ok.length + " · 無法判斷 " + unknown.length);
  overdue.forEach(function (t) { console.log("  該更新了  " + t); });
  ok.forEach(function (t) { console.log("  正常      " + t); });
  other.forEach(function (t) { console.log("  —         " + t); });
  histNotes.forEach(function (t) { console.log("  數列偏舊  " + t); });
  if (unknown.length) {
    unknown.slice(0, 4).forEach(function (t) { console.log("  無法判斷  " + t); });
    if (unknown.length > 4) console.log("  無法判斷  …另 " + (unknown.length - 4) + " 條");
  }
  console.log("");
});
console.log("合計：該更新 " + overdueTotal + " 條；無法判斷 " + unknownTotal + " 條（補 cadence 與 published 後才能判斷）");
process.exit(strict && overdueTotal ? 1 : 0);
