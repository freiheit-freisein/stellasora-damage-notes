// 素質 Lv7〜9（徽章でレベルが上がる分）の確定値を、確認ページの結果（data/pot_check.js の fix）から抜き出して data/pot_lv79.js を作る。
// 計算機（sim_pots.js）は、ここに値がある数字は、直前の差で延長した推定ではなくこの値を使う（効果の over より優先）。
// 以前は確定しても計算に入っておらず、例: 彗星の構え Lv7 は確定 20% なのに、延長の 20.7% で計算していた（2026-12-06）。
// 出力: window.POT_LV79 = { 巡遊者の英語名: { 素質の英語名: { 数字の番号: { 7: 値, 8: 値, 9: 値 } } } }
// 使い方: node tools/make_pot_lv79.js （pot_check.js を更新したら作り直す）
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = global;
require(path.join(root, "data", "pot_check.js"));
const out = {};
let n = 0;
for (const [ten, tk] of Object.entries(window.POT_CHECK || {})) {
  for (const [pn, c] of Object.entries(tk)) {
    if (!c || !c.fix) continue;
    for (const [i, lvs] of Object.entries(c.fix)) {
      if (!/^\d+$/.test(i)) continue;   // 「s番号」はスキルLvごとの数字（素質のLvではない）
      const o = {};
      for (const lv of [7, 8, 9]) {
        const x = lvs[lv];
        if (!x) continue;
        const v = parseFloat(String(x.v).replace(/[%％,\s]/g, ""));
        if (isFinite(v)) { o[lv] = v; n++; }
      }
      if (!Object.keys(o).length) continue;
      ((out[ten] = out[ten] || {})[pn] = out[ten][pn] || {})[i] = o;
    }
  }
}
const s = "// 自動生成（tools/make_pot_lv79.js）。素質 Lv7〜9 の確定値（data/pot_check.js の fix から）\nwindow.POT_LV79 = " + JSON.stringify(out) + ";\n";
fs.writeFileSync(path.join(root, "data", "pot_lv79.js"), s);
console.log("data/pot_lv79.js:", Object.keys(out).length, "人", n, "個");
