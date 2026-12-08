// 素質ノート（stellasora-site）のロスレコの一覧を、計算ノートのデータから作る（元は計算ノート。DATA_SOURCES.md）
//   node tools/export_site_records.js          … ../stellasora-site/public/js/records-data.js を書き直す
//   node tools/export_site_records.js --check  … 書き直さずに、今のファイルと違うかだけ見る（違えば終了コード1）
// 中身: ja（名前）・r（レア度）・el（属性。なしは ''）・as（アシスト効果の名前。スクショ読み取りでロスレコを見分けるのに使う）
const fs = require("fs"), vm = require("vm"), path = require("path");
const ROOT = path.join(__dirname, "..");
// となりのリポジトリの場所。公開用の作業コピー（git worktree）から実行しても、元のリポジトリの隣を見る
function sibling(name) {
  if (process.env.STELLA_SITE_DIR) return process.env.STELLA_SITE_DIR;
  const near = path.join(ROOT, "..", name);
  if (fs.existsSync(near)) return near;
  try {
    const common = require("child_process").execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd: ROOT, encoding: "utf8" }).trim();
    return path.join(path.dirname(common), "..", name);
  } catch (e) { return near; }
}
const OUT = path.join(sibling("stellasora-site"), "public", "js", "records-data.js");

function build() {
  const ctx = { console: { log() {}, warn() {} } };
  ctx.window = ctx; ctx.SIM = {};
  vm.createContext(ctx);
  // 計算ページと同じ順（est.js は新しいロスレコの間の段を埋めるのに要る）
  for (const f of ["est.js", "data.js", "data/lr_auto.js", "data/lr_new.js", "sim_lr.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  const L = ctx.LOSTRECORDS, FX = ctx.SIM.LR_FX || {};
  // 属性「なし」は ''。アシスト効果の名前が入っていない枠（「スキル名を入力」）は入れない
  return L.filter(r => r.name).map(r => ({ ja: r.name, r: r.rarity || 0, el: r.element && r.element !== "なし" ? r.element : "",
    as: ((FX[r.id] || {}).assists || []).map(a => a.name).filter(n => n && n !== "スキル名を入力") }));
}

function render(list) {
  const q = s => "'" + String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
  return [
    "// ロスレコの一覧（このファイルは自動で作る。手で直さない）",
    "// 元は計算ノート（stellasora-calc）の data.js・data/lr_auto.js・data/lr_new.js・sim_lr.js。",
    "// 作り直し: stellasora-calc で node tools/export_site_records.js",
    "//   ja: 名前、r: レア度、el: 属性（なしは ''）、as: アシスト効果の名前（読み取りでロスレコを見分けるのに使う）",
    "export const LOSTRECORDS = [",
    ...list.map(x => `  { ja: ${q(x.ja)}, r: ${x.r}, el: ${q(x.el)}, as: [${x.as.map(q).join(", ")}] },`),
    "];",
    "",
  ].join("\n");
}

const text = render(build());
if (process.argv.includes("--check")) {
  if (!fs.existsSync(path.dirname(OUT))) { console.log("△ 素質ノートのフォルダが見つからないので、ロスレコの一覧は確かめていない（STELLA_SITE_DIR で場所を渡せる）"); process.exit(0); }
  const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8").replace(/\r\n/g, "\n") : "";
  if (now === text) { console.log("✓ 素質ノートのロスレコの一覧は、計算ノートと同じ"); }
  else { console.log("✗ 素質ノートのロスレコの一覧が、計算ノートと違う（node tools/export_site_records.js で作り直す）"); process.exitCode = 1; }
} else {
  fs.writeFileSync(OUT, text);
  console.log(`✓ ${path.relative(ROOT, OUT)} を書いた（${text.split("\n").filter(l => l.startsWith("  { ja")).length}件）`);
}
