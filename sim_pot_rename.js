// 自動生成（stellasora-shared/tools/sync.mjs）。元は stellasora-shared/src/pot-rename.js。ここは直さない（window.POT_RENAME_DATA に載せる）
(function () {
// 素質の英語名を直したときの読み替え表（計算ノート・素質ノート共通。2026-12-23）
// 英語名が出る前の新キャラは、日本語名から付けた仮の英語名を使う。公式の英語名が出たら、次を同じ回に直す:
//   ・計算ノートの素質の名前（data/trekkers_new.js・data/potential_ja.js・data/spec_user.js）
//   ・素質ノート本番の potentials.name_en
//   ・この表に「巡遊者のゲームID: { 前の名前: 新しい名前 }」を足す（足した行は消さない）
// 使うところ:
//   ・計算ノート: 保存したビルド・共有コードに残っている前の名前の入力を、読み込んだときに新しい名前へ移す（sim_pots.js の migratePotRename）
//   ・公開前の突き合わせ（計算ノート tools/new_trekker.js）: 前の名前がどちらのサイトにも残っていないかを確かめる
const POT_RENAME = {
  // 166: { 'Jingle Cane': '（公式の英語名）' },   // ナズナ（聖夜）
};

/** 前の名前なら新しい名前を返す（直していなければそのまま） */
function renamedPotential(trekkerId, name) {
  return (POT_RENAME[trekkerId] || {})[name] || name;
}
window.POT_RENAME_DATA = { POT_RENAME, renamedPotential };
})();
