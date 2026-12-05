// main.js - boots Word Pickpocket, wires the keyboard and mouse input
// to the round state, and runs the one-second heart of the clock.

import { createRound, startRound, tryPickLetter, putLetterBack, tryDropLetter, skipPuzzle, usePeek, tickRound, currentCard } from "./state.js";
import { render } from "./render.js";
import { shotRound, readShotRequest } from "./shots.js";

const root = document.getElementById("app");
const status = document.getElementById("status");
const request = readShotRequest(window.location);

let round = request.shot ? shotRound(request.shot, request.seed) : createRound(request.seed);
let lastStamp = null;

const handlers = {
  onStart() {
    startRound(round);
    draw();
  },
  onRestart() {
    round = createRound(request.seed + round.score + 7);
    startRound(round);
    draw();
  },
  onPick(index) {
    tryPickLetter(round, index);
    draw();
  },
  onPutBack() {
    putLetterBack(round);
    draw();
  },
  onDrop(slot) {
    tryDropLetter(round, slot);
    draw();
  },
  onSkip() {
    skipPuzzle(round);
    draw();
  },
  onPeek() {
    usePeek(round);
    draw();
  },
};

function draw() {
  render(root, round, handlers);
  if (status) {
    status.textContent = round.phase === "play"
      ? "Word Pickpocket. Score " + round.score + ". " + Math.ceil(round.secondsLeft) + " seconds left. " + round.feedback
      : "Word Pickpocket. " + round.feedback;
  }
}

document.addEventListener("keydown", (event) => {
  if (round.phase !== "play") {
    if (event.key === "Enter" && round.phase === "howto") handlers.onStart();
    return;
  }
  const card = currentCard(round);
  if (event.key === "Escape") {
    putLetterBack(round);
    draw();
    return;
  }
  if (event.key >= "1" && event.key <= "6") {
    const index = Number(event.key) - 1;
    if (round.hand !== null && index === round.handIndex) putLetterBack(round);
    else if (index < card.donor.length) tryPickLetter(round, index);
    draw();
    return;
  }
  const gapKeys = ["q", "w", "e", "r", "t", "y", "u"];
  const slot = gapKeys.indexOf(event.key.toLowerCase());
  if (slot >= 0 && slot <= card.receiver.length && round.hand !== null) {
    tryDropLetter(round, slot);
    draw();
  }
});

function frame(stamp) {
  if (request.shot) return;
  if (lastStamp === null) lastStamp = stamp;
  const delta = Math.min(0.25, (stamp - lastStamp) / 1000);
  lastStamp = stamp;
  if (round.phase === "play") {
    const before = Math.ceil(round.secondsLeft);
    tickRound(round, delta);
    if (Math.ceil(round.secondsLeft) !== before || round.phase === "end") draw();
  }
  window.requestAnimationFrame(frame);
}

draw();
window.requestAnimationFrame(frame);
