// Browser language decides the Tank Pop card art and copy (see the tankpop entry).
const IS_KOREAN_VISITOR = (navigator.language || "").toLowerCase().startsWith("ko");

window.NOLLGAMES_GAMES = [
  {
    id: "nollpang",
    title: "NOLLPANG",
    genre: "Casual Puzzle Game",
    platforms: ["Android", "iOS"],
    image: "./templates/instagram/nollpang_post-1080x1350.png",
    description: "모으고, 터뜨리고, 도전하라!\n매일 즐거움이 팡팡 터지는 퍼즐, 놀팡!",
    links: {
      // Real Play package of the shipped app (ProjectSettings applicationIdentifier).
      googlePlay: "https://play.google.com/store/apps/details?id=com.ewenter.EggWingCrushX",
      appStore: "#",
      detail: "#latest",
      // The game app opens pages under nollpang/ directly (AppConst.LegalPagesBaseUrl); keep those file names stable.
      legal: "./nollpang/legal.html"
    }
  },
  {
    id: "metarace2",
    title: "MetaRace v2",
    genre: "Casual Racing Game",
    // iOS service is paused; add "iOS" and links.appStore again when it resumes.
    platforms: ["Android"],
    image: "./images/games/metarace2-keyart-1200x675.jpg",
    description: "달리고, 쏘고, 점프하라!\n아이템으로 역전하는 캐주얼 레이싱, 메타레이스 v2!",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.ewenter.MetaRace2",
      // The game app opens pages under metarace2/ directly; keep those file names stable.
      legal: "./metarace2/legal.html"
    }
  },
  {
    id: "tankpop",
    title: "TANK POP",
    genre: "Casual Shooting Game",
    platforms: ["Android"],
    // Korean visitors get the Korean-logo art and copy, everyone else the English ones.
    // The static card in index.html (no-JS visitors, crawlers) stays Korean; keep its text in sync with the ko branch.
    // Art is built from the game's title art (TankShooter Assets/Game/Title/); only the centre 900 px shows in the 4:3 card.
    image: IS_KOREAN_VISITOR
      ? "./images/games/tankpop-keyart-1200x675.jpg"
      : "./images/games/tankpop-keyart-en-1200x675.jpg",
    description: IS_KOREAN_VISITOR
      ? "쏘고, 부수고, 강해져라!\n떨어지는 돌을 시원하게 부수는 탱크 슈팅, 탱크팝!"
      : "Shoot, smash, power up!\nSmash falling rocks in this tank shooter, Tank Pop!",
    // Before launch the store page does not open: no Play link, a "coming soon" tag instead (main.js renders comingSoon).
    // Launch day: set googlePlay to https://play.google.com/store/apps/details?id=com.ewenter.TankShooter, drop comingSoon,
    // move this card to the top, and do the same in index.html's static card.
    comingSoon: IS_KOREAN_VISITOR ? "출시 예정" : "Coming soon",
    links: {
      googlePlay: "#",
      // The game app opens pages under tankshooter/ directly; keep those file names stable.
      legal: "./tankshooter/legal.html"
    }
  }
];