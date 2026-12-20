# データの元（どこを直せばよいか）

同じデータを2か所以上で手で直すと、ずれが出る（2026-12 にフユカの素質名の入れ違い・カエデのIDの抜け・ロスレコ2枚の抜けが起きた）。
そこで、データの種類ごとに**元は1か所**と決め、ほかの場所は元から自動で作る。直すときは、必ず元を直す。

## 元の一覧

| データ | 元 | ほかの場所（自動で作る） | 作るもの |
|---|---|---|---|
| 巡遊者のID・日本語名・英語名・属性・★・実装日・アイコン | 素質ノートの本番（D1 `trekkers`、`/admin`） | 計算ノートの `data/trekkers_new.js`・`data/trekker_ja.js`（新キャラの枠）、`data/preset_map.js` | `tools/new_trekker.js --add`、公開のときの `build_site.py` |
| 素質の日本語名・英語名・枠（slot） | 素質ノートの本番（D1 `potentials`、`/admin-potentials` で校正） | 計算ノートの `data/potential_ja.js`（新キャラ）、`data/preset_map.js`、`data/shared/potentials.json` | `tools/new_trekker.js --add`、`build_site.py`、`tools/build_shared.py` |
| 素質の数値・効果 | 計算ノート（`data/trekkers*.js`・`data/spec_user.js`・`data/pot_check.js` など） | `data/shared/potentials.json` → stellasora-data | `tools/build_shared.py` → `tools/sync_shared_data.py` |
| ロスレコ（名前・★・属性・アシスト効果名・数値） | 計算ノート（`data.js`・`data/lr_auto.js`・`data/lr_new.js`・`sim_lr.js`） | 共通部分 `stellasora-shared/src/records-data.js` → 素質ノートの `public/js/records-data.js`、stellasora-data の `v1/records.json` | `tools/export_site_records.js` のあと stellasora-shared の `node tools/sync.mjs`、`tools/sync_shared_data.py` |
| 音符 | 計算ノート | stellasora-data の `v1/notes.json` | `tools/sync_shared_data.py` |
| 共有データ（stellasora-data の `v1/`） | 上の元から作る写し。手で直さない | — | `tools/sync_shared_data.py` |

## 決め事

- **元でない場所は手で直さない。** 自動で作ったファイルの先頭には「手で直さない」と書いてある。
- **計算ノートの英語名は変えない。** 共有コードのキー（素質名・巡遊者名）なので、変えるとこれまでのコードが読めなくなる。素質ノートと英語名が違っても（スグハは Suguha と Leafia）、日本語名とIDで結ぶ。
- **ずれは公開の前に止める。** 次の確認で ✗ が出たら公開しない。
  - `node tools/new_trekker.js --all`: 全員の巡遊者名・ID・属性・★・実装日、素質の日本語名、ロスレコの一覧が両サイトで合うか。共有コードの辞書が変わっていないか。
  - `node tools/export_site_records.js --check`: 共通部分（stellasora-shared）のロスレコの一覧が、計算ノートから作ったものと同じか。素質ノートのコピーが共通部分と同じかは stellasora-shared の `node tools/sync.mjs --check`。
  - 計算ノートは `tools/build_site.py`（公開のたび）が、素質ノートは公開の手順が、この2つを実行する。

## まだ2か所にあるもの

- 徽章・ロスレコの OCR（計算ノートの `sim_ocr.js`、素質ノートの `emblem-ocr.js`・`record-ocr.js`）。直すときは両方そろえる。まとめるのはあとで。
