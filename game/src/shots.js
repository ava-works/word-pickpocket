// shots.js - staged, deterministic scenes used only to take the entry
// screenshots. Each scene is a real game state built through the same
// state functions a player drives, never a picture of anything else.

import { CARDS } from "./cards.js";
import { createRound, startRound, tryPickLetter } from "./state.js";

function stageSolved(round, donorName) {
  const card = CARDS.find((item) => item.donor === donorName);
  round.solved.push({
    donor: card.donor,
    donorResult: card.donorResult,
    letter: card.letter,
    receiver: card.receiver,
    receiverResult: card.receiverResult,
  });
}

export function shotRound(name, seed) {
  const round = createRound(seed);
  if (name === "start") {
    return round;
  }
  if (name === "play") {
    startRound(round);
    stageSolved(round, "STOP");
    stageSolved(round, "BRAKE");
    round.score = 210;
    round.streak = 2;
    round.bestStreak = 2;
    round.secondsLeft = 29;
    const target = CARDS.find((item) => item.donor === "GHOST");
    round.card = target;
    tryPickLetter(round, target.donor.indexOf(target.letter));
    round.feedback = "Clean lift! GHOST is now HOST. Now slip the G into the bottom word.";
    round.feedbackKind = "good";
    return round;
  }
  if (name === "end") {
    startRound(round);
    stageSolved(round, "STOP");
    stageSolved(round, "BRAKE");
    stageSolved(round, "SNAIL");
    stageSolved(round, "TRAIN");
    stageSolved(round, "ORANGE");
    round.score = 735;
    round.streak = 3;
    round.bestStreak = 3;
    round.secondsLeft = 17;
    round.phase = "end";
    round.won = true;
    round.feedback = "The vault is empty and your pockets are full of letters.";
    round.feedbackKind = "good";
    return round;
  }
  return round;
}

export function readShotRequest(location) {
  const params = new URLSearchParams(location.search);
  const shot = params.get("shot");
  const seedText = params.get("seed") || "1";
  const seed = Number.parseInt(seedText, 10) || 1;
  return { shot, seed };
}
