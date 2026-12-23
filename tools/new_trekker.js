// 新キャラの登録の確認と、枠づくり（計算ノート側）。手順の全体は NEW_TREKKER.md
//   node tools/new_trekker.js                 … 素質ノートにいて計算ノートにいない巡遊者を探し、計算ノートの新キャラ全員の抜けを確認する
//   node tools/new_trekker.js カエデ          … 1人だけ確認する（日本語名・英語名・ゲームIDのどれでもよい）
//   node tools/new_trekker.js --add 163       … 素質ノートの本番に登録済みの巡遊者（ゲームID）から、data/trekkers_new.js の枠と
//                                               data/trekker_ja.js・data/potential_ja.js の名前を作る（素質の名前と並びは素質ノートのものを使う）
//   node tools/new_trekker.js --dict-save     … 共有コードの辞書の今の状態を tools/dict_baseline.json に保存する（辞書を変えてよいときだけ）
//   --offline を付けると、素質ノートのAPIを見ない
// 結果の印: ✓ そろっている / ✗ 抜けている（直す） / △ まだ（あとで埋める、または確認が要る）
const fs = require("fs"), vm = require("vm"), path = require("path"), https = require("https"), crypto = require("crypto");
const ROOT = path.join(__dirname, "..");
process.chdir(ROOT);
const SITE = process.env.STELLA_SITE_URL || "https://preset.stella-tool.com";   // テストで別の場所を見るときだけ変える
const args = process.argv.slice(2);
const OFFLINE = args.includes("--offline");
const EL = { aqua: "Aqua", ignis: "Ignis", ventus: "Ventus", terra: "Terra", lux: "Lux", umbra: "Umbra" };
const ELJ = { Aqua: "水", Ignis: "火", Ventus: "風", Terra: "地", Lux: "光", Umbra: "闇" };
const norm = s => String(s || "").normalize("NFKC").replace(/\s+/g, "");

