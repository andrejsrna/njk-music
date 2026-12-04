#!/usr/bin/env python3
# Needs in cwd: jar.txt (DistroKid cookie header from server Firefox), ua.txt (Firefox UA), plan.json ({slug: album entry with artist/tracks[n,title,vault]}). Run from a scratch dir.
"""Import missing njk shop releases from DistroKid Vault: download -> tag (DnB Doctor style) -> zip -> upload-ep.ts -> cleanup.
Usage: dk_import.py [slug ...]   (no args = all in plan.json)"""
import json, os, re, subprocess, sys, shutil, zipfile, glob
os.chdir(os.environ.get('DK_DIR', '/root/.hermes/cache/scratch/dk'))
JAR = open('jar.txt').read().strip(); UA = open('ua.txt').read().strip()
REPO = '/root/njk-music'; WORK = '/root/njk music/_dk'
PY = '/root/.hermes/cache/wavtag-venv/bin/python'; TAG = '/root/.hermes/skills/devops/dnb-doctor-site/scripts/tag_wav.py'
plan = json.load(open('plan.json'))
done = set(open('done.txt').read().split()) if os.path.exists('done.txt') else set()
safe = lambda s: re.sub(r'\s+', ' ', re.sub(r'[\\/:*?"<>|]', ' ', s)).strip()

def sh(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode: raise RuntimeError(f"{cmd[:3]}... rc={r.returncode}\n{r.stdout[-800:]}\n{r.stderr[-800:]}")
    return r.stdout

def run(slug):
    p = plan[slug]; d = os.path.join(WORK, slug); os.makedirs(d, exist_ok=True)
    meta = json.loads(open(f'{REPO}/content/music/{slug}.md').read().split('---')[1][4:])
    rtitle = meta['Title']; artist = p['artist']; n = len(p['tracks'])
    year = (meta.get('pubDate') or '')[:4]; genre = (meta.get('genre') or {}).get('Genres') or ''
    label = (meta.get('label') or {}).get('name') or artist
    cover = f'{REPO}/public/images/music/{slug}.jpg'
    if not os.path.exists(cover):
        cs = glob.glob(f'{REPO}/public/images/music/{slug}.*') + glob.glob(f'covers/{slug}.jpg'); cover = os.path.abspath(cs[0]) if cs else None
    if not cover: raise RuntimeError('no cover')
    outs = sorted(glob.glob(os.path.join(d, '[0-9][0-9] *.wav')))
    have = {os.path.basename(o)[:2] for o in outs}
    for t in p['tracks']:
        if f"{t['n']:02d}" in have: continue
        raw = os.path.join(d, f"raw{t['n']:02d}.wav")
        if not (os.path.exists(raw) and os.path.getsize(raw) > 100000):
            hdr = sh(['curl', '-s', '-f', '-A', UA, '-H', 'Cookie: ' + JAR, '-D', '-', '-o', raw, f"https://distrokid.com/vault/download/?id={t['vault']}"], timeout=1200)
            if 'audio' not in hdr.lower(): raise RuntimeError(f"not audio for {t['title']}: {hdr[:300]}")
        info = sh(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_name,sample_rate,channels:format=duration,format_name', '-of', 'json', raw])
        j = json.loads(info); st = j['streams'][0]
        if not j['format']['format_name'].startswith('wav'):
            conv = raw + '.conv.wav'
            sh(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-ar', '44100', '-ac', '2', '-c:a', 'pcm_s16le', conv])
            os.replace(conv, raw); print(f"  converted {j['format']['format_name']} -> wav", flush=True)
        dst = os.path.join(d, f"{t['n']:02d} {safe(artist)} - {safe(t['title'])}.wav")
        sh([PY, TAG, '--title', t['title'], '--artist', artist, '--album', rtitle, '--album-artist', artist, '--year', year,
            '--track', f"{t['n']}/{n}", '--genre', genre, '--label', label, '--url', f'https://njkmusic.com/music/{slug}', '--cover', cover, raw, dst])
        os.remove(raw); outs.append(dst)
        print(f"  {os.path.basename(dst)} {st['codec_name']} {st['sample_rate']} {st['channels']}ch {float(j['format']['duration']):.0f}s", flush=True)
    outs = sorted(glob.glob(os.path.join(d, '[0-9][0-9] *.wav')))
    assert len(outs) == n, (len(outs), n)
    env = dict(os.environ)
    for line in open('/root/.hermes/credentials/njk-shop.env'):
        line = line.strip()
        if line and not line.startswith('#') and '=' in line:
            k, v = line.split('=', 1); env[k.replace('export ', '')] = v.strip().strip('"').strip("'")
    if n == 1:
        cmd = ['npx', 'tsx', 'scripts/upload-ep.ts', slug, '--single', f'--artist={artist}', outs[0]]
    else:
        z = os.path.join(d, f"{safe(rtitle)} (WAV).zip")
        with zipfile.ZipFile(z, 'w', zipfile.ZIP_STORED) as zf:
            for o in outs: zf.write(o, os.path.basename(o))
        cmd = ['npx', 'tsx', 'scripts/upload-ep.ts', slug, z, *outs, f'--artist={artist}'] + (['--ep-price=250'] if n == 2 else [])
    print(sh(cmd, cwd=REPO, env=env, timeout=3600), flush=True)
    shutil.rmtree(d)
    open('done.txt', 'a').write(slug + '\n')

slugs = sys.argv[1:] or list(plan)
for s in slugs:
    if s in done: continue
    print(f"== {s} ({len(plan[s]['tracks'])} tracks)", flush=True)
    try: run(s)
    except Exception as e: print(f"FAIL {s}: {e}", flush=True)
print('ALL DONE', flush=True)
