// スキルの確定値（data/sk_check.js の fix）を data/sk_fix.js に抜き出す。突き合わせ（--report）もここでする。
// 計算は data/sk_fix.js を data/trekkers.js・data/trekkers_new.js のすぐあとに読み、
//   Lv1〜10 は TREKKERS の skills[].nums をその値で上書きし（英語Wikiの値より確定値が優先）、
//   Lv11〜13 は skills[].hi[数字の番号][Lv] に入れる（sim_engine.js の skillVal・edit_ui.js の lvRatio が、延長の推定より先に見る）。
// 確定していない Lv は今の値のまま（間を推定で埋めない）。「p」付きの数字（控えだけにある数字）は nums に列がなく、計算では使わない。
//
// 取り込みの手順（SK_CHECK の書き出しを貼られたら）:
//   1. 貼られた「window.SK_CHECK = {...};」を data/sk_check.js の window.SK_CHECK に入れ、SK_CHECK_REV を今の日時（YYYYMMDDhhmmss）にする
//   2. edit.html の data/sk_check.js?v= を同じ版にする
//   3. node tools/make_sk_fix.js --report   … 違い（確定値と今の値の差・手で打った値・メモ・計算で使わない数字）を一覧にする
//   4. node tools/make_sk_fix.js            … data/sk_fix.js を作り直す
//   5. 計算ページ（sim.html）で、確定した Lv のスキルの倍率が確定値になっているか確かめる
//      例: SIM.engine.skillVal({ en: "英語名" }, 技の番号 0〜3, 数字の番号, Lv)
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
global.window = global;
require(path.join(root, "data", "sk_check.js"));

const SKI = { basic: 0, main: 1, support: 2, ult: 3 };
const SKN = { basic: "通常攻撃", main: "主力スキル", support: "支援スキル", ult: "必殺技" };
const num = v => parseFloat(String(v).replace(/[%％,\s]/g, ""));

// ---- 抜き出し ----
// out[英語名][技][数字の番号][Lv] = 値。p付き・数字にならない値は skip に入れる
const out = {}, skip = [];
let n = 0;
for (const [en, c] of Object.entries(window.SK_CHECK || {})) {
  for (const [key, lvs] of Object.entries((c && c.fix) || {})) {
    const [k, j] = key.split(":");
    if (!(k in SKI)) { skip.push({ en, key, why: "技の名前が分からない" }); continue; }
    if (!/^\d+$/.test(j)) { skip.push({ en, key, why: "控えだけにある数字（nums に列がない）" }); continue; }
    for (const [lv, x] of Object.entries(lvs)) {
      const v = num(x && x.v);
      if (!isFinite(v)) { skip.push({ en, key, lv, why: "数字にならない: " + (x && x.v) }); continue; }
      ((out[en] = out[en] || {})[k] = out[en][k] || {});
      (out[en][k][j] = out[en][k][j] || {})[lv] = v;
      n++;
    }
  }
}

// 計算のページで、読み込み時に TREKKERS に当てる（この関数の文をそのまま data/sk_fix.js に書く）
function apply() {
  const F = window.SK_FIX || {}, T = window.TREKKERS || [], I = { basic: 0, main: 1, support: 2, ult: 3 }, miss = [];
  let done = 0;
  Object.keys(F).forEach(en => {
    const t = T.find(x => x.en === en);
    if (!t) { miss.push(en); return; }
    Object.keys(F[en]).forEach(k => {
      const s = (t.skills || [])[I[k]];
      if (!s || !s.nums) { miss.push(en + ":" + k); return; }
      Object.keys(F[en][k]).forEach(j => Object.keys(F[en][k][j]).forEach(lv => {
        const v = F[en][k][j][lv], L = +lv;
        if (L <= s.nums.length) {
          const row = s.nums[L - 1];
          if (row && row[j]) { row[j][0] = v; done++; } else miss.push(en + ":" + k + ":" + j + ":" + lv);
        } else { ((s.hi = s.hi || {})[j] = s.hi[j] || {})[L] = v; done++; }
      }));
    });
  });
  window.SK_FIX_APPLIED = { done, miss };
}