const get = url => new Promise((ok, ng) => {
  https.get(SITE + url, { headers: { "User-Agent": "Mozilla/5.0" } }, r => {
    let b = ""; r.setEncoding("utf8"); r.on("data", d => b += d);
    r.on("end", () => { try { ok(JSON.parse(b)); } catch (e) { ng(new Error(url + " を読めない")); } });
  }).on("error", ng);
});
// 画像などは中身を読まず、状態と種類だけ見る
const peek = url => new Promise(ok => {
  https.get(SITE + url, { headers: { "User-Agent": "Mozilla/5.0" } }, r => { r.resume(); ok({ status: r.statusCode, type: String(r.headers["content-type"] || "") }); }).on("error", () => ok({ status: 0, type: "" }));
});
// となりのリポジトリ（素質ノート・共有データ）。無ければ確認を飛ばす
// となりのリポジトリの場所。公開用の作業コピー（git worktree）から実行しても、元のリポジトリの隣を見る
function sibling(name) {
  const env = process.env["STELLA_" + name.replace(/^stellasora-/, "").toUpperCase() + "_DIR"];
  if (env) return env;
  const near = path.join(ROOT, "..", name);
  if (fs.existsSync(near)) return near;
  try {
    const common = require("child_process").execFileSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd: ROOT, encoding: "utf8" }).trim();
    return path.join(path.dirname(common), "..", name);
  } catch (e) { return near; }
}
const SITE_DIR = sibling("stellasora-site"), DATA_DIR = sibling("stellasora-data");
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return null; } };
// 素質ノートのロスレコの一覧（public/js/records.js の LOSTRECORDS の ja）
// 2026-12-09 から一覧は records-data.js（計算ノートの tools/export_site_records.js が作る）。無ければ前の records.js
const siteRecords = () => { for (const f of ["public/js/records-data.js", "public/js/records.js"]) { try { const m = [...fs.readFileSync(path.join(SITE_DIR, f), "utf8").matchAll(/\{\s*ja:\s*'([^']+)'/g)]; if (m.length) return new Set(m.map(x => norm(x[1]))); } catch (e) { /* 次のファイル */ } } return null; };

// 計算ページと同じ順で読み込む（画面とOCRは除く）
function loadCalc() {
  const html = fs.readFileSync("sim.html", "utf8");
  const skip = /^(theme|sim_ui|sim_ocr|sim_build|sim_preset)\.js/;
  const files = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map(m => m[1]).filter(f => !skip.test(f) && fs.existsSync(f));
  files.splice(files.indexOf("data/trekkers_new.js"), 0, "data/trekker_ja.js");   // 素質の確認ページ（edit.html）と同じく、名前の表を先に
  const ctx = { console: { log() {}, warn() {}, error() {} }, TextEncoder, TextDecoder, CompressionStream, DecompressionStream, Blob, Response, atob, btoa, setTimeout,
    document: { cookie: "", addEventListener() {}, querySelector() { return null; }, getElementById() { return null; } },
    localStorage: { getItem() { return null; }, setItem() {} }, location: { hash: "", search: "" } };
  ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
  // trekker_ja.js は trekkers_new.js が足した名前と混ざらないよう、ファイルの中身を別に読む
  const tjFile = {}; { const c = { window: {} }; vm.runInNewContext(fs.readFileSync("data/trekker_ja.js", "utf8"), c); Object.assign(tjFile, c.window.TREKKER_JA || {}); }
  files.forEach(f => vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f }));
  return { W: ctx, S: ctx.SIM, tjFile };
}

function dictState(S) {
  const def = S.contrib.defState();
  const d = S._shareDbg.buildDict(def);
  return { n: d.list.length, id: d.id, sha: crypto.createHash("sha1").update(d.list.join("\n")).digest("hex").slice(0, 16) };
}

function shareIds() {
  const src = fs.readFileSync("sim_share.js", "utf8");
  const m = src.match(/const V2_CHARS = new Set\(\[([\s\S]*?)\]\)/);
  return new Set([...(m ? m[1] : "").matchAll(/"([a-z_]+)"/g)].map(x => x[1]));
}

// ---- 枠づくり ----
async function add(gid) {
  const tk = (await get("/api/trekkers")).find(t => t.id === gid);
  if (!tk) throw new Error(`素質ノートの本番にゲームID ${gid} の巡遊者がいない。先に素質ノートの /admin で登録する`);
  const pots = await get("/api/potentials?ids=" + gid);
  const src = fs.readFileSync("data/trekkers_new.js", "utf8");
  if (src.includes(`en: "${tk.name_en}"`) || src.includes(`jp: "${tk.name_ja}"`)) throw new Error(`${tk.name_ja} の枠はもうある`);
  // 素質: build1・build2 はコア2つ＋サブ3つ、common はサブ6つ。並びは素質ノートの ui_order
  const role = r => {
    const ps = pots.filter(p => p.role === r).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "core" ? -1 : 1) || a.ui_order - b.ui_order);   // コアが先（ui_order はコアとサブで別に数える）
    const b = g => ps.filter(p => p.grp === g).map(p => ({ name: p.name_en, type: p.kind === "core" ? 1 : 3, brief: "", text: "" }));
    const R = r === "main" ? "Main" : "Support";
    return [{ build: 1, title: `${tk.name_en}: ${R} Build 1`, potentials: b("build1") }, { build: 2, title: `${tk.name_en}: ${R} Build 2`, potentials: b("build2") }, { build: 3, title: "Generic", potentials: b("common") }];
  };
  const P = { main: role("main"), support: role("support") };
  const nPot = P.main.concat(P.support).reduce((s, b) => s + b.potentials.length, 0);
  if (nPot !== 32) console.log(`△ 素質ノートの素質が ${nPot} 個（ふつうは32個）。枠は作るが、素質ノートの登録を確かめる`);
  const el = EL[tk.element] || tk.element;
  const slot = [
    "  {",
    `    // ${tk.name_ja}（${tk.release_date} 実装）。枠は tools/new_trekker.js --add ${gid} で作った（名前・属性・★・実装日・素質の名前と並びは素質ノートの本番から）。`,
    "    //   en と素質の英語名は共有コードのキーになるので、あとで変えない。role・stats・skills・talent はゲームの画面から埋める（NEW_TREKKER.md）",
    `    id: ${gid}, en: ${JSON.stringify(tk.name_en)}, jp: ${JSON.stringify(tk.name_ja)}, role: null, element: ${JSON.stringify(el)}, rarity: ${tk.rarity}, range: null, release: ${JSON.stringify(tk.release_date)},`,
    "    faction: null, cv: null,",
    "    stats: null,   // { from: \"<Lv90のHPが同じ巡遊者の英語名>\", atkFrom: \"<攻撃が同じ巡遊者>\", talent: { atkPct: [...] } } など",
    "    skills: [],    // 通常攻撃・主力・支援・必殺技の4つ: { ja, name, text, hits: [{ v1, v2, v10 }] }",
    "    potentials: " + JSON.stringify(P) + ",",
    "    talent: null,",
    "  },",
  ].join("\n");
  // 改行は "\n" で組み立てて、書くときにファイルの改行（CRLF など）にそろえる
  const rd = f => { const t = fs.readFileSync(f, "utf8"); return { t: t.replace(/\r\n/g, "\n"), nl: t.includes("\r\n") ? "\r\n" : "\n" }; };
  const wr = (f, o, t) => fs.writeFileSync(f, t.replace(/\n/g, o.nl));
  const tn = rd("data/trekkers_new.js");
  const at = tn.t.indexOf("\n];\n(function");
  if (at < 0) throw new Error("data/trekkers_new.js の配列の終わりが見つからない");
  const before = tn.t.slice(0, at).replace(/\s*$/, "");
  wr("data/trekkers_new.js", tn, before + (before.endsWith(",") ? "\n" : ",\n") + slot + tn.t.slice(at));
  // 日本語名
  const tjo = rd("data/trekker_ja.js"); let tj = tjo.t;
  if (!tj.includes(`"${tk.name_en}":`)) { tj = tj.replace(/("[^"]+": "[^"]+")(\s*\n\s*\};?\s*)$/, `$1,\n${JSON.stringify(tk.name_en)}: ${JSON.stringify(tk.name_ja)}$2`); wr("data/trekker_ja.js", tjo, tj); }
  const pjo = rd("data/potential_ja.js"); let pj = pjo.t;
  if (!pj.includes(`"${tk.name_en}": {`)) {
    const m = {}; pots.forEach(p => { m[p.name_en] = p.name_ja; });
    const body = `${JSON.stringify(tk.name_en)}: {\n` + Object.keys(m).map(k => `${JSON.stringify(k)}: ${JSON.stringify(m[k])}`).join(",\n") + "\n}";
    const end = pj.lastIndexOf("}");
    pj = pj.slice(0, end).replace(/\s*$/, "") + ",\n" + body + "\n" + pj.slice(end);
    wr("data/potential_ja.js", pjo, pj);
  }
  console.log(`✓ ${tk.name_ja}（${gid}）の枠を作った: data/trekkers_new.js・data/trekker_ja.js・data/potential_ja.js`);
  console.log("  次は NEW_TREKKER.md の「2. ゲームの画面から埋める」。終わったら node tools/new_trekker.js " + tk.name_ja + " で確認する");
}

