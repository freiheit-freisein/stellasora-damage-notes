# 新キャラの登録手順（素質ノート＋計算ノート）

どのデータをどこで直すか（元はどこか）は [DATA_SOURCES.md](DATA_SOURCES.md)。

新しい巡遊者が実装されたときに、2つのサイトへ抜けなく入れるための手順です。
**人がやることは「ゲームの画面を撮って渡す」「コードを1つ渡す」「公開・通知のOKを出す」だけ**にして、残りは Claude とツールが行います。

印を付けながら進めるときは [NEW_TREKKER_CHECKLIST.md](NEW_TREKKER_CHECKLIST.md) を新キャラのフォルダに写して使う。

確認は、いつでも次の1行でできます（抜けている所に ✗ が付きます）。

```
node stellasora-calc/tools/new_trekker.js
```

- 引数なし: 素質ノートにいて計算ノートにいない巡遊者を探し、計算ノートの新キャラ全員を確認する
- `node stellasora-calc/tools/new_trekker.js カエデ`: 1人だけ確認する（日本語名・英語名・ゲームIDのどれでもよい）

---

## 人がやること（ユーザー）

| いつ | 渡すもの | 使い道 |
|---|---|---|
| 実装日 | 新キャラを入れた**素質プリセットの共有コード**を1つ | ゲームID（共有コード上の番号）と、素質の枠の並び（校正） |
| 実装日 | ゲームの画面のスクリーンショット（下の一覧） | ステータス・スキル・素質・心相の数値 |
| 最後 | 公開と Discord 通知の OK | 両サイトの公開 |

撮る画面（多いほど推定が減る）:

1. 巡遊者プレビューの能力値（Lv90 の HP・攻撃・防御・会心）
2. スキル画面: 4つのスキル（通常・主力・支援・必殺技）の Lv1 と Lv2（「↑」の値）、できればスキルプレビューの Lv10。CT と必殺技のSP
3. 素質: 主力・支援の全部（Lv1 と Lv6 の値。プレビューで見える範囲）
4. 心相: 5つの心相の文と、ステータスボーナス（1凸 の画面。カエデは会心ダメージ +6%）
5. 同時に出たロスレコ（モチーフなど）の Lv1・突破I の画面

---

## 1. 素質ノートに巡遊者と素質を入れる（Claude）

素質ノート（stellasora-site）側。2026-12-09 に素質ノートのセッションが本番で確かめた一覧から。

1. **巡遊者の登録**（本番DB `trekkers`）: `/admin` で、ゲームID・日本語名・英語名・属性・★・実装日を入れる。
   - そのIDを含むコードが投稿されると、自動で「未登録 #ID」として入るので、それを埋めればよい。
   - 属性が空だと、属性の絞り込みに出ない（スグハで起きた）。
   - 新キャラのIDは大きいとは限らない（カエデは121）。探すときは、全件を名前とIDの両方で探す（ツールはそうしている）。
2. **アイコン**: `/admin` のアイコン取り込みで画像を1枚入れる（D1 の `trekker_icons`、表示は `/api/icons/:id`）。
3. **素質名と枠**（本番DB `potentials`）:
   - 素質名を `stellasora-site/data/potentials/<ゲームID>-<名前>.json` に書く（build1・build2 は5個ずつ・先頭2つがコア、common は6個）。
   - `scripts/register-potentials.mjs` で本番に登録する（ADMIN_TOKEN はスクリプトの中で読み、画面に出さない）。
   - `/admin-potentials` で校正コード（ユーザーの共有コード）を読み込み、枠を決める。主力・支援で計32行、全部 `calibrated` になればよい。
   - 抜けると、素質が「枠1〜12」と出る。徽章の「素質レベル上昇」の候補が出ない。徽章OCRが素質を読めない。
4. **ロスレコの一覧**: 手では足さない。同時に出たロスレコは計算ノート（`data/lr_new.js`）に入れ、`node stellasora-calc/tools/export_site_records.js` で共通部分の `stellasora-shared/src/records-data.js` を作り直し、stellasora-shared で `node tools/sync.mjs` を実行して素質ノートの `public/js/records-data.js` に書き出す（2026-12-21 から。`records.js` はこのファイルを読む）。
   - 抜けると、投稿でそのロスレコが選べず、スクショ読み取りでも見つからない（カエデのとき、おかえりなさい・幸せの秘密が抜けていた）。

触らなくてよいもの:

- 徽章OCR（`emblem-ocr.js`）とロスレコOCR（`record-ocr.js`）は巡遊者の一覧を持たない。素質名は本番のAPI、ロスレコは `records.js` を使う。
- サイトマップは、ビルドの件数から自動で作られる。

ここまでで、`new_trekker.js` が「素質ノートにいて計算ノートにいない」と知らせるようになる。

## 2. 計算ノートに枠を作る（ツール）

```
node stellasora-calc/tools/new_trekker.js --add <ゲームID>
```

素質ノートの本番から、次の3つを自動で作る。

- `data/trekkers_new.js` の枠（ゲームID・英語名・日本語名・属性・★・実装日・素質の名前と並び）
- `data/trekker_ja.js` の日本語名
- `data/potential_ja.js` の素質の日本語名

英語名と素質の英語名は、**共有コードのキーになる**。英語名が出る前は、日本語名から仮の英語名を付けてよい（2026-12-23 ナズナ（聖夜））。
公式の英語名が出て直すときは、次を同じ回にそろえて直す（片方だけ直すと、公開前の突き合わせで止まる）:

