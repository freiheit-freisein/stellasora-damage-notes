// ゲームの素質プリセットコード（プリセット共有サイトの「ゲームで使えるコード」と同じ形）の読み込みと作成。
// 形は sim_preset_code.js（共通部分）を見る。ここは計算ノートの編成・素質Lvとの読み替えだけ
// 枠の順の素質は data/preset_map.js（プリセット共有サイトのデータから作った対応表）。結び付けは日本語名（巡遊者は c.jp、素質は data/potential_ja.js）。
// 英語名は両サイトで違うことがある（スグハなど）ので使わない。全角・半角の違い（「セイナ（原点）」と「セイナ(原点)」など）はそろえて比べる
// ゲームの決まり（ゲーム内で確認済み）: コアは1人ちょうど2つ・サブはLv0〜6・同じ巡遊者は2枠に入らない（同じ巡遊者のコードは、ゲームでエラーになる）
(function (S) {
  const M = () => window.PRESET_MAP || { trekkers: {}, slots: {} };
  const SLOTS = ["main", "s1", "s2"];
  const nz = t => String(t || "").normalize("NFKC").replace(/\s+/g, "");
  const chOfJa = ja => S.CH.find(c => nz(c.jp) === nz(ja));
  // 対応表の枠（素質の日本語名）→ 計算ノートの素質の英語名。日本語名が分からない素質は null（その枠は読み書きしない）
  const slotMap = (c, role) => {
    const ja = Object.keys(M().slots).find(k => nz(k) === nz(c.jp)), r = ja && M().slots[ja][role];
    if (!r) return null;
    const rev = {}; Object.entries((window.POTENTIAL_JA || {})[c.en] || {}).forEach(([en, j]) => { rev[nz(j)] = en; });
    const f = n => (n && rev[nz(n)]) || null;
    return { core: r.core.map(f), sub: r.sub.map(f) };
  };

  // コードの読み書きは共通部分（sim_preset_code.js = stellasora-shared/src/preset-code.js の書き出し。素質ノートの preset.js と同じもの）
  const PC = () => window.PRESET_CODE;
  const MSG = {
    empty: "プリセットコードが空です",
    invalid_chars: "プリセットコードの形式が正しくありません",
    invalid_base64: "プリセットコードの形式が正しくありません",
    invalid_length: "プリセットコードの長さが正しくありません",
    invalid_trekker: "巡遊者のIDが正しくないコードです",
    duplicate_trekker: "同じ巡遊者が2回入っているコードです",
    invalid_level: "素質のLvが正しくないコードです",
    too_many_cores: "コア素質が3つ以上あるコードです",
  };
  function decode(input) {
    try { return PC().decodePreset(input); }
    catch (e) { if (e instanceof PC().PresetCodeError) throw new Error(MSG[e.message] || "プリセットコードを読めませんでした（" + e.message + "）"); throw e; }
  }
  const encode = members => PC().encodePreset(members);

  // ---- 徽章の受け渡し（素質ノート ⇄ 計算ノート。2026-11-20）----
  // URL の # のうしろの e=。[主力, 支援1, 支援2] の JSON を UTF-8 の base64url（+→-、/→_、末尾の = なし）にしたもの。
  // 1人分は12枠（初級4・中級4・上級4）、空きは null。1枠 = { k, q?, e?, t? }。t は素質レベル上昇の対象の素質の日本語名
  // （素質ノートの stellasora-site/docs/emblem-share.md と public/js/emblems.js の encodeEmblemsParam / decodeEmblemsParam と同じ形）
  // e（属性）: 計算ノートの徽章は巡遊者の属性で数えるので、書き出しは巡遊者の属性を入れ、読み込みでは使わない
  const KINDS = ["triangle", "circle", "star"];
  const LVQ = ["gold", "rainbow2", "rainbow3"];
  const isLvOpt = o => o.type === "skillLv" || o.type === "potLv";
  const optOf = k => (window.EMBLEM_OPTIONS || []).find(o => o.key === k);
  const b64u = s => { let bin = ""; new TextEncoder().encode(s).forEach(b => { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const unb64u = s => new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/-/g, "+").replace(/_/g, "/")), ch => ch.charCodeAt(0)));
  const potJa = (c, en) => ((window.POTENTIAL_JA || {})[c.en] || {})[en] || en;
  const potEn = (c, ja) => { const o = (window.POTENTIAL_JA || {})[c.en] || {}; return Object.keys(o).find(en => nz(o[en]) === nz(ja)) || null; };
  // 今の3人の徽章 → e= の値（徽章が1つも無ければ ""）。オフにしている徽章は書き出さない
  S.embEncode = function (G) {
    const out = SLOTS.map(k => {
      const id = G.team[k], c = S.CH.find(x => x.id === id), cs = G.chars[id];
      if (!c || !cs) return null;
      const slots = [];
      KINDS.forEach(kind => {
        const i = (cs.emb || []).findIndex(e => e.kind === kind), e = cs.emb[i];
        [0, 1, 2, 3].forEach(j => {
          const sl = e && cs.embOn[i] && e.slots[j], o = sl && sl.k && optOf(sl.k);
          if (!o) { slots.push(null); return; }
          const r = { k: o.key };
          const q = isLvOpt(o) && sl.q === "rainbow" ? "rainbow3" : sl.q;   // 前の入力の「虹」は +3
          if (q) r.q = q;
          if (o.key === "elemDmg" || o.key === "resPen") r.e = c.el;
          if (o.type === "potLv" && sl.t) r.t = potJa(c, sl.t);
          slots.push(r);
        });
      });
      return slots.some(Boolean) ? slots : null;
    });
    return out.some(Boolean) ? b64u(JSON.stringify(out)) : "";
  };
  // e= の値 → 3人の徽章の枠に入れる（G を書き換える）。戻り値は入れた巡遊者の名前。読めなければ Error
  S.embApply = function (G, param) {
    let raw;
    try { raw = JSON.parse(unb64u(param)); } catch (e) { throw new Error("徽章のデータを読めませんでした"); }
    if (!Array.isArray(raw)) throw new Error("徽章のデータを読めませんでした");
    const names = [];
    SLOTS.forEach((k, mi) => {
      const m = raw[mi], id = G.team[k], c = S.CH.find(x => x.id === id), cs = G.chars[id];
      if (!Array.isArray(m) || !c || !cs) return;
      KINDS.forEach((kind, b) => {
        const i = cs.emb.findIndex(e => e.kind === kind);
        if (i < 0) return;
        cs.emb[i].slots.forEach((sl, j) => {
          const r = m[b * 4 + j], o = r && typeof r === "object" && optOf(r.k);
          const ok = o && (!o.only || o.only === kind);
          sl.k = ok ? o.key : "";
          sl.cat = ok && S.contrib ? S.contrib.catOfKey(o.key) : "";
          sl.q = !ok ? "gold" : isLvOpt(o) ? (LVQ.indexOf(r.q) >= 0 ? r.q : "gold") : (o.tiers[r.q] != null ? r.q : "gold");
          const en = ok && o.type === "potLv" && typeof r.t === "string" ? potEn(c, r.t) : null;
          if (en) sl.t = en; else delete sl.t;
        });
        cs.embOn[i] = 1;
      });
      names.push(c.jp);
    });
    if (!names.length) throw new Error("徽章のデータに巡遊者の分がありませんでした");
    return names;
  };
  // URL の # のうしろ（p=…&e=… など）を分ける。プリセットコードは base64（+ / =）なので & で分けてよい
  S.hashParams = function (h) {
    const o = {};
    String(h || "").replace(/^#/, "").split("&").forEach(kv => { const i = kv.indexOf("="); if (i > 0) o[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); });
    return o;
  };

  // コード → 編成と素質Lv（G を書き換える）。戻り値は読み込んだ巡遊者の名前
  // ロスレコの入ったコード（53バイト。2026-12-22 の更新から）は、メイン・サブのロスレコも入れる（突破はコードに無いので変えない）。
  // ゲーム内ID → 名前は sim_record_ids.js（共通部分 stellasora-shared/src/record-ids.js の書き出し）。名前で計算ノートのロスレコを探す。
  // 戻り値の配列の .records に { n: 入れた枚数, miss: [この計算ページに無いロスレコのID・名前] }（ロスレコの無いコードは null）
  S.presetApply = function (G, input) {
    const dec = decode(input), members = dec.members;
    const names = [];
    members.forEach((m, i) => {
      const ja = M().trekkers[String(m.id)];
      const c = ja && chOfJa(ja);
      if (!c) throw new Error("この計算ページにない巡遊者のコードです（" + (ja || "ID " + m.id) + "）");
      const map = slotMap(c, i === 0 ? "main" : "support");
      if (!map) throw new Error("素質の対応表がない巡遊者です（" + c.jp + "）");
      G.team[SLOTS[i]] = c.id;
      const cs = G.chars[c.id];
      cs.pots2 = cs.pots2 || {};
      if (c.id === "willow") cs.pots = {};   // ウィローの前の入力（pots）が残っていると、読み替えで上書きされるため消す
      cs.sup = {};   // ナツカ・エレノアの前の入力（sup）も同じ
      map.core.forEach((name, k) => { if (name) cs.pots2[S.potKey(name)] = m.core[k] ? 1 : 0; });
      map.sub.forEach((name, k) => { if (name) cs.pots2[S.potKey(name)] = m.sub[k]; });
      names.push(c.jp);
    });
    names.records = null;
    if (dec.records) {
      const nameOf = (window.RECORD_IDS && window.RECORD_IDS.recordNameOf) || (() => null);
      const miss = [];
      const pick = gid => {
        if (!gid) return "";
        const ja = nameOf(gid), r = ja && (window.LOSTRECORDS || []).find(x => nz(x.name) === nz(ja));
        if (!r) { miss.push(ja || "ID " + gid); return ""; }
        return r.id;
      };
      G.lrMain = dec.records.main.map(pick);
      G.lrSub = dec.records.sub.map(pick);
      names.records = { n: G.lrMain.concat(G.lrSub).filter(Boolean).length, miss };
      // 記録コード（ゲームの記録詳細の「コードをコピー」）には音符も入っている。音符のIDは 90011 から画面の並び順
      //   （強撃・幸運・爆発・体力・集中・器用・必殺・水・火・風・地・光・闇。素質ノートの NOTES と同じ並び。stellasora-calc/docs/preset-code-migration/FORMAT.md）。
      //   0 の音符はコードに入らないので、記録コードのときは全部 0 にしてから入れる。プリセットコード（音符なし）のときは今の入力のまま
      const ex = dec.records.extra || [];
      if (ex.length) {
        Object.keys(G.notes || {}).forEach(k => { G.notes[k] = 0; });
        G.notes = G.notes || {};
        G.notesTot = true;   // コードの音符はゲームの画面と同じ合計（サブのロスレコの初期の音符も入った数）。チトセの記録コードで画面の数と同じだった
        let n = 0;
        ex.forEach(x => { const key = (S.NOTE_ALL || [])[x.id - 90011]; if (key) { G.notes[key] = x.value; n++; } else miss.push("音符 ID " + x.id); });
        names.records.notes = n;
      }
    }
    return names;
  };
  // 読み込んだロスレコの一言（ロスレコの無いコードは ""）
  S.presetRecordsMsg = names => {
    const r = names && names.records;
    if (!r) return "";
    return "ロスレコ " + r.n + "枚" + (r.notes ? "・音符 " + r.notes + "種類" : "") + (r.miss.length ? "（この計算ページで読めなかったもの: " + r.miss.join("・") + "）" : "");
  };
  // 今の編成と素質Lv → コード。ゲームで読めないものは作らない（日本語のメッセージの Error）
  S.presetMake = function (G) {
    const ids = SLOTS.map(k => G.team[k]);
    if (new Set(ids).size !== 3) throw new Error("同じ巡遊者が2回入っています（ゲームではエラーになるため作れません）");
    const idOf = c => Object.keys(M().trekkers).find(k => nz(M().trekkers[k]) === nz(c.jp));
    const members = ids.map((id, i) => {
      const c = S.CH.find(x => x.id === id), map = slotMap(c, i === 0 ? "main" : "support"), sid = idOf(c);
      if (!map || !sid) throw new Error("素質の対応表がない巡遊者です（" + c.jp + "）");
      const p2 = G.chars[id].pots2 || {};
      const core = map.core.map(name => (name && +(p2[S.potKey(name)] || 0) > 0) ? 1 : 0);
      const sub = map.sub.map(name => Math.round(+(name && p2[S.potKey(name)]) || 0));
      const role = i === 0 ? "主力" : "支援";
      if (core.reduce((a, b) => a + b, 0) !== 2) throw new Error(`${c.jp}（${role}）のコア素質を、ちょうど2つ取得にしてください（今は ${core.reduce((a, b) => a + b, 0)} つ）`);
      if (sub.some(lv => lv < 0 || lv > 6)) throw new Error(`${c.jp}（${role}）の素質のLvは 0〜6 にしてください（Lv7以上は徽章で上がる分なので、コードには入りません）`);
      return { id: +sid, core, sub };
    });
    const code = encode(members);
    const back = decode(code).members;   // 念のため読み戻して、同じになることを確かめる
    members.forEach((m, i) => { const b = back[i]; if (b.id !== m.id || b.core.join() !== m.core.join() || b.sub.join() !== m.sub.join()) throw new Error("コードを作れませんでした（読み戻しが一致しません）"); });
    return code;
  };
})(window.SIM);
