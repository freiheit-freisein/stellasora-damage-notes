# 公開用のファイルを dist/ にまとめる（Cloudflare Pages の sim.stella-tool.com 用）。
#   python tools/build_site.py               … 先に tools/new_trekker.js --all・tools/export_site_records.js --check・stellasora-shared の sync.mjs --check を実行し、✗ なら止める
#   python tools/build_site.py --skip-check  … 確認を飛ばす（急ぐときだけ）
#   npx wrangler pages deploy dist --project-name stellasora-damage-sim --branch main
# - git で管理しているファイルだけを入れる（NOTES.md・tools・docs・Markdown は入れない）
# - HTML から読む JS・CSS に ?v=（コミットの短いハッシュ）を付ける。stella-tool.com は Cloudflare の設定で JS・CSS が
#   ブラウザに4時間キャッシュされるので、公開のたびに URL を変えて、新しいファイルを確実に読ませる
# - _headers: 計算ページ（/sim）は検索に出す。素質の確認ページ（/edit）は出さない（X-Robots-Tag: noindex）。HTML はキャッシュせず毎回確認する
# - _redirects: トップ（/）は計算ページ（/sim）へ 301。404.html: 無いURLは 404 を返す（無いと Cloudflare Pages がトップを 200 で返す）
# - robots.txt・sitemap.xml: 検索エンジン向け。短縮URL（/s/…）は functions が noindex を付ける
import os, re, shutil, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'dist')
SKIP_DIRS = ('tools/', 'docs/', '.claude/', 'functions/', 'migrations/')   # functions/ は wrangler がこのフォルダから直接読む
SKIP_EXT = ('.md', '.py')

import sys
# 公開の前に、両サイトのデータのずれを確かめる（DATA_SOURCES.md）。✗ があれば止める。急ぐときだけ --skip-check
if '--skip-check' not in sys.argv:
    for cmd in (['node', 'tools/new_trekker.js', '--all'], ['node', 'tools/export_site_records.js', '--check']):
        if subprocess.run(cmd, cwd=ROOT).returncode != 0:
            sys.exit('公開を止めました: ' + ' '.join(cmd[1:]) + ' で ✗。DATA_SOURCES.md の「元」を直す（急ぐときは --skip-check）')
    # 共通部分（theme.js・sim_preset_code.js）が stellasora-shared の元と同じか（docs/shared-code/README.md）。
    # 公開用の作業ツリー（git worktree）からでも見つかるように、元のリポジトリの隣を探す
    common = subprocess.run(['git', 'rev-parse', '--path-format=absolute', '--git-common-dir'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
    shared = os.environ.get('STELLA_SHARED_DIR') or os.path.join(os.path.dirname(os.path.dirname(common)), 'stellasora-shared')
    if not os.path.isfile(os.path.join(shared, 'tools', 'sync.mjs')):
        sys.exit('公開を止めました: stellasora-shared が見つからない（' + shared + '。STELLA_SHARED_DIR で場所を渡せる）')
    if subprocess.run(['node', os.path.join(shared, 'tools', 'sync.mjs'), '--check', '--only=calc', '--calc=' + ROOT]).returncode != 0:
        sys.exit('公開を止めました: 共通部分が stellasora-shared の元と違う（コピー先は直さず、stellasora-shared で node tools/sync.mjs）')
else:
    print('△ --skip-check: 両サイトのデータのずれを確かめずに作ります')

files = subprocess.run(['git', 'ls-files'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout.split('\n')
ver = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
dirty = subprocess.run(['git', 'status', '--porcelain', '--untracked-files=no'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
verAt = subprocess.run(['git', 'log', '-1', '--format=%cd', '--date=format:%Y-%m-%d %H:%M'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
if dirty:
    ver += 'm'   # コミットしていない変更がある
shutil.rmtree(OUT, ignore_errors=True)
n = 0
for f in files:
    if not f or f.startswith(SKIP_DIRS) or f.endswith(SKIP_EXT) or f in ('.gitignore', 'wrangler.toml'):
        continue
    dst = os.path.join(OUT, f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if f.endswith('.html'):
        s = open(os.path.join(ROOT, f), encoding='utf-8').read()
        s = re.sub(r'((?:src|href)="(?!https?:|#)[^"?]+\.(?:js|css))"', r'\1?v=' + ver + '"', s)
        s = re.sub(r'<!--BUILD_VER-->.*?<!--/BUILD_VER-->', ver + ' (' + verAt + ')', s)   # edit.html の上に出す版
        open(dst, 'w', encoding='utf-8', newline='\n').write(s)
    else:
        shutil.copyfile(os.path.join(ROOT, f), dst)
    n += 1
open(os.path.join(OUT, '_headers'), 'w', encoding='utf-8', newline='\n').write(
    '/edit\n  X-Robots-Tag: noindex, nofollow\n'
    '/edit.html\n  X-Robots-Tag: noindex, nofollow\n'
    '/*.html\n  Cache-Control: no-cache\n'
    '/\n  Cache-Control: no-cache\n'
    '/*.js\n  Cache-Control: public, max-age=31536000, immutable\n'
    '/*.css\n  Cache-Control: public, max-age=31536000, immutable\n')
SITE = 'https://sim.stella-tool.com'


def put(name, text):
    open(os.path.join(OUT, name), 'w', encoding='utf-8', newline='\n').write(text)


# 素質プリセットコードの対応表は、公開のたびにプリセット共有サイトから作り直す（新しい巡遊者が自動で入る）。
#   取れなかったときは、リポジトリの data/preset_map.js のまま。リポジトリの版と違ったら、作り直してコミットするよう知らせる
try:
    import json, sys
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import build_preset_map
    pm = build_preset_map.build()
    new = 'window.PRESET_MAP = ' + json.dumps(pm, ensure_ascii=False, separators=(',', ':')) + ';'
    old = open(os.path.join(ROOT, 'data', 'preset_map.js'), encoding='utf-8').read()
    if new not in old:
        s = re.sub(r'window\.PRESET_MAP = .*;', lambda m: new, old)
        open(os.path.join(OUT, 'data', 'preset_map.js'), 'w', encoding='utf-8', newline='\n').write(s)
        print('素質プリセットの対応表を作り直しました（%d人）。リポジトリにも入れるには: python tools/build_preset_map.py → コミット' % len(pm['trekkers']))
    else:
        print('素質プリセットの対応表: 変更なし（%d人）' % len(pm['trekkers']))
except Exception as e:
    print('素質プリセットの対応表を作り直せませんでした（リポジトリの版のまま）:', e)

put('robots.txt', f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n')   # /edit・/s/ は noindex を読ませるため、クロールは止めない
lastmod = subprocess.run(['git', 'log', '-1', '--format=%cs'], cwd=ROOT, capture_output=True, text=True).stdout.strip()
put('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    f'  <url><loc>{SITE}/sim</loc><lastmod>{lastmod}</lastmod></url>\n</urlset>\n')
put('_redirects', '/ /sim 301\n')
put('404.html', '<!doctype html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n<meta name="robots" content="noindex">\n'
    '<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>ページが見つかりません - 巡遊者の計算ノート</title>\n'
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n</head>\n<body style="font-family:sans-serif;padding:40px;color:#4B5082">\n'
    '<p>ページが見つかりませんでした。</p>\n<p><a href="/sim">巡遊者の計算ノートへ</a></p>\n</body>\n</html>\n')
print(n, 'files ->', OUT, 'v=' + ver)
