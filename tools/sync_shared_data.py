# 共有データ（stellasora-data の v1/）を、計算ノートと素質ノートの本番から作り直す（DATA_SOURCES.md）。
#   python tools/sync_shared_data.py
# 順に実行する: 計算ノートの tools/build_shared.py（data/shared/potentials.json）→ stellasora-data の tools/import_calc.py（巡遊者・素質・効果）
#   → tools/import_calc_records.js（ロスレコ・音符）→ tools/check.py（形の確認）→ tools/missing.py（足りないもの一覧）
# コミット・push はしない。最後に両方のリポジトリの差分を出すので、見てからコミットする（stellasora-data の CHANGELOG.md も書く）。
# 計算ノートを公開したあとに実行する。
import os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.environ.get('STELLA_DATA_DIR') or os.path.join(ROOT, '..', 'stellasora-data')
if not os.path.isdir(DATA):
    sys.exit('stellasora-data が見つからない: ' + DATA + '（STELLA_DATA_DIR で場所を渡せる）')


def run(cmd, cwd):
    print('▶ ' + ' '.join(cmd))
    r = subprocess.run(cmd, cwd=cwd)
    if r.returncode != 0:
        sys.exit('止めました: ' + ' '.join(cmd))


py = [sys.executable, '-X', 'utf8']
run(py + ['tools/build_shared.py'], ROOT)
run(py + ['tools/import_calc.py', os.path.join(ROOT, 'data', 'shared', 'potentials.json')], DATA)
run(['node', 'tools/import_calc_records.js', ROOT], DATA)
run(py + ['tools/check.py'], DATA)
run(py + ['tools/missing.py'], DATA)
for name, d in (('計算ノート', ROOT), ('stellasora-data', DATA)):
    st = subprocess.run(['git', 'diff', '--stat'], cwd=d, capture_output=True, text=True, encoding='utf-8').stdout.strip()
    print('\n■ %s の差分\n%s' % (name, st or '（なし）'))
print('\n差分を見て、両方をコミットする。stellasora-data は CHANGELOG.md に書いてから push する。')
