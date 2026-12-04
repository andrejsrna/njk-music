#!/usr/bin/env python3
"""Set youtube_embed on release pages once their scheduled video is public.

Run daily (cron) until all entries are set; it builds, commits and pushes only when something changed.
"""
import json, os, re, subprocess, sys, urllib.request

REPO = '/root/njk-music'
EMBEDS = {
    'meditation-journey-calm-ambient-music': 'N9xkQoMUXkk',
    'late-night-lofi-study-sessions': 'A6zUVCxzgZY',
    'calm-kettle-micro-downtempo': '8nVSil8E-lI',
    'caramel-lofi-hip-hop-and-drum-bass-fusion': 'yBgK3ILDDe4',
    'polar-chill-uk-temperatures': 'jb28O8q5iOQ',
    'move-your-head': 'Wv_mv96q1mE',
    '528hz-the-miracle': '8o5PuaiMzRI',
    'deep-focus-ep': 'ETb8XiwTOmM',
}
key = next(l.split('=', 1)[1].strip() for l in open('/root/.config/youtube/.env') if l.startswith('YOUTUBE_API_KEY'))
ids = ','.join(EMBEDS.values())
items = json.load(urllib.request.urlopen(f'https://www.googleapis.com/youtube/v3/videos?part=status&id={ids}&key={key}'))['items']
public = {x['id'] for x in items if x['status']['privacyStatus'] == 'public'}

changed, pending = [], []
for slug, vid in EMBEDS.items():
    p = f'{REPO}/content/music/{slug}.md'
    s = open(p).read()
    want = f'"youtube_embed": "https://www.youtube.com/watch?v={vid}"'
    if want in s:
        continue
    if vid not in public:
        pending.append(slug); continue
    s2 = re.sub(r'"youtube_embed": (null|"[^"]*")', want, s, count=1)
    if s2 != s:
        open(p, 'w').write(s2); changed.append(slug)

print('changed', changed, 'pending', pending)
if changed:
    run = lambda c: subprocess.run(c, cwd=REPO, shell=True, check=True)
    run('git pull -q --ff-only')
    run('npm run build > /tmp/set-release-embeds-build.log 2>&1')
    run('git add content/music && git commit -qm "Embed premiered YouTube videos: ' + ', '.join(changed) + '" && git push -q origin main')
if not pending:
    print('ALL DONE')
