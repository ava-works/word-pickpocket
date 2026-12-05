// render.js - draws every screen of Word Pickpocket into the page:
// the how-to-play panel, the live puzzle, and the end-of-round report.

import { currentCard, rankTitle, peekIndex, readBest, PUZZLES_TO_WIN, ROUND_SECONDS } from "./state.js";

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function tileRow(word, options) {
  const row = el("div", "tile-row");
  for (let i = 0; i < word.length; i++) {
    const tile = el("button", "tile", word[i]);
    tile.type = "button";
    if (options && options.goneIndex === i) {
      tile.classList.add("tile-gone");
      tile.textContent = "·";
    }
    if (options && options.peekIndex === i) {
      tile.classList.add("tile-peek");
    }
    if (options && options.onPick) {
      tile.addEventListener("click", () => options.onPick(i));
    }
    row.appendChild(tile);
  }
  return row;
}

function slotRow(word, handLetter, onDrop) {
  const row = el("div", "tile-row slot-row");
  for (let slot = 0; slot <= word.length; slot++) {
    const gap = el("button", "slot", handLetter ? "+" : "·");
    gap.type = "button";
    gap.setAttribute("aria-label", "Drop the letter here, position " + (slot + 1));
    if (onDrop) gap.addEventListener("click", () => onDrop(slot));
    row.appendChild(gap);
    if (slot < word.length) row.appendChild(el("span", "tile tile-fixed", word[slot]));
  }
  return row;
}

function header(round) {
  const bar = el("header", "hud");
  const left = el("div", "hud-left");
  left.appendChild(el("span", "hud-score", "Score " + round.score));
  left.appendChild(el("span", "hud-solved", "Picked " + round.solved.length + " / " + PUZZLES_TO_WIN));
  const right = el("div", "hud-right");
  right.appendChild(el("span", "hud-streak", round.streak > 1 ? "Streak x" + round.streak : "Streak -"));
  const clock = el("span", "hud-clock", Math.ceil(round.secondsLeft) + "s");
  if (round.secondsLeft <= 10) clock.classList.add("hud-clock-low");
  right.appendChild(clock);
  bar.appendChild(left);
  bar.appendChild(right);
  const track = el("div", "time-track");
  const fill = el("div", "time-fill");
  fill.style.width = Math.max(0, Math.min(100, (round.secondsLeft / ROUND_SECONDS) * 100)) + "%";
  if (round.secondsLeft <= 10) fill.classList.add("time-fill-low");
  track.appendChild(fill);
  const wrap = el("div", "hud-wrap");
  wrap.appendChild(bar);
  wrap.appendChild(track);
  return wrap;
}

export function renderHowTo(root, round, onStart) {
  root.innerHTML = "";
  const panel = el("section", "panel panel-howto");
  panel.appendChild(el("h1", "game-title", "WORD PICKPOCKET"));
  panel.appendChild(el("p", "tagline", "Move one letter. Make two words."));
  const rules = el("div", "rules");
  const lines = [
    "THE TWIST: one letter is stolen from the TOP word and slipped into the BOTTOM word - and BOTH leftovers must be real words.",
    "1. Tap a letter in the top word. What remains must match its clue.",
    "2. Tap a gap in the bottom word to drop your stolen letter in. The result must match its clue.",
    "3. Solve " + PUZZLES_TO_WIN + " pockets in " + ROUND_SECONDS + " seconds. A wrong drop costs 3s; a clean solve banks +2s. You also get ONE Peek per round: it glows the letter to steal.",
    "Controls: mouse or touch to tap letters and gaps. Keys 1-6 pick a letter, Q/W/E/R/T/Y pick a gap.",
  ];
  for (const line of lines) rules.appendChild(el("p", "rule-line", line));
  panel.appendChild(rules);
  const example = el("div", "example");
  example.appendChild(el("p", "example-title", "A practice pocket:"));
  example.appendChild(el("p", "example-body", "SHARE loses its S and becomes HARE (an animal like a rabbit). TAR gains that S and becomes STAR (a bright point in the night sky)."));
  panel.appendChild(example);
  const start = el("button", "big-button", "Start picking pockets");
  start.type = "button";
  start.addEventListener("click", onStart);
  panel.appendChild(start);
  root.appendChild(panel);
}