// ---- 確認 ----
async function check(query) {
  const { W, S, tjFile } = loadCalc();
  let site = null;
  if (!OFFLINE) { try { site = await get("/api/trekkers"); } catch (e) { console.log("△ 素質ノートのAPIを読めなかった（--offline と同じ扱い）: " + e.message); } }
  const T = W.TREKKERS || [], NEW = W.TREKKERS_NEW || [], PEND = W.TREKKERS_PENDING || [];
  const V2 = shareIds();
  const out = [];
  let bad = 0;
  const line = (mark, s) => { out.push(`  ${mark} ${s}`); if (mark === "✗") bad++; };

  // 素質ノートにいて計算ノートにいない巡遊者
  if (!query && site) {
    const known = new Set(T.concat(PEND).map(t => norm(t.jp || W.TREKKER_JA[t.en] || "")).concat(S.CH.map(c => norm(c.jp))));
    const miss = site.filter(t => !known.has(norm(t.name_ja)));
    console.log(miss.length ? "✗ 素質ノートにいて、計算ノートにいない巡遊者:" : "✓ 素質ノートの巡遊者は、全員計算ノートにいる");
    miss.forEach(t => { bad++; console.log(`    ${t.id} ${t.name_ja}（${t.name_en}・${t.element}・★${t.rarity}・${t.release_date}）→ node tools/new_trekker.js --add ${t.id}`); });
  }

  // 辞書（全員共通）
  const base = fs.existsSync("tools/dict_baseline.json") ? JSON.parse(fs.readFileSync("tools/dict_baseline.json", "utf8")) : null;
  const dict = dictState(S);
  if (!base) console.log("△ 共有コードの辞書の基準がない（node tools/new_trekker.js --dict-save で保存する）");
  else if (base.sha !== dict.sha || base.n !== dict.n) { bad++; console.log(`✗ 共有コードの辞書が変わった（基準 ${base.n}語・${base.sha} → 今 ${dict.n}語・${dict.sha}）。これまでの共有コードが読めなくなる。V2_CHARS・nodict を確かめる`); }
  else console.log(`✓ 共有コードの辞書は基準のまま（${dict.n}語・番号${dict.id}）`);

  // ロスレコ（全員共通）: 計算ノートのロスレコが、素質ノートの records.js と stellasora-data にあるか
  if (!query) {
    const calcLR = (W.LOSTRECORDS || []).filter(r => r.name);
    const sr = siteRecords();
    if (sr) {
      const miss = calcLR.filter(r => !sr.has(norm(r.name)));
      if (miss.length) { bad++; console.log(`✗ 素質ノートの public/js/records.js にないロスレコ ${miss.length}枚: ${miss.slice(0, 8).map(r => r.name).join("、")}（名前・★・属性・アシスト効果名2つを足す。投稿・スクショ読み取りで選べない）`); }
      else console.log(`✓ ロスレコ ${calcLR.length}枚は、素質ノートの records.js に全部ある`);
    }
    const dR = readJson(path.join(DATA_DIR, "v1/records.json"));
    if (dR) {
      const have = new Set((dR.items || []).map(x => norm(x.ja)));
      const miss = calcLR.filter(r => !have.has(norm(r.name)));
      console.log(miss.length ? `△ stellasora-data の v1/records.json にないロスレコ ${miss.length}枚: ${miss.slice(0, 8).map(r => r.name).join("、")}` : "✓ ロスレコは stellasora-data に全部ある");
    }
  }

  const targets = query
    ? NEW.concat(T).filter((t, i, a) => a.findIndex(x => x.en === t.en) === i).filter(t => [t.en, t.jp, W.TREKKER_JA[t.en], String(t.id)].some(x => x && norm(x) === norm(query)))
    : NEW;
  if (query && !targets.length) throw new Error(`${query} が見つからない（data/trekkers_new.js に枠がない。node tools/new_trekker.js --add <ゲームID>）`);

  for (const t0 of targets) {
    out.length = 0;
    const t = T.find(x => x.en === t0.en) || t0;
    const jp = t0.jp || tjFile[t0.en] || W.TREKKER_JA[t0.en];
    const ch = S.CH.find(c => c.en === t.en);
    const st = site && site.find(x => x.id === t0.id) || site && site.find(x => norm(x.name_ja) === norm(jp));
    console.log(`\n■ ${jp}（${t.en}${t0.id ? "・" + t0.id : ""}）`);

    // 1. 枠
    if (NEW.includes(t0)) {
      line(t0.id ? "✓" : "✗", t0.id ? `ゲームID ${t0.id}` : "ゲームIDが null（共有コードかユーザーに聞く。素質ノートの /admin の番号と同じ）");
      if (st && t0.id && st.id !== t0.id) line("✗", `ゲームIDが素質ノート（${st.id}）と違う`);
      ["role", "element", "rarity", "release"].forEach(k => { if (t0[k] == null) line("✗", `trekkers_new.js の ${k} が空`); });
      if (st && t0.element && EL[st.element] !== t0.element) line("✗", `属性が素質ノート（${st.element}）と違う: ${t0.element}`);
      if (st && t0.rarity && st.rarity !== t0.rarity) line("✗", `★が素質ノート（${st.rarity}）と違う: ${t0.rarity}`);
      if (st && t0.release && st.release_date !== t0.release) line("△", `実装日が素質ノート（${st.release_date}）と違う: ${t0.release}（どちらかを直す）`);
    }
    const ready = T.includes(t);
    if (!ready) {
      const why = [];
      if (!(t.stats && t.stats.hp && t.stats.hp.length > 2)) why.push("stats（HP・攻撃・防御。from で表を借りる）");
      if (!(t.stats && t.stats.trust && t.stats.talent)) why.push("信頼・心相の表");
      if (!(t.skills && t.skills.length === 4 && t.skills.every(s => s.name && s.nums))) why.push("skills（4つ・Lvごとの数値）");
      line("✗", "計算ページで選べない（データ待ち）: " + why.join("・"));
    } else line("✓", "計算ページで選べる（TREKKERS に入っている）");
    if (!t.potentials) line("✗", "potentials が null（{ main: [], support: [] } にする。null だと素質の画面が落ちる）");

    // 2. 名前
    line(tjFile[t.en] ? "✓" : "✗", tjFile[t.en] ? `data/trekker_ja.js: ${tjFile[t.en]}` : "data/trekker_ja.js に日本語名がない（素質の確認ページで英語名のまま出る）");
    const pots = ["main", "support"].flatMap(r => ((t.potentials || {})[r] || []).flatMap(b => b.potentials.map(p => ({ r, p }))));
    const PJ = (W.POTENTIAL_JA || {})[t.en] || {};
    const noJa = pots.filter(x => !PJ[x.p.name]);
    if (!pots.length) line("✗", "素質が1つもない");
    else line(noJa.length ? "✗" : "✓", noJa.length ? `data/potential_ja.js に日本語名がない素質 ${noJa.length}個: ${noJa.slice(0, 4).map(x => x.p.name).join("、")}` : `素質 ${pots.length}個の日本語名がある`);
    const jaBad = pots.filter(x => /[^\x20-\x7e]/.test(x.p.name));
    if (jaBad.length) line("✗", `素質の name に英数字以外がある（potKey がぶつかる）: ${jaBad.map(x => x.p.name).join("、")}`);

    // 3. 素質ノートと突き合わせ（プリセットを開くのに要る）
    if (st) {
      line(st.registered ? "✓" : "✗", st.registered ? "素質ノートの本番に登録済み" + (st.icon_url ? "（アイコンあり）" : "（アイコンなし）") : "素質ノートの本番で未登録（/admin）");
      const empty = [["name_en", "英語名"], ["element", "属性"], ["rarity", "★"], ["release_date", "実装日"]].filter(([k]) => st[k] == null || st[k] === "").map(x => x[1]);
      if (empty.length) line("✗", `素質ノートの巡遊者の ${empty.join("・")} が空（/admin。属性が空だと属性の絞り込みに出ない）`);
      if (!st.icon_url) line("✗", "素質ノートのアイコンがない（/admin のアイコン取り込み）");
      else { const r = await peek(st.icon_url); line(r.status === 200 && /^image\//.test(r.type) ? "✓" : "✗", r.status === 200 && /^image\//.test(r.type) ? `素質ノートのアイコンが出る（${r.type}）` : `素質ノートのアイコンが読めない（${r.status} ${r.type}）`); }
      try {
        const sp = await get("/api/potentials?ids=" + st.id);
        if (sp.length !== 32) line("✗", `素質ノートの素質が ${sp.length}個（32個のはず。data/potentials/<ID>-<名前>.json と register-potentials.mjs）`);
        const noSlot = sp.filter(p => p.slot == null || !["calibrated", "rule"].includes(p.slot_src));
        if (noSlot.length) line("✗", `素質ノートで枠が決まっていない素質 ${noSlot.length}個（slot が空、または slot_src が calibrated・rule 以外。/admin-potentials で校正コードから決める。徽章の素質レベル上昇・徽章OCRが効かない）`);
        const noEn = sp.filter(p => !p.name_en);
        if (noEn.length) line("✗", `素質ノートで英語名が空の素質 ${noEn.length}個`);
        if (sp.length === 32 && !noSlot.length && !noEn.length) line("✓", "素質ノートの素質32個（英語名・枠あり）");
        ["main", "support"].forEach(r => {
          const a = new Set(sp.filter(p => p.role === r).map(p => norm(p.name_ja)));
          const b = new Set(pots.filter(x => x.r === r).map(x => norm(PJ[x.p.name])));
          const onlySite = [...a].filter(x => !b.has(x)), onlyCalc = [...b].filter(x => !a.has(x));
          if (onlySite.length || onlyCalc.length) line("✗", `${r === "main" ? "主力" : "支援"}の素質の日本語名が素質ノートと違う（プリセットが開けない）: 素質ノートだけ ${onlySite.join("、") || "なし"} ／ 計算ノートだけ ${onlyCalc.join("、") || "なし"}`);
          else if (a.size) line("✓", `${r === "main" ? "主力" : "支援"}の素質名が素質ノートと一致（${a.size}個）`);
          // 英語名（計算ノートの素質のキー）。英語名を直すときは、両サイトを同じ回に直す（stellasora-shared/src/pot-rename.js）
          const ae = new Set(sp.filter(p => p.role === r && p.name_en).map(p => p.name_en)), be = new Set(pots.filter(x => x.r === r).map(x => x.p.name));
          const enSite = [...ae].filter(x => !be.has(x)), enCalc = [...be].filter(x => !ae.has(x));
          if (ae.size && (enSite.length || enCalc.length)) line("✗", `${r === "main" ? "主力" : "支援"}の素質の英語名が素質ノートと違う: 素質ノートだけ ${enSite.join("、") || "なし"} ／ 計算ノートだけ ${enCalc.join("、") || "なし"}（直すときは両方と pot-rename.js）`);
        });
        const old = Object.keys(((W.POT_RENAME_DATA || {}).POT_RENAME || {})[st.id] || {});
        const left = old.filter(n => sp.some(p => p.name_en === n) || pots.some(x => x.p.name === n));
        if (left.length) line("✗", `直す前の英語名が残っている: ${left.join("、")}（pot-rename.js に足した名前は、両サイトから消す）`);
        else if (old.length) line("✓", `英語名の読み替え ${old.length}件（前の名前はどちらのサイトにも残っていない）`);
      } catch (e) { line("△", "素質ノートの素質を読めなかった: " + e.message); }
      const pm = (W.PRESET_MAP || { trekkers: {} }).trekkers[String(st.id)];
      line(pm ? "✓" : "△", pm ? "data/preset_map.js に入っている" : "data/preset_map.js にまだない（素質ノートの枠がそろえば、公開のとき build_site.py が作り直す）");
    } else if (site) line("✗", "素質ノートの本番にいない（/admin で登録する）");

    // 4. 計算の中身
    if (ch) {
      line("✓", `計算の定義（${/\{ id: "/.test(fs.readFileSync("sim_data.js", "utf8").match(new RegExp(`\\{ id: "${ch.id}", en: `)) || "") ? "sim_data.js に手で書いた" : "自動（sim_chars_auto.js）"}）: id ${ch.id}`);
      ["basic", "main", "support", "ult"].forEach(g => { if (!((ch.hits || {})[g] || []).length) line("✗", `ヒットがない: ${g}`); });
      if (!ch.talentBonus || !Object.keys(ch.talentBonus).length) line("△", "心相の小さい節のダメージ系（talentBonus）が空（ゲームの心相の画面で確かめる）");
      if (V2.has(ch.id)) line("✗", `sim_share.js の V2_CHARS に ${ch.id} がある（新キャラは入れない。辞書が変わる）`);
      (S.SKILL_FX[ch.id] || []).filter(f => !f.nodict).forEach(f => line("✗", `SKILL_FX.${ch.id} の ${f.id} に nodict: true がない（辞書が変わる）`));
      // 主力・支援で計算してみる
      const def = S.contrib.defState(), others = S.CH.map(c => c.id).filter(x => x !== ch.id);
      for (const [tag, team] of [["主力", { main: ch.id, s1: others[0], s2: others[1] }], ["支援", { main: others[0], s1: ch.id, s2: others[1] }]]) {
        try {
          const G = JSON.parse(JSON.stringify(def)); G.team = team;
          const r = S.engine.calcTeam(G);
          const gs = (r.team[ch.id] || {}).groups || {};
          const rows = Object.values(gs).flatMap(g => g.rows || []);
          const badRow = rows.filter(x => !isFinite(x.total));
          if (!rows.length) line("✗", `${tag}で計算すると行が出ない`);
          else if (badRow.length) line("✗", `${tag}で計算すると数値にならない行: ${badRow.map(x => x.name).join("、")}`);
          else line("✓", `${tag}で計算できる（${rows.length}行）`);
        } catch (e) { line("✗", `${tag}で計算すると落ちる: ${String(e.message || e).slice(0, 120)}`); }
      }
    } else line(ready ? "✗" : "△", ready ? "計算の定義がない（sim_data.js に手で書く）" : "計算の定義（sim_data.js）は、データがそろってから");
    const ct = (W.SKILL_CT || {})[t.en];
    line(ct ? "✓" : "✗", ct ? `data/skill_ct.js: 主力${ct.main}秒・支援${ct.support}秒・必殺技${ct.ult}秒・SP${ct.sp}` : "data/skill_ct.js にスキルのCT・必殺技のSPがない");
    const hw = (W.HEART_WIKI || {})[t.en];
    line(hw ? "✓" : "△", hw ? `data/heart_wiki.js: 心相の大きい節 ${hw.length}つ` : "data/heart_wiki.js に心相（大きい節）がない");
    const su = (W.SPEC_USER || {})[t.en] || {};
    const done = pots.filter(x => su[x.p.name] && su[x.p.name].done).length;
    const uniq = new Set(pots.map(x => x.p.name)).size, doneU = new Set(pots.filter(x => su[x.p.name] && su[x.p.name].done).map(x => x.p.name)).size;
    if (pots.length) line(doneU === uniq ? "✓" : "△", `素質の計算（data/spec_user.js で確定）: ${doneU}/${uniq}${doneU < uniq ? "（残りは下書きのまま。素質の画面から確定する）" : ""}`);
    const motif = (W.LR_NEW || []).concat(W.LR_AUTO || []).some(r => String(r.note || "").includes(jp) || String(r.src || "").includes(jp));
    const lrNote = fs.readFileSync("data/lr_new.js", "utf8").includes(jp) || fs.readFileSync("sim_lr.js", "utf8").includes(jp);
    line(motif || lrNote ? "✓" : "△", motif || lrNote ? "同時に出たロスレコ（モチーフなど）の記録がある" : "同時に出たロスレコ（モチーフなど）が data/lr_new.js・sim_lr.js の LR_SRC に見当たらない（無ければよい）");
    // 共有データ（stellasora-data の v1）。計算ノートの data/shared → tools/import_calc.py で作る
    const dT = readJson(path.join(DATA_DIR, "v1/trekkers.json")), dP = readJson(path.join(DATA_DIR, "v1/potentials.json"));
    if (dT && t0.id) {
      const inT = (dT.items || []).some(x => x.id === t0.id), nP = (dP && dP.items || []).filter(x => x.trekker === t0.id).length;
      line(inT && nP ? "✓" : "△", inT && nP ? `stellasora-data に入っている（素質 ${nP}個）` : `stellasora-data にまだない（巡遊者 ${inT ? "あり" : "なし"}・素質 ${nP}個。data/shared を作り直して stellasora-data の tools/import_calc.py）`);
    }
    const cl = fs.readFileSync("data/changelog.js", "utf8");
    line(cl.includes(jp) ? "✓" : "✗", cl.includes(jp) ? "data/changelog.js に載っている" : "data/changelog.js に載っていない（公開のときに足す）");
    console.log(out.join("\n"));
  }
  console.log(bad ? `\n✗ が ${bad}件。NEW_TREKKER.md の手順で直す` : "\n✗ はなし");
  return bad;
}

// ---- 全員の突き合わせ（公開の前に実行する。DATA_SOURCES.md）----
// 巡遊者のID・属性・★・実装日、素質の日本語名（主力・支援）、ロスレコの一覧、共有コードの辞書を、両サイトで比べる。✗ があれば終了コード1
async function checkAll() {
  const { W, S, tjFile } = loadCalc();
  let bad = 0;
  const ng = s => { bad++; console.log("✗ " + s); };
  const T = (W.TREKKERS || []).concat((W.TREKKERS_PENDING || []));
  const NEWS = new Set((W.TREKKERS_NEW || []).map(t => t.en));
  // 辞書（ネットなしでも確かめる）
  const base = readJson("tools/dict_baseline.json"), dict = dictState(S);
  if (!base) ng("共有コードの辞書の基準（tools/dict_baseline.json）がない");
  else if (base.sha !== dict.sha || base.n !== dict.n) ng(`共有コードの辞書が変わった（基準 ${base.n}語 → 今 ${dict.n}語）。これまでの共有コードが読めなくなる`);
  // 素質ノートの本番を読めないとき（ネットなしなど）は △ で警告して、ここまでの確認だけで終える（両サイトで決めたこと。止めない）
  let site;
  try { site = await get("/api/trekkers"); }
  catch (e) {
    console.log("△ 素質ノートの本番APIを読めなかったので、両サイトの突き合わせはしていない: " + e.message);
    console.log(bad ? `\n✗ が ${bad}件` : "\n✗ はなし（突き合わせは未実施）");
    return bad;
  }
  // 巡遊者
  const jpOf = t => t.jp || tjFile[t.en] || W.TREKKER_JA[t.en];
  const calcBy = new Map(T.map(t => [norm(jpOf(t)), t]));
  site.forEach(s => { if (!calcBy.has(norm(s.name_ja))) ng(`素質ノートにいて計算ノートにいない: ${s.id} ${s.name_ja}（node tools/new_trekker.js --add ${s.id}）`); });
  const siteBy = new Map(site.map(s => [norm(s.name_ja), s]));
  const pairs = [];
  T.forEach(t => {
    const jp = jpOf(t), s = siteBy.get(norm(jp));
    if (!s) { ng(`計算ノートにいて素質ノートにいない: ${jp}（${t.en}）`); return; }
    pairs.push([t, s]);
    const where = `${jp}（${s.id}）`;
    if (t.id != null && t.id !== s.id) ng(`${where}: ゲームIDが違う（計算ノート ${t.id}）`);
    if (t.id == null && NEWS.has(t.en)) ng(`${where}: data/trekkers_new.js の id が null`);
    if (t.element && EL[s.element] !== t.element) ng(`${where}: 属性が違う（素質ノート ${s.element || "空"}・計算ノート ${t.element}）`);
    if (t.rarity && s.rarity !== t.rarity) ng(`${where}: ★が違う（素質ノート ${s.rarity}・計算ノート ${t.rarity}）`);
    if (t.release && s.release_date !== t.release) ng(`${where}: 実装日が違う（素質ノート ${s.release_date}・計算ノート ${t.release}）`);
    [["name_en", "英語名"], ["element", "属性"], ["rarity", "★"], ["release_date", "実装日"], ["icon_url", "アイコン"]].forEach(([k, n]) => { if (s[k] == null || s[k] === "") ng(`${where}: 素質ノートの${n}が空`); });
    if (!tjFile[t.en]) ng(`${where}: data/trekker_ja.js に日本語名がない`);
  });
  // 素質の日本語名・枠
  const PJ = W.POTENTIAL_JA || {};
  for (let i = 0; i < pairs.length; i += 10) {
    const part = pairs.slice(i, i + 10);
    const rows = await get("/api/potentials?ids=" + part.map(p => p[1].id).join(","));
    part.forEach(([t, s]) => {
      const sp = rows.filter(p => p.trekker_id === s.id), where = `${s.name_ja}（${s.id}）`;
      if (sp.length !== 32) ng(`${where}: 素質ノートの素質が ${sp.length}個（32個のはず）`);
      const unc = sp.filter(p => p.slot == null || !["calibrated", "rule"].includes(p.slot_src)).length;
      if (unc) ng(`${where}: 素質ノートで枠が決まっていない素質 ${unc}個`);
      ["main", "support"].forEach(r => {
        const a = new Set(sp.filter(p => p.role === r).map(p => norm(p.name_ja)));
        const pots = ((t.potentials || {})[r] || []).flatMap(b => b.potentials);
        const b = new Set(pots.map(p => norm((PJ[t.en] || {})[p.name] || "")));
        const onlyS = [...a].filter(x => !b.has(x)), onlyC = [...b].filter(x => !a.has(x));
        if (onlyS.length || onlyC.length) ng(`${where}: ${r === "main" ? "主力" : "支援"}の素質の日本語名が違う（素質ノートだけ ${onlyS.join("、") || "なし"}／計算ノートだけ ${onlyC.join("、") || "なし"}）`);
        // 日本語名と英語名の組み合わせ（2026-12 のフユカの入れ違い）。計算ノートに同じ英語名があるときだけ比べる（新キャラは英語名が違うことがある）
        const jaOfEn = {}; pots.forEach(p => { jaOfEn[p.name] = (PJ[t.en] || {})[p.name]; });
        sp.filter(p => p.role === r && p.name_en && jaOfEn[p.name_en] && norm(jaOfEn[p.name_en]) !== norm(p.name_ja))
          .forEach(p => ng(`${where}: 素質の日本語名と英語名の組み合わせが違う（素質ノート ${p.name_ja} = ${p.name_en}／計算ノート ${p.name_en} = ${jaOfEn[p.name_en]}）`));
      });
    });
  }
  // ロスレコ
  const sr = siteRecords(), calcLR = (W.LOSTRECORDS || []).filter(r => r.name);
  if (sr) calcLR.filter(r => !sr.has(norm(r.name))).forEach(r => ng(`ロスレコ「${r.name}」が素質ノートの一覧にない（node tools/export_site_records.js）`));
  console.log(bad ? `\n✗ が ${bad}件。DATA_SOURCES.md の「元」を直す` : `✓ 両サイトのデータは合っている（巡遊者 ${pairs.length}人・ロスレコ ${calcLR.length}枚・辞書 ${dict.n}語）`);
  return bad;
}

(async () => {
  try {
    if (args.includes("--all")) { process.exitCode = (await checkAll()) ? 1 : 0; return; }
    if (args[0] === "--add") { await add(+args[1]); return; }
    if (args[0] === "--dict-save") { const { S } = loadCalc(); const d = dictState(S); fs.writeFileSync("tools/dict_baseline.json", JSON.stringify(Object.assign(d, { at: new Date().toISOString().slice(0, 10) }), null, 1) + "\n"); console.log(`✓ 辞書の基準を保存した（${d.n}語・番号${d.id}・${d.sha}）`); return; }
    const bad = await check(args.find(a => !a.startsWith("--")));
    process.exitCode = bad ? 1 : 0;
  } catch (e) { console.log("✗ " + (e.message || e)); process.exitCode = 2; }
})();
