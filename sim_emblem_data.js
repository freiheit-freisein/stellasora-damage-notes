// 自動生成（stellasora-shared/tools/sync.mjs）。元は stellasora-shared/src/emblem-options.js。ここは直さない（window.EMBLEM_DATA に載せる）
(function () {
// 徽章の項目（計算ノート・素質ノートで共通）
//
// 出典: ステラソラWiki（https://stellasora.wikiru.jp/?徽章）とゲームの画面。
// 三角章(Lv70) / 円形章(Lv80) / 六星輝章(Lv90) の3種。各徽章に特性4つ（重複なし）。品質は 緑・青・金・虹。
// 円形章はスキルレベル上昇（金・虹のみ）、六星輝章は素質レベル上昇（金・虹のみ）が出る。
//
// キーは両サイトの保存データ・受け渡し（URL の e=）・計算ノートの共有コードの辞書に入っている。キーは変えない・消さない。並びも変えない。
//
// 1項目:
//   key: キー / ja: 日本語名 / en: 英語名（ゲームの英語版の表記）
//   type: stat（値） / skillLv（スキルレベル +1〜3） / potLv（素質レベル +1〜3）
//   fmt: pct（割合） / flat（数） / lv（+n）
//   tiers: 品質ごとの値。stat は green・blue・gold・rainbow（その品質が無ければ null）。
//          レベル上昇は gold（+1）・rainbow2（虹 +2）・rainbow3（虹 +3）
//   elem: 属性つき（属性ダメージ・属性耐性貫通。巡遊者の属性で1つにまとめて扱う）
//   only: その徽章にだけ出る（circle＝円形章 / star＝六星輝章）
//   note: 計算ノートで項目名のうしろに（）で出す補足

const T = (green, blue, gold, rainbow) => ({ green, blue, gold, rainbow });
const LV = (gold, rainbow2, rainbow3) => ({ gold, rainbow2, rainbow3 });

const EMBLEM_OPTIONS = [
  { key: 'basicDmg', ja: '通常攻撃ダメージ', en: 'Basic Attack DMG', type: 'stat', fmt: 'pct', tiers: T(0.10, 0.125, 0.15, 0.30) },
  { key: 'skillDmg', ja: 'スキルダメージ', en: 'Skill DMG', type: 'stat', fmt: 'pct', tiers: T(0.07, 0.08, 0.10, 0.20) },
  { key: 'ultDmg', ja: '必殺技ダメージ', en: 'Ultimate DMG', type: 'stat', fmt: 'pct', tiers: T(0.10, 0.13, 0.15, 0.30) },
  { key: 'elemDmg', ja: '属性ダメージ', en: 'DMG', type: 'stat', fmt: 'pct', tiers: T(0.04, 0.05, 0.06, 0.12), elem: true, note: '巡遊者の属性' },
  { key: 'resPen', ja: '属性耐性貫通', en: 'RES Penetration', type: 'stat', fmt: 'flat', tiers: T(35, 40, 53, 110), elem: true, note: '巡遊者の属性' },
  { key: 'critDmg', ja: '会心ダメージ', en: 'Crit DMG', type: 'stat', fmt: 'pct', tiers: T(0.08, 0.10, 0.12, null) },
  { key: 'critRate', ja: '会心率', en: 'Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, 0.15), note: '全般' },
  { key: 'basicCritRate', ja: '通常攻撃会心率', en: 'Basic Attack Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null) },
  { key: 'skillCritRate', ja: 'スキル会心率', en: 'Skill Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null) },
  { key: 'ultCritRate', ja: '必殺技会心率', en: 'Ultimate Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null) },
  { key: 'atkPct', ja: '攻撃力', en: 'ATK', type: 'stat', fmt: 'pct', tiers: T(0.04, 0.05, 0.06, 0.12) },
  { key: 'baseAtk', ja: '基礎攻撃力', en: 'Base ATK', type: 'stat', fmt: 'flat', tiers: T(70, 88, 105, null) },
  { key: 'hpPct', ja: 'HP', en: 'HP', type: 'stat', fmt: 'pct', tiers: T(0.04, 0.05, 0.06, 0.12) },
  { key: 'baseHp', ja: '基礎HP', en: 'Base HP', type: 'stat', fmt: 'flat', tiers: T(680, 850, 1020, null) },
  { key: 'defPct', ja: '防御力', en: 'DEF', type: 'stat', fmt: 'pct', tiers: T(0.10, 0.12, 0.15, null) },
  { key: 'baseDef', ja: '基礎防御力', en: 'Base DEF', type: 'stat', fmt: 'flat', tiers: T(35, 44, 53, null) },
  { key: 'spMain', ja: '主力SP獲得効率', en: 'Main SP Gain', type: 'stat', fmt: 'pct', tiers: T(0.10, 0.125, 0.15, 0.30) },
  { key: 'spSupport', ja: '支援SP獲得効率', en: 'Support SP Gain', type: 'stat', fmt: 'pct', tiers: T(0.135, 0.17, 0.203, 0.40) },
  { key: 'markDmg', ja: '印ダメージ', en: 'Mark DMG', type: 'stat', fmt: 'pct', tiers: T(0.27, 0.33, 0.40, 0.80) },
  { key: 'markCritRate', ja: '印会心率', en: 'Mark Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null) },
  { key: 'servantDmg', ja: '従者ダメージ', en: 'Summon DMG', type: 'stat', fmt: 'pct', tiers: T(0.07, 0.08, 0.10, 0.20) },
  { key: 'servantCritRate', ja: '従者会心率', en: 'Summon Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null) },
  { key: 'derivedDmg', ja: '派生物ダメージ', en: 'Derivative DMG', type: 'stat', fmt: 'pct', tiers: T(0.07, 0.08, 0.10, 0.20), note: '現状効果なし' },
  { key: 'derivedCritRate', ja: '派生物会心率', en: 'Derivative Crit Rate', type: 'stat', fmt: 'pct', tiers: T(0.05, 0.063, 0.075, null), note: '現状効果なし' },
  // 円形章のみ（金・虹）。虹は +2 と +3 がある
  { key: 'lvBasic', ja: '通常攻撃レベル上昇', en: 'Basic Attack Lv', type: 'skillLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'circle' },
  { key: 'lvMain', ja: '主力スキルレベル上昇', en: 'Main Skill Lv', type: 'skillLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'circle' },
  { key: 'lvSupport', ja: '支援スキルレベル上昇', en: 'Support Skill Lv', type: 'skillLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'circle' },
  { key: 'lvUlt', ja: '必殺技レベル上昇', en: 'Ultimate Lv', type: 'skillLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'circle' },
  // 六星輝章のみ（金・虹）。1枠につき特定の素質1つ
  { key: 'potMain', ja: '主力素質レベル上昇', en: 'Main Potential Lv', type: 'potLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'star', note: '特定1つ' },
  { key: 'potSupport', ja: '支援素質レベル上昇', en: 'Support Potential Lv', type: 'potLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'star', note: '特定1つ' },
  // 虹 +3 もある（セイナ(原点)の閃光の奥義 Lv+3 で確認）
  { key: 'potCommon', ja: '汎用素質レベル上昇', en: 'Common Potential Lv', type: 'potLv', fmt: 'lv', tiers: LV(1, 2, 3), only: 'star', note: '特定1つ' },
];

// 手で選ぶときの区分（区分 → 項目 → 値 の順に選ぶ）。[id, 日本語名, キー]。素質ノートは id から i18n のキー（emCat_<id>）にする
const EMBLEM_CATS = [
  ['stat', 'ステータス', ['hpPct', 'baseHp', 'atkPct', 'baseAtk', 'defPct', 'baseDef']],
  ['crit', '会心', ['critRate', 'basicCritRate', 'skillCritRate', 'ultCritRate', 'markCritRate', 'critDmg']],
  ['dmg', 'ダメージ・貫通', ['resPen', 'elemDmg', 'basicDmg', 'skillDmg', 'ultDmg', 'markDmg']],
  ['servant', '従者・派生', ['servantDmg', 'servantCritRate', 'derivedDmg', 'derivedCritRate']],
  ['lv', 'スキル・素質', ['lvBasic', 'lvMain', 'lvSupport', 'lvUlt', 'potMain', 'potSupport', 'potCommon']],
  ['other', 'その他', ['spMain', 'spSupport']],
];
window.EMBLEM_DATA = { EMBLEM_OPTIONS, EMBLEM_CATS };
})();
