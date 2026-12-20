// スクリーンショットの読み取り（徽章一覧・ロスレコスキル画面・素質収集画面）。
// 読み取りそのものは共通部分の sim_ocr_core.js（元は stellasora-shared/src/ocr-core.js。素質ノートの ocr-core.js と同じもの）。
// ここは計算ノートのデータ（徽章の項目・ロスレコのアシスト名・音符の並び）を渡し、進み具合・エラーを日本語の文にするだけ。
// 画像はブラウザの中だけで読む（サーバーには送らない）。説明は docs/ocr.md。
(function (S) {
  const C = () => window.OCR_CORE;
  const MSG = {
    emOcrPrep: "読み取りの準備をしています…（初めてのときは少し時間がかかります）",
    emOcrReading: "文字を読んでいます…",
    ocrReadingFile: a => `文字を読んでいます…（${a.i}/${a.n} 枚目）`,
    emOcrLoadFail: "読み取りの部品を読み込めませんでした（通信を確認してください）",
    emOcrBadImage: "画像を開けませんでした",
    lrOcrNoAssist: "アシスト効果の枠が見つかりませんでした。ロスレコスキル画面を、音符とアシスト効果が全部入るように撮ってください",
    lrOcrFewNotes: a => `音符の数が ${a.n} 個しか読めませんでした（ステータスの音符だけで7個あるはずです）`,
  };
  const text = (k, a) => typeof MSG[k] === "function" ? MSG[k](a || {}) : MSG[k] || k;
  const say = onMsg => onMsg && ((k, a) => onMsg(text(k, a)));
  const wrap = async fn => { try { return await fn(); } catch (e) { if (e instanceof C().OcrError) throw new Error(text(e.message, e.args)); throw e; } };

  // 画面の項目名 → 計算の項目（属性つきのものは属性を外してまとめる）
  const EL = ["水", "火", "風", "地", "光", "闇"];
  const names = () => {
    const out = [];
    (window.EMBLEM_OPTIONS || []).forEach(o => {
      if (o.type === "potLv") return;
      if (o.key === "elemDmg") EL.forEach(e => out.push([e + "属性ダメージ", o]));
      else if (o.key === "resPen") EL.forEach(e => out.push([e + "属性耐性貫通", o]));
      else if (o.key === "critRate") out.push(["会心率", o]);
      else out.push([o.label.replace(/（.*?）/g, ""), o]);
    });
    return out;
  };
  const optionOf = k => (window.EMBLEM_OPTIONS || []).find(x => x.key === k);

  // 徽章一覧。file: 画像のファイル（貼り付けた画像も）。pots: [[日本語名, 英語名, 項目のキー]]。返り値: 上から順の行 [{ k, q, t, label, warn, ... }]
  // opt（読み比べ用。ふだんは渡さない）: { pre, potRe, psm, dpi }（sim_ocr_core.js の readEmblem）
  S.ocrEmblem = (file, pots, onMsg, opt) => wrap(async () => {
    const rows = await C().readEmblem(file, { names: names(), pots, optionOf, onMsg: say(onMsg), opt: opt || {} });
    return rows.map(r => r.nopot ? r : Object.assign({}, r, { q: r.q || null }));   // 品質が読めない行は q: null
  });

  // 記録の画面: 画面の種類（素質のカードが2枚以上あれば素質収集 pot、なければロスレコスキル rec）
  S._ocrDbg = { findCards: P => C()._dbg.findCards(P), pixels: i => C()._dbg.pixels(i), whiteRuns: (P, t, m) => C()._dbg.whiteRuns(P, t, m) };   // 読み比べ用
  S.recScreen = file => wrap(() => C().recScreen(file));

  // 素質収集画面から、素質とLvを読む。cands: [{ slot, jp, pots: [{ ja, key, core }] }]。only: 読む巡遊者（slot）
  // 返り値: { got: { slot: { key: { lv, ja, core, warn } } }, sums: { slot: { base, emb } }, miss: [読めなかった名前] }
  S.ocrPotentials = (files, cands, onMsg, only) => wrap(() => C().readPotentials(files, cands, say(onMsg), only));

  // ロスレコスキル画面から、音符の数とメインのロスレコを読む。メインのロスレコは、アシスト効果の名前から引く（名前はロスレコごとに違う）
  // 返り値: { notes: [{ note, n, hue?, elem? }], lrs: [{ id, names, read, other }], warn: [文] }
  S.ocrRecord = (file, onMsg) => wrap(async () => {
    const assists = [];
    LOSTRECORDS.forEach(x => ((S.LR_FX[x.id] || {}).assists || []).forEach(a => a.name && assists.push([a.name, x.id])));
    const r = await C().readRecord(file, { assists, noteBase: S.NOTE_BASE, onMsg: say(onMsg) });
    const lrs = r.lrs.map(x => {
      const read = x.read + (x.amb ? "（未発動で名前が一部しか見えず、候補が2つ以上あります）" : "");
      return x.key == null ? { id: null, read } : { id: x.key, names: x.names, read, other: x.other };
    });
    return { notes: r.notes, lrs, warn: r.warn.map(([k, a]) => text(k, a)) };
  });
})(window.SIM);