export function renderPlay(root, round, handlers) {
  root.innerHTML = "";
  const screen = el("section", "panel panel-play");
  screen.appendChild(header(round));
  const card = currentCard(round);
  const donorBlock = el("div", "word-block");
  donorBlock.appendChild(el("p", "word-label", "TOP WORD - steal one letter. The rest must become:"));
  donorBlock.appendChild(el("p", "word-clue", "“" + card.donorClue + "”"));
  donorBlock.appendChild(tileRow(card.donor, {
    goneIndex: round.handIndex,
    peekIndex: peekIndex(round),
    onPick: handlers.onPick,
  }));
  screen.appendChild(donorBlock);
  const hand = el("div", "hand-row");
  if (round.hand) {
    const chip = el("button", "hand-chip", "In your hand: " + round.hand + "  (tap to put it back)");
    chip.type = "button";
    chip.addEventListener("click", handlers.onPutBack);
    hand.appendChild(chip);
  } else {
    hand.appendChild(el("span", "hand-empty", "Your hand is empty - pick a letter above."));
  }
  screen.appendChild(hand);
  const receiverBlock = el("div", "word-block");
  receiverBlock.appendChild(el("p", "word-label", "BOTTOM WORD - drop the letter into a gap. It must become:"));
  receiverBlock.appendChild(el("p", "word-clue", "“" + card.receiverClue + "”"));
  receiverBlock.appendChild(slotRow(card.receiver, round.hand, handlers.onDrop));
  screen.appendChild(receiverBlock);
  const feedback = el("p", "feedback feedback-" + round.feedbackKind, round.feedback);
  screen.appendChild(feedback);
  const solvedStrip = el("div", "solved-strip");
  if (round.solved.length === 0) {
    solvedStrip.appendChild(el("span", "solved-none", "No pockets picked yet."));
  }
  for (const item of round.solved) {
    solvedStrip.appendChild(el("span", "solved-chip",
      item.donor + " -" + item.letter + "-> " + item.donorResult + " · " + item.receiver + " +" + item.letter + "-> " + item.receiverResult));
  }
  screen.appendChild(solvedStrip);
  const actions = el("div", "action-row");
  const peek = el("button", "small-button", round.peeksLeft > 0 ? "Peek at the letter (1 left)" : "Peek used up");
  peek.type = "button";
  if (round.peeksLeft <= 0 || round.peekActive) peek.classList.add("small-button-off");
  peek.addEventListener("click", handlers.onPeek);
  actions.appendChild(peek);
  const skip = el("button", "small-button", "Skip this pocket (-2s)");
  skip.type = "button";
  skip.addEventListener("click", handlers.onSkip);
  actions.appendChild(skip);
  screen.appendChild(actions);
  root.appendChild(screen);
}

export function renderEnd(root, round, onRestart) {
  root.innerHTML = "";
  const panel = el("section", "panel panel-end");
  panel.appendChild(el("h2", "end-title", round.won ? "VAULT EMPTIED!" : "TIME! THE ALARM RINGS"));
  panel.appendChild(el("p", "end-rank", "You earned the title: " + rankTitle(round)));
  panel.appendChild(el("p", "end-score", "Final score " + round.score + " - " + round.solved.length + " of " + PUZZLES_TO_WIN + " pockets picked, best streak x" + Math.max(1, round.bestStreak)));
  const best = readBest();
  if (best > 0) panel.appendChild(el("p", "end-best", "Your personal best on this browser: " + best));
  if (round.won) {
    panel.appendChild(el("p", "end-note", "Every stolen letter landed. The words never saw it coming."));
  } else {
    panel.appendChild(el("p", "end-note", round.feedback + " Pick faster next time - the clues always tell the truth."));
  }
  const recap = el("div", "recap");
  recap.appendChild(el("p", "recap-title", "Your loot - the words you remade:"));
  if (round.solved.length === 0) recap.appendChild(el("p", "recap-line", "No pockets picked this round."));
  for (const item of round.solved) {
    recap.appendChild(el("p", "recap-line",
      item.donor + " lost its " + item.letter + " and became " + item.donorResult + "; " + item.receiver + " gained it and became " + item.receiverResult + "."));
  }
  panel.appendChild(recap);
  const again = el("button", "big-button", "Play again - new pockets");
  again.type = "button";
  again.addEventListener("click", onRestart);
  panel.appendChild(again);
  root.appendChild(panel);
}

export function render(root, round, handlers) {
  if (round.phase === "howto") renderHowTo(root, round, handlers.onStart);
  else if (round.phase === "play") renderPlay(root, round, handlers);
  else renderEnd(root, round, handlers.onRestart);
}
