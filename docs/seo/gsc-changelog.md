# GSC changelog

## 2026-11-13: P0 titles/meta (plán `2026-11-action-plan.md`)
- `/`: nový title + description + canonical + og/twitter.
- `/music`, `/help/content-id`: nový title (music aj description).
- Labely (lib/site.ts): koldman, jazz-and-bass, no-copyright-gaming-music, calm-spirit-music, chill-music-motif.
- Články: liquid-drum-and-bass, best-background-music-for-gaming-videos, gaming-genres-music (title).
- Nenasadené: `/ai-usage` (čaká na súhlas), 301 redirecty (infra), P1/P2.

## 2026-11-13: P1 obsah + tracklisty labelov
- 12 releasov bez labelu priradených k No Copyright Gaming Music (popisy ich uvádzajú ako NCGM; Emo Drill Tape overený cez Apple lookup: artist NCGM). Label stránka NCGM: 10 → 22 releasov.
- Label stránky: nová sekcia `#tracklist` (server-rendered, všetky releasy s linkom, žánrom, formátom, rokom a prvou vetou popisu) + úvodný odsek na label s kľúčovými frázami (gaming music, liquid drum and bass / drum and bass songs, calm music, focus/study music, rozprávky na dobrú noc).
- `/news/liquid-drum-and-bass`: sekcia 7 rozšírená na zoznam 8 liquid DnB songov z Jazz & Bass (popisy z reálnych release popisov), link na `/labels/jazz-and-bass#tracklist`, 2 nové FAQ (liquid vs. drum and bass, jazzy liquid DnB).

## 2026-11-13: P1 pokračovanie
- Prepísané šablónovité Description 7 releasov (frostbolt, greatest-feeling, unleash…, staring-at-the-sky, tequila-sunrise, sardegna, scardilli) z faktov v ich obsahu.
- Nové články: `/news/calm-music-for-meditation-sleep-and-focus` (calm music, relaxing ambient; Calm Spirit) a `/news/focus-music-for-studying-and-work` (focus/study/concentration music; Chill Music Motif + lofi tapes + liquid DnB). Bez zdravotných tvrdení o 528Hz.
- Label stránky: „Read the guide“ linky (NCGM, Jazz & Bass, Calm Spirit, Chill Music Motif).
- Gaming články linkujú na `/labels/no-copyright-gaming-music#tracklist`.

## 2026-12-26: 3 nové landing pages

- `/rap-beats`: rap beats (US 1700, KD 7), rap background music (US 300, KD 2), rap instrumentals (US 150, KD 0).
- `/running-music`: workout music (GB 450, KD 6), running music (GB 400, KD 1).
- `/epic-music`: epic music (GB 350, KD 2).
- Obsah v `lib/landings.ts`, šablóna `app/components/landing/LandingPage.tsx`. BPM merané z 30 s ukážok (Deezer).
- Interné odkazy: footer, label No Copyright Gaming Music a Jazz & Bass, články gaming-genres-music, liquid-drum-and-bass, best-background-music-for-gaming-videos. Sitemap doplnená.
- Jazz & Bass releasy sú na `/running-music` označené ako rights-managed (licencia pre videá).