const s = "// 自動生成（tools/make_sk_fix.js）。スキルの確定値（data/sk_check.js の fix から）。\n" +
  "// data/trekkers.js・data/trekkers_new.js のすぐあとに読む。Lv1〜10 は skills[].nums を上書き、Lv11〜13 は skills[].hi に入れる\n" +
  "window.SK_FIX = " + JSON.stringify(out) + ";\n(" + apply.toString() + ")();\n";

if (process.argv.includes("--report")) report();
else {
  fs.writeFileSync(path.join(root, "data", "sk_fix.js"), s);
  console.log("data/sk_fix.js:", Object.keys(out).length, "人", n, "個");
  if (skip.length) console.log("計算に入れない:", skip.length, "件（--report で一覧）");
}

// ---- 突き合わせ（今の値＝英語Wikiの nums。Lv11〜13 は skillVal の延長） ----
function report() {
  for (const f of ["trekkers.js", "trekker_ja.js"]) require(path.join(root, "data", f));
  require(path.join(root, "est.js"));
  require(path.join(root, "data", "trekkers_new.js"));
  let REF = {};
  try { require(path.join(root, "data", "ref.local.js")); REF = window.REF_LOCAL_SK || {}; } catch (e) { /* 控えが無くても動く */ }
  const TJ = en => (window.TREKKER_JA || {})[en] || en;
  const T = window.TREKKERS || [];
  const cur = (t, k, j, L) => {
    const a = t.skills[SKI[k]].nums;
    if (L <= a.length) return a[L - 1] && a[L - 1][j] ? a[L - 1][j][0] : null;
    const v10 = a[a.length - 1][j][0], v1 = a[0][j][0];
    return Math.round((v10 + (v10 - v1) / (a.length - 1) * (L - a.length)) * 100) / 100;
  };
  const near = (a, b) => a != null && b != null && Math.abs(a - b) < 0.05;
  const L = { diff: [], manual: [], memo: [], skip: [], none: [] }, byN = {};
  let total = 0;
  for (const [en, c] of Object.entries(window.SK_CHECK || {})) {
    const t = T.find(x => x.en === en);
    const nm = TJ(en);
    if (c.memo) L.memo.push(`${nm}: ${c.memo}`);
    if (!c.fix) { L.none.push(nm); continue; }
    for (const [key, lvs] of Object.entries(c.fix)) {
      const [k, j] = key.split(":");
      const rs = (REF[en] || {})[k];
      const sk = `${SKN[k] || k}「${rs ? rs.jp : (t && t.skills[SKI[k]] || {}).name || "?"}」`;
      const row = /^\d+$/.test(j) ? `${+j + 1}つ目` : `控えだけ${j.slice(1)}`;
      const d = [], m = [];
      for (const [lv, x] of Object.entries(lvs)) {
        total++; byN[x.by] = (byN[x.by] || 0) + 1;
        if (x.by === "manual") m.push(`Lv${lv} ${x.v}`);
        if (!/^\d+$/.test(j) || !t) continue;
        const cv = cur(t, k, j, +lv), fv = num(x.v);
        if (!near(cv, fv)) d.push(`Lv${lv} ${cv == null ? "なし" : cv}→${x.v}（${x.by}）`);
      }
      if (!/^\d+$/.test(j)) L.skip.push(`${nm} ${sk} ${row}: Lv${Object.keys(lvs).join(",")}`);
      if (d.length) L.diff.push(`${nm} ${sk} ${row}: ${d.join("、")}`);
      if (m.length) L.manual.push(`${nm} ${sk} ${row}: ${m.join("、")}`);
    }
  }
  const p = (h, a) => { console.log(`\n■ ${h}（${a.length}）`); a.forEach(x => console.log("  " + x)); };
  console.log(`確定値 ${total} 個（出どころ: ${Object.entries(byN).map(([b, x]) => b + " " + x).join("・")}）／巡遊者 ${Object.keys(window.SK_CHECK || {}).length} 人`);
  p("確定値と今の計算の値が違う（Lv11〜13 の今の値は延長の推定）", L.diff);
  p("手で打った値（by: manual）", L.manual);
  p("メモ", L.memo);
  p("計算で使わない数字（控えだけにある数字）", L.skip);
  p("確定なし（入力だけ）", L.none);
  const bad = skip.filter(x => x.why.indexOf("控えだけ") < 0);
  if (bad.length) p("取り込めない値", bad.map(x => `${TJ(x.en)} ${x.key}${x.lv ? " Lv" + x.lv : ""}: ${x.why}`));
}
