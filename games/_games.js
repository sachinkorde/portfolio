// ============================================================
//  GAME LANDING PAGES (GameFusion Studio)
//  Edit here, then run:  node tools/build-blog.js
//  Pages are generated at /games/<slug>.html
//  Short share links (/play/<slug>) are in vercel.json
// ============================================================

const PLAY = (id) => `https://play.google.com/store/apps/details?id=${id}`;

module.exports = [
  {
    slug: "block-puzzle",
    name: "Block Puzzle",
    storeName: "Block Puzzle: Level Adventure",
    packageId: "studio.gamefusion.blockpuzzle",
    play: PLAY("studio.gamefusion.blockpuzzle"),
    studio: "GameFusion Studio",
    genre: "Puzzle",
    tagline: "A relaxing block puzzle brain game",
    seoTitle: "Block Puzzle: Level Adventure – Free Offline Block Game for Android",
    description: "Block Puzzle is a free, relaxing block puzzle game for Android. Drag blocks onto an 8x8 grid, clear rows and columns, and play hundreds of Adventure levels or go for a high score in Infinite mode. Plays offline, no timer.",
    keywords: ["block puzzle game", "block puzzle offline", "free puzzle game android", "brain puzzle game", "8x8 block puzzle", "block puzzle level adventure", "GameFusion Studio"],
    facts: { price: "Free", offline: true, rating: "Rated 3+", extras: "Contains ads · In-app purchases" },
    intro: [
      "**Block Puzzle** is a simple, satisfying puzzle game you can pick up in seconds and play for hours. Drag colorful block shapes onto a **8x8 grid**, complete full rows and columns to clear them, and keep the board open as long as you can.",
      "There's **no timer**, so you can play at your own pace, whether you've got two minutes on a break or a whole evening to relax. And because it **works offline**, it's perfect for travel or anywhere without Wi-Fi.",
    ],
    howTo: [
      "Drag a block shape from the tray onto the 8x8 grid.",
      "Fill a complete row or column to clear it and score points.",
      "Plan ahead: every shape has to fit somewhere, so leave space for big pieces.",
      "Clear multiple lines at once for bigger scores and progress through the levels.",
    ],
    features: [
      "**Hundreds of levels** that get more challenging as you go",
      "**No time limits**: play relaxed, at your own pace",
      "**Offline play**: no internet needed",
      "**Adventure mode**: numbered levels, each with its own goal",
      "**Infinite mode**: no goals, just beat your own high score",
      "**Clean, minimal design** that's easy on the eyes",
      "**One-handed play** for short breaks",
    ],
    tips: [
      "**Keep a 3x3 space free.** The biggest square piece is the one that usually ends a game.",
      "**Build along the edges first** and keep the middle of the board open for awkward shapes.",
      "**Look at all the pieces before placing one.** The order you place them matters as much as where.",
      "**Aim for combos.** Clearing a row and a column in one move frees up much more space.",
    ],
    whyPlay: "Puzzle games like this are a fun way to practise **focus, spatial thinking and planning**. If you enjoy classic falling-block games, Sudoku or jigsaw puzzles, Block Puzzle gives you that same \"one more round\" feeling, with no stress.",
    faq: [
      ["Is Block Puzzle free?", "Yes, Block Puzzle is free to download and play on Android. It contains ads and optional in-app purchases."],
      ["Can I play Block Puzzle offline?", "Yes. You can play without an internet connection, so it's great for travel or short breaks anywhere."],
      ["Is there a time limit?", "No. There's no timer, so you can think through every move and play at your own pace."],
      ["Is it suitable for kids?", "Block Puzzle is rated 3+ on Google Play. It is made for a general audience and contains ads and in-app purchases, so parents may want to check it first."],
      ["Where can I download Block Puzzle?", "Block Puzzle is available on the Google Play Store for Android phones and tablets."],
    ],
  },

  {
    slug: "sweet-swirl-saga",
    name: "Sweet Swirl Saga",
    storeName: "Sweet Swirl: Candy Match 3",
    altName: "Sweet Swirl: Candy Match 3",
    packageId: "studio.gamefusionstudio.sweetswirlsaga",
    play: PLAY("studio.gamefusionstudio.sweetswirlsaga"),
    studio: "GameFusion Studio",
    genre: "Match 3 Puzzle",
    tagline: "A colorful match 3 candy puzzle adventure",
    seoTitle: "Sweet Swirl: Candy Match 3 – Free Candy Puzzle Game for Android",
    description: "Sweet Swirl Saga is a free match 3 candy puzzle game for Android. Swap and match colorful candies, unlock boosters and special combos, and play hundreds of levels, even offline.",
    keywords: ["match 3 game", "candy match game", "match 3 puzzle offline", "free candy puzzle game", "Sweet Swirl Saga", "Sweet Swirl candy match 3", "casual puzzle game android", "GameFusion Studio"],
    facts: { price: "Free", offline: true, rating: "Rated 3+", extras: "Contains ads · In-app purchases" },
    intro: [
      "**Sweet Swirl Saga** is a bright, cheerful **match 3 puzzle game** full of colorful candies, satisfying combos and hundreds of levels to beat. Swap candies, line up three or more of the same color and watch the board burst with sweet chain reactions.",
      "It's easy to learn but keeps getting more interesting, with **special candies, boosters and star ratings** along the way. And yes, it **plays offline**, so your candy adventure goes wherever you go.",
    ],
    howTo: [
      "Swap two neighbouring candies to line up 3 or more of the same color.",
      "Complete each level's objective to move on to the next one.",
      "Match 4 or 5 candies at once to create powerful special candies.",
      "Combine special candies to trigger huge chain reactions and big scores.",
    ],
    features: [
      "**Hundreds of match 3 levels** with growing challenges",
      "**Special candies and powerful boosters** for massive combos",
      "**Three-star ratings** you can come back and improve",
      "**Offline play**: no Wi-Fi needed",
      "**Easy controls** and smooth gameplay",
      "**Colorful graphics** and fun visual effects",
      "**Free to download and play**",
      "**Short levels** that fit a quick break",
    ],
    tips: [
      "**Make matches near the bottom of the board.** New candies fall in and can create free chain reactions.",
      "**Save your special candies** for when you can combine two of them. Combos are far stronger than single blasts.",
      "**Always check the level objective first**, so every move works toward the goal, not just points.",
      "**Look for 4- and 5-candy matches** before taking an easy 3-match.",
    ],
    whyPlay: "Match 3 games are a classic for a reason: **quick to start, relaxing to play and rewarding to master**. Sweet Swirl Saga adds bright candy visuals, satisfying combos and short levels, perfect for short breaks or a cosy evening.",
    faq: [
      ["Is Sweet Swirl Saga free?", "Yes, it's free to download and play on Android. It contains ads and optional in-app purchases."],
      ["Can I play Sweet Swirl Saga offline?", "Yes. You can play without an internet connection."],
      ["What kind of game is Sweet Swirl Saga?", "It's a match 3 puzzle game: you swap candies to make lines of three or more matching colors and complete level goals."],
      ["Is it suitable for kids?", "Sweet Swirl Saga is rated 3+ on Google Play. It is made for a general audience and contains ads and in-app purchases, so parents may want to check it first."],
      ["Where can I download it?", "Sweet Swirl Saga is available on the Google Play Store for Android."],
    ],
  },

  {
    slug: "screw-puzzle",
    name: "Screw Puzzle",
    storeName: "Screw Puzzle: Nut & Bolt Sort",
    altName: "Screw Puzzle: Nut & Bolt Sort",
    packageId: "studio.gamefusion.screwpuzzle",
    play: PLAY("studio.gamefusion.screwpuzzle"),
    studio: "GameFusion Studio",
    genre: "Logic Puzzle",
    tagline: "A satisfying screw and bolt brain teaser",
    seoTitle: "Screw Puzzle: Nut & Bolt Sort – Free Unscrew Puzzle Game for Android",
    description: "Screw Puzzle: Nut & Bolt Sort is a free unscrew puzzle game for Android. Remove screws in the right order, free every wooden bar and clear the board before time runs out, across hundreds of levels.",
    keywords: ["screw puzzle", "screw puzzle game", "unscrew puzzle", "nuts and bolts puzzle", "nut and bolt sort", "wood screw puzzle", "brain teaser game android", "logic puzzle game free"],
    facts: { price: "Free", offline: false, rating: "Rated 3+", extras: "Contains ads · In-app purchases" },
    intro: [
      "**Screw Puzzle: Nut & Bolt Sort** is a satisfying logic game where you **unscrew bolts in the right order** to free wooden pieces from the board. It looks simple, but one wrong move can lock a piece in place, so every level is a real brain teaser.",
      "With a **wooden puzzle theme**, a countdown on every level, easy tap controls and **hundreds of levels** that get trickier as you go, it's perfect for quick breaks or longer puzzle sessions.",
    ],
    howTo: [
      "Look carefully at how the wooden pieces, screws and bolts overlap.",
      "Tap a screw to remove it and move it to a free hole.",
      "Remove screws in the correct order so pieces can fall away.",
      "Avoid moves that block other pieces, and clear the whole board before the timer runs out.",
    ],
    features: [
      "**Unique screw and bolt removal** puzzle mechanics",
      "**Hundreds of brain-teasing levels**",
      "**Easy, satisfying tap controls**",
      "**Wooden puzzle theme**",
      "**Difficulty that grows** as you improve",
      "**A countdown on every level** to keep you focused",
      "**Great for logic and critical thinking**",
      "**One-handed play** for short breaks",
    ],
    tips: [
      "**Start with the top layer.** Pieces on top often hold everything below them in place.",
      "**Don't fill your free holes too fast.** Keeping empty spots gives you room to fix mistakes.",
      "**Trace each piece before tapping**: which screws actually hold it, and which are decoys?",
      "**Stuck? Restart and change your first few moves.** The opening order usually decides the level.",
    ],
    whyPlay: "Screw puzzles combine the **satisfaction of a mechanical puzzle** with real strategy. They're quick to understand and give you a genuine \"aha!\" moment when a tricky board finally clears.",
    faq: [
      ["Is Screw Puzzle free?", "Yes, Screw Puzzle is free to download and play on Android. It contains ads and optional in-app purchases."],
      ["How do you play a screw puzzle game?", "Tap screws to remove them in the right order so the wooden pieces they hold can fall off the board. Clear every piece before the timer runs out to finish the level."],
      ["Is Screw Puzzle hard?", "Early levels are easy to learn, and the puzzles get more complex as you progress, so it suits both beginners and puzzle fans."],
      ["Is it suitable for kids?", "Screw Puzzle is rated 3+ on Google Play. It is made for a general audience and contains ads and in-app purchases, so parents may want to check it first."],
      ["Where can I download Screw Puzzle?", "Screw Puzzle is available on the Google Play Store for Android."],
    ],
  },
];