- `data/trekkers_new.js`・`data/potential_ja.js`・`data/spec_user.js` の素質の名前
- 素質ノート本番の `potentials.name_en`
- `stellasora-shared/src/pot-rename.js` の `POT_RENAME` に「ゲームID: { 前の名前: 新しい名前 }」を足して `node tools/sync.mjs`（保存したビルド・共有コードの前の名前の入力を、読み込んだときに新しい名前へ移す。足した行は消さない）

## 3. ゲームの画面から埋める（Claude）

| 場所 | 入れるもの | メモ |
|---|---|---|
| `data/trekkers_new.js` の `role`・`faction`・`cv` | 役割など | |
| `data/trekkers_new.js` の `stats` | `from`（Lv90 の HP が同じ巡遊者）・`atkFrom`（攻撃が同じ巡遊者）・心相の表 | Lv90 の表示値に信頼・心相は入っていない |
| `data/trekkers_new.js` の `skills` | 4つの `{ ja, name, text, hits: [{ v1, v2, v10 }] }` | Lv1・Lv2 から伸び方の型が決まる（est.js） |
| `data/trekkers_new.js` の素質の `text`・`nums` | 素質の文と Lv1・Lv6 の値 | |
| `data/skill_ct.js` | CT と必殺技のSP | |
| `data/heart_wiki.js` | 心相5つ（キーは英語名） | |
| `sim_data.js` | 計算の定義（ヒット・`talentBonus`） | 心相のステータスボーナスのダメージ系は `talentBonus` |
| `sim_lr.js` の `SKILL_FX` | スキルの自己バフ | **必ず `nodict: true`**（辞書が変わるため） |
| `data/spec_user.js` | 素質の効果（確定したものは `done: true`） | 下書きは `data/spec_draft.js` |
| `data/lr_new.js`・`sim_lr.js` の `LR_SRC` | 同時に出たロスレコ | |
| `data/changelog.js` | 使う人向けの更新 | |

やってはいけないこと:

- `sim_share.js` の `V2_CHARS` に足さない（辞書が変わり、これまでの共有コードが全部読めなくなる）
- 素質の `name` に日本語を入れない（`potKey` で名前がぶつかる）
- `potentials` を `null` にしない（`{ main: [], support: [] }`）

## 4. 確認して公開する（ツール＋ユーザーのOK）

1. `node stellasora-calc/tools/new_trekker.js <名前>` で ✗ が0になるまで直す。
   共有コードの辞書が変わっていないことも、ここで確かめる。
2. 新しいロスレコがあれば `node stellasora-calc/tools/export_site_records.js` のあと stellasora-shared で `node tools/sync.mjs`（素質ノートで公開する）。
3. 計算ノートを公開する。`build_site.py` が先に両サイトの全員の突き合わせ（`new_trekker.js --all`・`export_site_records.js --check`）を実行し、✗ があれば公開を止める。公開のとき `build_site.py` が素質ノートの本番から `data/preset_map.js` を作り直すので、素質ノートのプリセットが計算ノートで開けるようになる。
4. 素質ノートは `git push`（main）で公開する。
5. 素質ノートの `data/changelog.json` と計算ノートの `data/changelog.js` に行を足し、両サイト共通の更新は Discord に**1通だけ**送る（送る前に dry-run を見せて OK をもらう）。

## 5. 共有データ（stellasora-data）に入れる（Claude）

計算ノートを公開したあとに、次の1行で作り直す（コミット・push はしない。差分を出すので、見てからコミットする）。

```
python stellasora-calc/tools/sync_shared_data.py
```

stellasora-data は `CHANGELOG.md` に書いてから push する（公開リポジトリなので、push の前にユーザーに確認）。

---

## ツールが見ていること

| 項目 | ✗ のときの症状 |
|---|---|
| 素質ノートにいて計算ノートにいない | 計算ノートで選べない |
| ゲームID（`trekkers_new.js` の `id`）が null・素質ノートと違う | 並び順がずれる。素質ノートのプリセットとつながらない |
| 属性・★・実装日が素質ノートと違う | 表示がサイトごとに違う |
| データ待ち（`stats`・`skills` がそろっていない） | 計算ページで「データ待ち」のまま |
| `trekker_ja.js` に日本語名がない | 素質の確認ページで英語名のまま |
| `potential_ja.js` に素質の日本語名がない | 素質の画面で英語名のまま。プリセットが開けない |
| 素質の日本語名が素質ノートと違う | 素質ノートのプリセットが計算ノートで開けない |
| 素質ノートの巡遊者の英語名・属性・★・実装日が空 | 属性の絞り込みに出ないなど |
| 素質ノートのアイコンがない・読めない | アイコンが代わりの表示になる |
| 素質ノートの素質が32個ない・枠が校正されていない・英語名が空 | プリセットが開けない（`preset_map.js` に入らない）。徽章の素質レベル上昇・徽章OCRが効かない |
| 計算ノートのロスレコが素質ノートの `records.js` にない | 素質ノートで選べない・スクショで読めない |
| 計算の定義がない・主力／支援で計算すると落ちる | 計算ページが動かない |
| `V2_CHARS` に入っている・`SKILL_FX` に `nodict` がない・辞書が基準と違う | これまでの共有コードが読めなくなる |
| `skill_ct.js` がない | 回転の計算が既定値になる |
| `changelog.js` に載っていない | 使う人に知らせ忘れる |

△ は「まだ」の印（心相のステータスボーナス、素質の確定の数、ロスレコ、`preset_map.js`、stellasora-data など）。公開を止めるものではない。

素質ノート・stellasora-data のファイルは、計算ノートの隣のフォルダ（`../stellasora-site`・`../stellasora-data`）を見る。無ければその確認は飛ばす。

辞書の基準は `tools/dict_baseline.json`。辞書を変えてよいとき（ほぼ無い）だけ `node stellasora-calc/tools/new_trekker.js --dict-save` で保存し直す。
