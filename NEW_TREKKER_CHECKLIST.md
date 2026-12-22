# 新キャラ登録チェックリスト

新キャラごとに、このファイルを `docs/upcoming/<名前>/CHECKLIST.md` に写して印を付けていく。
くわしいやり方は [NEW_TREKKER.md](NEW_TREKKER.md)。途中でいつでも `node stellasora-calc/tools/new_trekker.js <名前>` で ✗ を確かめられる。

印: `[x]` 済み／`[ ]` まだ／`[-]` 要らない（理由を書く）

## A. ユーザーからもらうもの

- [ ] 新キャラを入れたプリセットの**共有コード** 1つ（ゲームIDと素質の枠の校正に使う）
- [ ] 詳細: Lv90 の HP・攻撃・防御・会心（ステータス詳細の2画面）
- [ ] スキル: 4つの Lv1・Lv2（「↑」）、Lv10（スキルプレビュー）、CD と必殺技のSP
- [ ] 素質: 主力・支援の全部（特化1・特化2・汎用）の Lv1 と Lv6
- [ ] コア素質のダメージ倍率が、どのスキルのレベルで伸びるか（スキルを1つだけ上げて素質画面を見る）
- [ ] 心相: 5つの文
- [ ] 心相のステータスボーナス（1つ目の心相の「心相ステータス詳細」）
- [ ] 信頼ボーナス（1画面。借りる表の確認用）
- [ ] 同時に出たロスレコの Lv1・突破I の画面（コア・アシスト2つ・基礎ステ）
- [ ] 最後に: 公開と Discord 通知の OK

## B. 素質ノート（stellasora-site）

- [ ] 共有コードを読んでゲームIDを出す（新しい53バイトの形も読める）
- [ ] 巡遊者を登録（`/admin`: ID・日本語名・英語名・属性・★・実装日）。属性を空にしない
- [ ] アイコンを入れる（`/admin` のアイコン取り込み）
- [ ] 素質名の JSON（`data/potentials/<ID>-<名前>.json`、build1・build2 は5個で先頭2つがコア、common は6個）
- [ ] 主力と支援で同じ名前の素質があれば、英語キーを分けるか決める（カエデの「守り」「加護」の例）
- [ ] `scripts/register-potentials.mjs` で本番に登録
- [ ] `/admin-potentials` で共有コードを読んで校正（32行すべて `calibrated`）

## C. 計算ノート（stellasora-calc）

- [ ] `node tools/new_trekker.js --add <ID>` で枠・日本語名・素質の日本語名を作る
- [ ] `trekkers_new.js`: `role`・`faction`・`cv`
- [ ] `trekkers_new.js` の `stats`: `from`（HP が同じ巡遊者）・`atkFrom`（攻撃が同じ巡遊者）・心相の表
- [ ] `trekkers_new.js` の `skills`: 4つの `hits`（画面で見た Lv はその値、残りは推定）
- [ ] `trekkers_new.js` の素質の `text`・`nums`
- [ ] `data/skill_ct.js`: CD と必殺技のSP
- [ ] `data/heart_wiki.js`: 心相5つ
- [ ] `sim_data.js`: 計算の定義（ヒットのタグ・`talentBonus`）
- [ ] `sim_lr.js` の `SKILL_FX`（自己バフ・コア素質の追加ダメージ）。**必ず `nodict: true`**
- [ ] `data/spec_user.js`: 素質の効果（Max! の素質は `ext:"cap"`）
- [ ] `data/lr_new.js`・`sim_lr.js` の `LR_SRC`: 同時に出たロスレコ
- [ ] `node tools/export_site_records.js` → stellasora-shared で `node tools/sync.mjs`（ロスレコを素質ノートへ）
- [ ] `data/changelog.js` に行を足す

してはいけないこと（毎回見る）:

- [ ] `V2_CHARS` に足していない（41人で固定）
- [ ] 素質の英語キーを、登録後に変えていない
- [ ] 素質の `name` に日本語を入れていない

## D. 確認と公開

- [ ] `node tools/new_trekker.js <名前>` で ✗ が0（辞書が基準と同じことも）
- [ ] 計算ページで、主力・支援の両方で落ちずに計算できる（プレビューで確認）
- [ ] 計算ノートを公開（`build_site.py` → `wrangler pages deploy`）
- [ ] 素質ノートを公開（`git push`）
- [ ] 素質ノートの `data/changelog.json` に行を足す
- [ ] Discord の通知は両サイトで**1通**。dry-run を見せて OK をもらってから送る
- [ ] stellasora-data: `tools/sync_shared_data.py` で作り直し、差分を見せてから `CHANGELOG.md`・push（push 前に確認）
- [ ] 使い終わったプレビューのサーバーを止める
