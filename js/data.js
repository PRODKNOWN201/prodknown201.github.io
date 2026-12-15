/* =====================================================================
   KNOWN® — PORTFOLIO DATA
   UI 코드와 분리된 콘텐츠 파일입니다. 이 파일만 고치면 사이트 전체가 바뀝니다.

   크레딧 추가:  WORKS 배열에 { id, title, artist, ... } 하나를 더 넣으면 됩니다.
     id      : 영문 소문자-하이픈 (상세 페이지 주소 #work-<id> 에 쓰임)
     roles   : "Composition" | "Arrangement" | "Production" | "Lyrics" | "Guitar"
     cover   : "covers/파일명.jpg" (없으면 비워 두세요 → 타이포 커버 자동 생성)
     year    : 발매 연도 (모르면 비워 두기)
     links   : { spotify:"https://…", youtube:"https://…", melon:"https://…" } 정식 링크가 있으면 입력
     selected: true 면 HOME의 Selected Works 에 노출

   ===================================================================== */

window.KNOWN = {
  profile: {
    name: "KNOWN",
    statement: "SOUND IS IDENTITY.",
    role: "Independent Music Producer / Composer",
    location: "Seoul, South Korea",
    email: "leept3003@gmail.com",
    instagram: { label: "@known_201", url: "https://www.instagram.com/known_201/" },
    soundcloud: null, // 예: { label: "known", url: "https://soundcloud.com/..." }
    affiliation: "YG Publishing — in-house songwriter",
    since: "5 years in the K-Pop field",
    education: "Commercial Music · Computer Music",
    fields: ["Track making", "Composition", "Arrangement", "Sound design", "Session guitar"],
    motto: ["Less noise,", "more feel."],
    bio: {
      ko: [
        "실용음악과 컴퓨터음악 전공을 바탕으로 5년간 K-Pop 필드에서 작곡 및 프로듀싱 커리어를 이어오고 있습니다. 현재 YG Publishing 전속 작곡가로 활동 중입니다.",
        "불필요한 화려함과 과도한 레이어는 덜어내고, 곡이 가진 본질적인 텍스처와 깊은 감정선에 집중합니다. 트랙 메이킹과 편곡, 사운드 디자인은 물론 세션 기타 실연 크레딧까지 아우르며, 곡의 스페이스감과 아티스트 고유의 톤을 극대화하는 독창적인 사운드스케이프를 완성합니다."
      ],
      en: [
        "Built on a foundation in Commercial Music and Computer Music, I have spent the past 5 years composing and producing within the K-Pop industry. I am currently an in-house songwriter affiliated with YG Publishing.",
        "Stripping away unnecessary noise and overproduced layers, I focus on raw textures and deep emotional resonance. Operating seamlessly across track making, arrangement, sound design, and live session guitar work, I design atmospheric soundscapes that amplify each artist’s unique identity."
      ]
    },
    /* 소개 문단에서 뽑은 작업 원칙 (새로 지어낸 내용 아님) */
    principles: [
      { k: "Subtract", t: "불필요한 화려함과 과도한 레이어는 덜어낸다.", e: "Strip away unnecessary noise and overproduced layers." },
      { k: "Texture", t: "곡이 가진 본질적인 텍스처와 감정선에 집중한다.", e: "Focus on raw textures and deep emotional resonance." },
      { k: "Space", t: "곡의 스페이스감과 아티스트 고유의 톤을 극대화한다.", e: "Amplify the space of the song and the artist’s own tone." }
    ]
  },

  /* ROLE 표기 — 필터 순서 */
  roles: ["Composition", "Production", "Arrangement", "Lyrics", "Guitar"],

  /* Red-button countdown sounds. Leave empty to use the built-in synth sounds,
     or put your own files in sound/ and write their paths here, e.g. "sound/countdown.mp3".
     hit / crack / shatter: the button bumping a wall, cracking, and breaking apart.
     countdown: exactly 10 s · fail: 1–2 s (time ran out) · success: 1–2 s (button pressed) */
  /* bgm: the music that plays in pixel mode (made by KNOWN). Swap the file to change it, or "" for none. */
  sounds: { bgm: "audio/pixel-bgm.mp3", countdown: "", fail: "", success: "", hit: "", crack: "", shatter: "" },

  WORKS: [
    { id: "bff", yt: "jrVsBjol0BE", featured: 1, title: "BFF (Best Friend Forever)", artist: "TREASURE", album: "THE SECOND STEP : CHAPTER ONE", note: "CD only", year: 2022,
      roles: ["Composition", "Arrangement"], cover: "covers/treasure-bff.jpg", selected: true },
    { id: "polaroid", yt: "SaRWYXkWvZI", featured: 2, title: "POLAROID", artist: "i-dle", album: "I NEVER DIE", year: 2022,
      roles: ["Guitar"], cover: "covers/idle-polaroid.jpg", selected: true },
    { id: "drink-it-up", yt: "EXUPDbFpx8c", featured: 3, title: "Drink It Up (Feat. pH-1)", artist: "YUQI", album: "YUQ1", year: 2024,
      roles: ["Guitar"], cover: "covers/yuqi-drink.jpg", selected: true },
    { id: "rewind", yt: "C31ho5DTV9s", year: 2025, date: "2025-06-22", featured: 4, title: "RE:WIND", artist: "时光代理人 (Link Click)", album: "Bilibili Animation",
      roles: ["Composition", "Arrangement"], cover: "covers/linkclick-rewind.jpg", selected: true },
    { id: "just-say-yes", yt: "GbnAHc2X5Is", year: 2026, date: "2026-07-08", featured: 5, title: "JUST SAY YES", artist: "AHOF (아홉)", album: "RUN TO YOU",
      roles: ["Guitar"], cover: "covers/ahof-jsy.jpg", selected: true },

    /* 아카이브 — 역할 미확인 항목은 roles 를 비워 두었습니다 (확인 후 입력) */
    { id: "aen-idid-mma2026", title: "Intro - X to Z (MMA ver.) - FLY! Bridge", artist: "AEN x IDID", album: "MMA2026", note: "Stage performance", year: 2026, roles: ["Arrangement"], cover: "covers/aen-idid-mma2026.jpg", selected: true, live: true, links: { video: "https://www.youtube.com/watch?v=uos96PNqiZo" } },
    { id: "monstax-nexus-encore", title: "No Air (Bridge)", artist: "MONSTA X", album: "2026 MONSTA X WORLD TOUR [THE X : NEXUS] - ENCORE", note: "Concert", year: 2026, roles: ["Arrangement"], cover: "covers/monstax-nexus-encore.jpg", selected: true, live: true, links: { video: "https://www.youtube.com/watch?v=uMMiNlJ7PeA" } },
    { id: "valentine", year: 2025, date: "2025-10-11", title: "Valentine", artist: "Pagaehun (박태훈)", album: "Single",
      roles: ["Composition"], cover: "covers/pagaehun-valentine.jpg", selected: true },
    { id: "highway-love", year: 2022, date: "2022-04-25", title: "highway love (Feat. NASON)", artist: "polar", roles: ["Drums"], cover: "covers/highway-love.jpg" },
    { id: "zhao-yue", year: 2023, date: "2023-08-19", title: "Zhao Yue's Solo album <万花镜>", artist: "SNH48 team NII", roles: ["Composition", "Arrangement"], cover: "covers/zhao-yue.jpg" },
    { id: "exam", year: 2024, date: "2024-09-22", title: "Slow Dance", artist: "Pagaehun (박태훈)", album: "Exam", roles: ["Composition", "Arrangement"], cover: "covers/exam.jpg", tracks: [{ title: "4. Slow Dance" }] },
    { id: "andwae", year: 2024, date: "2024-10-09", title: "안돼안돼 (부제: 암표근절송) feat. 정동원", artist: "JD1", roles: ["Composition", "Arrangement"], cover: "covers/andwae.jpg" },
    { id: "clockwise", title: "Clockwise <The Performance Zero> Intro Stage", artist: "AEN", roles: ["Arrangement"] },
    { id: "second-youth", year: 2024, date: "2024-03-02", title: "Second Youth", artist: "윤정훈", album: "Second Youth", roles: ["Composition", "Arrangement"], cover: "covers/second-youth.jpg",
      tracks: [{ title: "가출 (Miss My Youth)" }, { title: "꿈구경 (Dreamscape)" }, { title: "두 번째 꿈 (Second Youth)", isTitle: true },
               { title: "몽유 (Nightwalking)" }, { title: "생 (The Life Cost)", isTitle: true }, { title: "너에게 주는 꽃 (If I Give You Flowers)" }, { title: "귀향 (Homecoming)" }] },
    { id: "wait-for-me", year: 2025, date: "2025-07-18", title: "Wait For Me", artist: "BLUEJAE", roles: ["Composition", "Arrangement"], cover: "covers/wait-for-me.jpg" },
    { id: "clock-it", year: 2024, date: "2024-11-29", title: "CLOCK IT", artist: "RoA", roles: ["Composition", "Arrangement"], cover: "covers/clock-it.jpg" },
    { id: "trolley-dilemma", year: 2022, date: "2022-07-26", title: "Trolley dilemma", artist: "BLUEJAE", album: "Trolley dilemma", roles: ["Composition", "Arrangement"], cover: "covers/trolley-dilemma.jpg",
      tracks: [{ title: "내가 할수있는건", isTitle: true }, { title: "Am i cool yet?" }, { title: "#1101" }, { title: "DreamworK" }] },
    { id: "in-the-dream", year: 2024, date: "2024-01-24", title: "우리를 에워싼 꿈속에서", artist: "윤정훈", roles: ["Arrangement"], cover: "covers/in-the-dream.jpg" },
    { id: "greendland", year: 2022, date: "2022-11-18", title: "Greendland", artist: "iylo", roles: ["Guitar"], cover: "covers/greendland.jpg" },
    { id: "summer-sonic", title: "Summer Sonic", artist: "윤정훈", album: "Summer Sonic", year: 2024, roles: ["Arrangement"], cover: "covers/summer-sonic.jpg" } // 2024.09.05 발매
  ],

  /* 이미지 — 모두 코드로 직접 렌더링한 오리지널 이미지. 같은 파일명으로 덮어쓰면 교체됩니다 */
  images: {
    hero: "img/hero.jpg",          // 메인 히어로 (콘크리트 포털 복도 렌더)
    heroMobile: "img/hero-m.jpg",  // 모바일 히어로 (같은 사진 세로 크롭)
    band: "img/band.jpg",          // HOME 하단 풀블리드 (유리 커튼월 반사)
    about: "img/about.jpg",        // ABOUT 곡면 콘크리트
    wave: "img/wave.jpg"           // SOUND 파형 그래픽
  }
};
