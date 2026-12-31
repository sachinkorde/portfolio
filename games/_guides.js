// ============================================================
//  GAME GUIDES (search-friendly how-to pages for players)
//  Edit here, then run:  node tools/build-blog.js
//  Pages are generated at /games/<slug>.html
//  `game` must match a slug in _games.js
// ============================================================

module.exports = [
  {
    slug: "how-to-solve-screw-puzzle-levels",
    game: "screw-puzzle",
    title: "How to Solve Screw Puzzle Levels: 9 Tips That Work",
    seoTitle: "How to Solve Screw Puzzle Levels: 9 Tips for Nut & Bolt Games",
    description: "Stuck on a screw puzzle level? Learn how to read the board, save your free holes, beat the timer and find the right first move in nut and bolt puzzle games.",
    keywords: ["how to solve screw puzzle", "screw puzzle tips", "screw puzzle stuck level", "nut and bolt puzzle tricks", "unscrew puzzle guide"],
    body: [
      ["p", "Almost every screw puzzle level you fail is lost in the first few moves. You use up the free holes on easy screws, and when the piece that matters comes loose there is nowhere left to put its last screw. Here is how to avoid that."],
      ["h2", "Read the board before you tap"],
      ["ul", [
        "**Find the piece on top.** Bars overlap, and the one lying over the others usually has to go first.",
        "**Count the screws on each piece.** A bar held by one screw is almost free. A bar held by three will cost you three holes.",
        "**Look for shared screws.** One screw can pass through two pieces, so removing it helps twice.",
      ]],
      ["h2", "Treat free holes like money"],
      ["ul", [
        "**Keep at least one hole empty.** With no empty hole you cannot move at all.",
        "**Put screws back.** When a piece falls away, its old holes open up. Move a parked screw there and you get your spare hole back.",
        "**Don't pull a screw just because you can.** Ask which piece it frees. If the answer is none, leave it.",
      ]],
      ["h2", "Beat the clock"],
      ["ul", [
        "**Plan first, then move fast.** A few seconds of looking at the start is cheaper than a restart.",
        "**Watch what swings.** A bar left on one screw rotates, and it can cover the hole you were about to use.",
        "**Restart early.** If all your holes are full in the first half of the level, start again and change the first move, not the last one.",
      ]],
      ["h2", "A simple order that works on most levels"],
      ["p", "Free the top piece with the fewest screws, reuse the holes it leaves behind, then repeat with the next piece down. When two pieces look equal, choose the one that opens more holes."],
      ["h2", "Common questions"],
      ["faq", [
        ["Why do I keep running out of holes?", "You are probably removing screws from several pieces at once. Finish one piece completely before you touch the next, so its holes become free for you."],
        ["What should I do if I am stuck on one level?", "Restart and change your opening move. The order of the first few screws usually decides whether the level can still be finished."],
        ["Are screw puzzles about luck?", "No. The same board always reacts the same way to the same moves, so the order you choose is what matters."],
      ]],
    ],
  },
  {
    slug: "block-puzzle-high-score-tips",
    game: "block-puzzle",
    title: "Block Puzzle High Score Tips: How to Last Longer",
    seoTitle: "Block Puzzle Tips: How to Get a High Score on an 8x8 Board",
    description: "Simple block puzzle strategy for a higher score: keep space for big pieces, plan all three blocks, clear rows and columns together and avoid single-cell gaps.",
    keywords: ["block puzzle tips", "block puzzle high score", "how to win block puzzle", "block puzzle strategy", "8x8 block puzzle"],
    body: [
      ["p", "A block puzzle round doesn't end because you ran out of time. It ends because the next piece doesn't fit. So the best way to a high score is to protect your space, not to chase every line."],
      ["h2", "Keep the board open"],
      ["ul", [
        "**Always leave room for a 3x3 square.** Big pieces end more rounds than awkward ones.",
        "**Avoid single-cell gaps.** A lone empty square is hard to fill and blocks both its row and its column.",
        "**Build from the edges and corners.** Pieces packed against a wall leave one large open area instead of many small ones.",
      ]],
      ["h2", "Plan all the pieces in the tray"],
      ["ul", [
        "**Look at the whole tray first.** Find a place for the hardest piece before you drop the easy one.",
        "**Change the order.** Placing one piece can clear a line and make room for the next.",
        "**Keep a long lane free.** Straight bars need a full open row or column to be useful.",
      ]],
      ["h2", "Score more from each move"],
      ["ul", [
        "**Clear a row and a column together.** It scores more than two separate clears and opens more space.",
        "**Don't wait too long for a perfect combo.** If the board is more than half full, take the clear you have.",
      ]],
      ["h2", "Adventure or Infinite?"],
      ["p", "In **Adventure** mode every level has its own goal, such as reaching a score or collecting pieces, so clear the lines that hold the pieces you need. In **Infinite** mode there is no goal except your own best score, so survival comes first."],
      ["h2", "Common questions"],
      ["faq", [
        ["Is there a timer in Block Puzzle?", "No. There is no countdown, so take as long as you want with each move."],
        ["What is the biggest mistake beginners make?", "Placing pieces in the middle of the board. It splits the free space into small areas where big pieces no longer fit."],
        ["Can I play without internet?", "Yes. Block Puzzle by GameFusion Studio plays without a connection."],
      ]],
    ],
  },
  {
    slug: "match-3-tips-special-candies",
    game: "sweet-swirl-saga",
    title: "Match 3 Tips: Win More Levels With Fewer Moves",
    seoTitle: "Match 3 Tips: How to Win Candy Puzzle Levels With Fewer Moves",
    description: "Match 3 tips for candy puzzle games: check the target first, match low on the board, make 4 and 5 candy matches, combine special candies and save boosters.",
    keywords: ["match 3 tips", "candy match game tips", "match 3 strategy", "special candy combos", "how to win match 3 levels"],
    body: [
      ["p", "In a match 3 game your moves are limited, so the question is never \"can I make a match?\" but \"is this the best match I have?\" These habits help you reach the target with moves left over."],
      ["h2", "Before the first move"],
      ["ul", [
        "**Read the target.** Every move should bring you closer to it.",
        "**Scan for 4s and 5s.** Longer matches create special candies, so check for them before you take an easy 3.",
      ]],
      ["h2", "Make each move do more"],
      ["ul", [
        "**Match near the bottom.** More candies fall, so you get more free chain reactions.",
        "**Set up, then match.** One quiet move that prepares a 5-candy match is often better than a small match now.",
        "**Combine two special candies.** Swapping them together clears far more than using them one by one.",
      ]],
      ["h2", "Use boosters at the right time"],
      ["ul", [
        "**Don't use boosters on easy levels.** Save them for a level you have already failed.",
        "**Pick the booster for the target.** For a score target, choose the one that clears the most candies.",
      ]],
      ["h2", "Going for three stars"],
      ["p", "Passing a level and getting three stars are different goals. Pass it first to learn the board. Then come back and spend your early moves on building special candies, because one big combo is worth many small matches."],
      ["h2", "Common questions"],
      ["faq", [
        ["Should I match at the top or the bottom?", "Usually at the bottom, because more candies move and can match by themselves. Match at the top only when the target needs it."],
        ["How do I make a special candy?", "Match four or five candies of the same color instead of three."],
        ["When should I use a booster?", "On a level that you have already failed at least once, when you know what you are missing."],
      ]],
    ],
  },
];
