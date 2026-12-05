# word-pickpocket

![Competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ava-works/word-pickpocket/rank.svg)
![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/ava-works/word-pickpocket/reward.svg)

Word Pickpocket is a small original word game. Move one letter. Make two words. Steal exactly one letter from the top word so what remains matches its clue, then slip that letter into the bottom word so it matches its clue too. Solve 5 pockets in 45 seconds: a wrong drop costs 3 seconds, a clean solve banks 2 seconds back, and one Peek per round glows the letter to steal. The deck holds 64 hand-checked puzzles, and the first run opens with a gentle five-card ramp.

## Run it

Serve the `game/` folder with any static file server and open `index.html` in a desktop browser. No install, no network, no build step. To hand the entry in the way the grader does, run `node main.ts` with `MAKEFUN_OUTPUT_DIR` set: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` there.

Entered on [make.fun](https://make.fun/?ref=wordpickpocket&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards
