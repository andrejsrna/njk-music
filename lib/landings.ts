export type LandingPick = { slug: string; why: string; tempo?: string; managed?: boolean };
export type LandingTable = { title: string; intro: string; head: string[]; rows: string[][]; note?: string };
export type Landing = {
  path: string;
  nav: string;
  h1: string[];
  kicker: string;
  accent: [string, string];
  seo: { title: string; description: string };
  intro: string;
  picksTitle: string;
  picksIntro: string;
  picks: LandingPick[];
  video: { src: string; title: string; caption: string };
  table: LandingTable;
  sections: { title: string; body: string[]; links?: [string, string][] }[];
  faqs: { q: string; a: string }[];
};

// Tempos were measured from the 30-second store previews (Dec 2026). Leave a tempo out when the reading is not clear.
const TEMPO_NOTE = "Tempos are our own measurements from the 30-second store previews, rounded to the nearest beat. Use them as a guide, and tap along before you build a mix around them.";

export const LANDINGS: Record<string, Landing> = {
  "rap-beats": {
    path: "/rap-beats",
    nav: "Rap beats",
    h1: ["Rap", "beats"],
    kicker: "Instrumentals for freestyles and videos",
    accent: ["#C62828", "#FF6B5E"],
    seo: {
      title: "Rap Beats: West Coast, Boom Bap & Drill Instrumentals",
      description: "Rap beats and instrumentals from No Copyright Gaming Music: West Coast, East Coast boom bap, drill and phonk. Preview online, check the BPM, buy the WAV.",
    },
    intro: "Four tapes and one single of rap beats, from sunny G-funk to dark drill. Press play on a preview, check the BPM of each beat and take the WAV if it fits your verse or your edit.",
    picksTitle: "Start with these",
    picksIntro: "Every release here is on our No Copyright Gaming Music label, which is made for streams, videos and other creator content.",
    picks: [
      { slug: "no-copyright-west-coast-hip-hop-beats-instrumentals-free-use", tempo: "89 to 101 BPM", why: "Ten West Coast beats with funk basslines, piano and talkbox synths. The easiest tape to freestyle on, because half of the beats sit close to 100 BPM." },
      { slug: "no-copyright-music-east-coast-hip-hop", tempo: "88 to 95 BPM", why: "Ten short boom bap beats with jazz samples and gritty drums. Good for tight 16s, podcast beds and commentary." },
      { slug: "emo-drill-tape", tempo: "83 to 87 BPM, half time", why: "Five sad, guitar and piano led drill beats with heavy 808s. Pick this one for slower, more personal lyrics." },
      { slug: "phonk-songs-ultimate", why: "Seventeen phonk tracks with distorted 808s and Memphis flavour. Better for car edits and gym clips than for long verses, since some tracks already carry vocals." },
      { slug: "greatest-feeling", tempo: "92 BPM", why: "One laid-back 4:19 hip hop track. Long enough for a full song structure or a stream intro." },
    ],
    video: { src: "https://www.youtube.com/embed/ARWmENTxjtA", title: "Greatest Feeling by No Copyright Gaming Music", caption: "Greatest Feeling, 92 BPM, 4:19" },
    table: {
      title: "Beat list with BPM",
      intro: "Find the beat that matches the speed you write at. Slower rappers usually feel at home around 88 to 92, faster flows around 95 to 101.",
      head: ["Beat", "Style", "BPM", "Length"],
      rows: [
        ["Sax", "East Coast", "88", "1:52"],
        ["Last Train", "East Coast", "89", "2:14"],
        ["Block Legends", "West Coast", "89", "1:52"],
        ["Time Flies", "East Coast", "91", "1:24"],
        ["Flute", "East Coast", "92", "1:25"],
        ["Ruthless Rhythms", "West Coast", "93", "4:09"],
        ["Brick By Brick", "East Coast", "93", "2:44"],
        ["Cali Dreamin’", "West Coast", "94", "2:34"],
        ["Lowrider Bounce", "West Coast", "95", "3:50"],
        ["Concrete Jungle", "East Coast", "95", "1:48"],
        ["OG Funk Flow", "West Coast", "98", "3:58"],
        ["California Streets", "West Coast", "100", "2:55"],
        ["Sunset Blvd Ride", "West Coast", "100", "2:42"],
        ["Golden Era G-Funk", "West Coast", "101", "4:13"],
      ],
      note: TEMPO_NOTE,
    },
    sections: [
      { title: "How to pick a beat for your verse", body: [
        "Rap your lyrics without music first and tap the beat with your foot. Count the taps for 15 seconds and multiply by four. That is your natural BPM, and the list above shows which beats are close to it.",
        "Then check the length. A 16-bar verse at 92 BPM takes about 42 seconds. A 1:24 beat such as Time Flies fits one verse and a short hook. For two or three verses go for something longer, like Golden Era G-Funk or Ruthless Rhythms.",
      ] },
      { title: "Rap background music for videos", body: [
        "For talking videos, the East Coast tape is the safer choice: the beats are short, steady and leave room for a voice. For travel, car and skate clips, the West Coast tape brings more melody.",
        "Turn the beat down until you can follow every spoken word without effort. If you cut to the music, put your cuts on the snare.",
      ], links: [["How to choose background music for gaming videos", "/news/best-background-music-for-gaming-videos"]] },
      { title: "What you can do with these beats", body: [
        "You can practise, freestyle and use the beats under streams, videos and podcasts, including monetized ones. Credit the release where the platform gives you space for it.",
        "You cannot upload our tracks to streaming services as your own music or resell the files. If you want to release a finished song with your vocals on Spotify or another store, write to us first and we will agree on the terms.",
      ], links: [["Read the licence", "/license"], ["Ask about releasing a song", "/contact"]] },
    ],
    faqs: [
      { q: "Are these rap beats free?", a: "You can preview them here and stream the full versions on the usual platforms without buying anything. The lossless WAV download is paid: full tapes cost €5 and the single costs €1.50." },
      { q: "Can I rap over them and post it on YouTube or TikTok?", a: "Yes. The No Copyright Gaming Music label is made for creator content, including monetized videos. Credit the release in the description when you can." },
      { q: "Can I put my song on Spotify?", a: "Not without asking. The standard licence does not allow releasing our tracks on streaming services. Contact us with the beat name and your plan before you release anything." },
      { q: "What BPM is a typical rap beat here?", a: "The West Coast and East Coast beats we could measure run from 88 to 101 BPM. The drill tape feels like 83 to 87 BPM in half time, which a DAW may show as 165 to 173." },
      { q: "Do the beats have vocals?", a: "The West Coast, East Coast and drill tapes are made as beats to rap or talk over. Phonk Songs Ultimate uses Memphis-style vocals in places, so preview it first." },
    ],
  },
  "running-music": {
    path: "/running-music",
    nav: "Running music",
    h1: ["Running", "music"],
    kicker: "Drum and bass at 174 to 177 BPM",
    accent: ["#C2410C", "#FF9A62"],
    seo: {
      title: "Running Music: 174 BPM Drum and Bass for Runs & Workouts",
      description: "Running music with a steady 174 to 177 BPM beat. Drum and bass albums picked by run length, with measured tempos, previews and harder tracks for the gym.",
    },
    intro: "Drum and bass keeps one fast, even tempo from start to finish, so it is easy to run to. We measured our catalog and picked the releases that hold between 174 and 177 BPM.",
    picksTitle: "Albums and tracks to run to",
    picksIntro: "Sorted from full albums for longer runs to single tracks for a final push.",
    picks: [
      { slug: "liquid-flow", tempo: "174 to 176 BPM", managed: true, why: "Thirteen smooth tracks, about 49 minutes. The tempo hardly moves between songs, so you can start it and forget about your phone." },
      { slug: "no-copyright-liquid-dnb", tempo: "174 to 177 BPM", why: "Thirteen melodic tracks, about 38 minutes. Skip Progressive Muscle Relaxation on a run: it has no clear beat to follow." },
      { slug: "united-kingdom", tempo: "174 to 176 BPM", managed: true, why: "Five tracks, about 18 minutes. A good length for a short run or for the second half of a longer one." },
      { slug: "betrayed-ep", tempo: "176 BPM", managed: true, why: "Two darker tracks, 8:38 together. Save them for the part where you want to speed up." },
      { slug: "frostbolt", tempo: "177 BPM", why: "The hardest drum and bass track on this list. Use its 4:18 as one long interval." },
    ],
    video: { src: "https://www.youtube.com/playlist?list=PL7GJ82VTa15kGL7O-2FnGqs9iAvD7ebjx", title: "Liquid Flow playlist by Jazz & Bass", caption: "Liquid Flow, 174 to 176 BPM" },
    table: {
      title: "What to play for your run",
      intro: "Match the music to the time you plan to be out, so you do not have to touch your phone.",
      head: ["Run", "Play this", "Tempo", "Length"],
      rows: [
        ["Short run", "United Kingdom", "174 to 176", "18 min"],
        ["Half an hour", "No Copyright Liquid DnB", "174 to 177", "38 min"],
        ["45 minutes", "Liquid Flow", "174 to 176", "49 min"],
        ["About an hour", "Liquid Flow, then Betrayed EP", "174 to 176", "57 min"],
        ["One hard interval", "Frostbolt", "177", "4:18"],
        ["Gym, steady sets", "Overdrive", "133", "2:44"],
        ["Gym, heavy sets", "Critical Hit", "141", "3:16"],
      ],
      note: TEMPO_NOTE,
    },
    sections: [
      { title: "How to run to the beat", body: [
        "Count how many times your feet land in 30 seconds and double it. If you get something near 174 steps per minute, you can land one foot on every beat of these tracks.",
        "If your number is clearly lower, do not force it. Let the music play in the background and run at your own pace, or count only every second beat, which is about 87 per minute.",
      ] },
      { title: "Why drum and bass works for running", body: [
        "Most playlists jump from 100 to 130 to 90 BPM, and your steps no longer line up with the song. Drum and bass is written in a narrow range around 174 BPM, so one track leads into the next without that break.",
        "Liquid drum and bass is the softer side of the style. The drums are quick, but the chords and basslines stay warm, which makes it easier to listen to for a whole run.",
      ], links: [["What is liquid drum and bass?", "/news/liquid-drum-and-bass"], ["All Jazz & Bass releases", "/labels/jazz-and-bass"]] },
      { title: "Workout music for the gym", body: [
        "Lifting does not need a running tempo. Overdrive (133 BPM) works for steady sets, and Critical Hit (141 BPM) mixes rock guitars with dubstep drops for the heavy ones. Phonk Songs Ultimate adds seventeen gritty tracks for the rest of the session.",
      ], links: [["Overdrive", "/music/overdrive"], ["Critical Hit", "/music/critical-hit"], ["Phonk Songs Ultimate", "/music/phonk-songs-ultimate"]] },
      { title: "Using this music in running videos", body: [
        "Listening is simple: stream it, or buy the WAV where we sell one. Publishing is different. Frostbolt, Overdrive, Critical Hit and No Copyright Liquid DnB are on our creator label and fit running vlogs and workout clips.",
        "Liquid Flow, United Kingdom and Betrayed EP belong to Jazz & Bass, which is rights-managed. You need a licence from us before you use them in a video.",
      ], links: [["How licensing works", "/license"]] },
    ],
    faqs: [
      { q: "What BPM is good for running?", a: "It depends on your own step rate. The drum and bass releases on this page measure between 174 and 177 BPM, which suits runners who take roughly that many steps per minute. If you take fewer steps, treat the music as background." },
      { q: "Can I download the music for runs without signal?", a: "Yes. Where a release shows a WAV price, you can buy the file and copy it to your phone. For the others, save the album offline in your streaming app." },
      { q: "Is there running music here without vocals?", a: "Overdrive and Critical Hit are fully instrumental. For the liquid drum and bass albums, use the previews to check the mood before you head out." },
      { q: "Can I use these tracks in my running vlog?", a: "Use the No Copyright Gaming Music releases, for example Frostbolt or No Copyright Liquid DnB. Jazz & Bass releases need a licence first." },
    ],
  },
  "epic-music": {
    path: "/epic-music",
    nav: "Epic music",
    h1: ["Epic", "music"],
    kicker: "Orchestral and heavy tracks for games and trailers",
    accent: ["#7C3AED", "#B794F6"],
    seo: {
      title: "Epic Music for Games, Trailers & Boss Fights | NJK Music",
      description: "Epic music for RPG videos, trailers and boss fights: orchestral tracks plus heavy rock and dubstep. Preview each one and buy the WAV from €1.50.",
    },
    intro: "Two orchestral pieces for big stories and four heavier releases for fights. All of them come from No Copyright Gaming Music, so they are made to sit under gameplay, trailers and streams.",
    picksTitle: "Pick by scene",
    picksIntro: "Start with the scene you are cutting. The orchestral tracks build slowly, the electronic ones hit early.",
    picks: [
      { slug: "the-long-march", why: "Orchestral, 4:19. It grows slowly, which suits campaign maps, armies on the move and trailers that save the reveal for the end." },
      { slug: "unleash-your-inner-hero-fantasy-rpg-soundtrack", why: "Orchestral fantasy, 3:07. Made for quests, hero intros and the moment a new land opens up." },
      { slug: "intense-gaming-music-vol-1", why: "Five tracks that mix orchestral hits with synths and hard bass. Final Boss Uprising (4:13) is the one for the last fight." },
      { slug: "critical-hit", tempo: "141 BPM", why: "Rock guitars and dubstep drops, 3:16. Use it when the boss changes phase and the talking stops." },
      { slug: "combo-breaker", tempo: "150 BPM", why: "Heavy instrumental dubstep, 4:18. Good for arcade fights and quick cuts." },
      { slug: "frostbolt", tempo: "177 BPM", why: "Fast drum and bass, 4:18. For chases, speedruns and fights that never slow down." },
    ],
    video: { src: "https://www.youtube.com/embed/Qx7xI5vOwH4", title: "The Long March by No Copyright Gaming Music", caption: "The Long March, orchestral, 4:19" },
    table: {
      title: "Which track for which scene",
      intro: "A quick map for editors. Each row is a scene, the track we would try first and the reason.",
      head: ["Scene", "Track", "Style", "Length"],
      rows: [
        ["Trailer with a slow build", "The Long March", "Orchestral", "4:19"],
        ["Strategy or war game", "The Long March", "Orchestral", "4:19"],
        ["Fantasy quest, open world", "Unleash Your Inner Hero", "Orchestral fantasy", "3:07"],
        ["Final boss", "Final Boss Uprising", "Hybrid electronic", "4:13"],
        ["Second boss phase", "Critical Hit", "Rock and dubstep", "3:16"],
        ["Arcade or fighting game", "Combo Breaker", "Dubstep", "4:18"],
        ["Chase or speedrun", "Frostbolt", "Drum and bass", "4:18"],
      ],
    },
    sections: [
      { title: "What makes music sound epic", body: [
        "It is mostly contrast. A track feels big because it was small a minute ago: a quiet start, more instruments with every section, then the full orchestra or the drop.",
        "That means you should not start at the loudest part. Let the quiet opening play under your first shots, and line up the peak with your strongest picture.",
      ] },
      { title: "How to cut a trailer to epic music", body: [
        "Place the peak of the music first, right where the title or the biggest moment appears. Then work backwards and fill the time before it. This is quicker than starting at zero and hoping the peak lands well.",
        "Leave half a second of silence before the peak. It costs nothing and makes the hit feel heavier.",
      ], links: [["Music that fits each game genre", "/news/gaming-genres-music"]] },
      { title: "Epic music for tabletop and RPG nights", body: [
        "Running a tabletop session? Loop The Long March for travel and planning, switch to Unleash Your Inner Hero for discoveries, and keep Final Boss Uprising for the fight your players have been waiting for.",
      ] },
      { title: "Licence in short", body: [
        "You can use these releases in videos, streams, VODs and client edits, monetized or not. National or broadcast advertising needs written approval, and so do apps and games that ship with the music inside.",
      ], links: [["Read the licence", "/license"], ["Ask for a game or ad licence", "/contact"]] },
    ],
    faqs: [
      { q: "Can I use this epic music on YouTube and Twitch?", a: "Yes. All tracks on this page are on the No Copyright Gaming Music label, which covers videos, streams and VODs, including monetized ones. Credit the release where you can." },
      { q: "Can I put a track in my own game?", a: "Ask us first. Apps, games and interactive projects need a separate agreement. Send us the track name and a short description of the game." },
      { q: "Which track is fully orchestral?", a: "The Long March and Unleash Your Inner Hero. The others mix electronic production with rock, dubstep or drum and bass." },
      { q: "How much does the WAV cost?", a: "Singles cost €1.50 and Intense Gaming Music, Vol. 1 costs €5 with all five tracks. You can listen to a preview before you buy." },
    ],
  },
};

export const LANDING_LIST = Object.values(LANDINGS);
