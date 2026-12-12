// スキルの確認（/edit の「スキルの確認」で採用・確定して書き出し、チャットに貼ってもらったもの）。
// キー: 巡遊者の英語名 → { at: 日付, g: ゲームで見た数字, r: 報告, fix: 確定した値, fixAt, memo }
//   g/r/fix のキーは「技:数字の番号」（技は basic/main/support/ult。番号は data/trekkers.js の skills[].nums の列。「p」付きは控えだけにある数字）
//   fix の中は { Lv: { v: 値, by: cur|ref|manual|game|rep|est|reg } }
// /edit はこれを確認済みとして数える（ブラウザの確認はこの上に重ねる）。計算は tools/make_sk_fix.js で作る data/sk_fix.js を使う。
// 取り込みの手順は tools/make_sk_fix.js の先頭。
window.SK_CHECK_REV = "20261212000000";   // ここを変えると、ブラウザに残っている同じ巡遊者のスキルの確認より、このファイルを優先する
window.SK_CHECK = {};
