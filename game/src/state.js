// state.js - the round state and the rules of Word Pickpocket.
// One round: solve 5 puzzles before the 45 second clock runs out.
// A wrong drop costs 3 seconds. A solved puzzle banks 2 seconds back.

import { CARDS, RAMP_DONORS, RAMP_RECEIVERS, removeLetter, insertLetter } from "./cards.js";

export const ROUND_SECONDS = 45;
export const PUZZLES_TO_WIN = 5;
export const WRONG_DROP_PENALTY = 3;
export const SOLVE_TIME_BONUS = 2;
export const SOLVE_POINTS = 100;

export function seededRandom(seed) {
  let value = seed >>> 0 || 1;
  return function next() {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function shuffledDeck(seed) {
  const random = seededRandom(seed);
  const deck = CARDS.slice();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const swap = deck[i];
    deck[i] = deck[j];
    deck[j] = swap;
  }
  if (seed === 1) {
    const ramp = [];
    for (let k = 0; k < RAMP_DONORS.length; k++) {
      const found = deck.find((card) => card.donor === RAMP_DONORS[k] && card.receiver === RAMP_RECEIVERS[k]);
      if (found) ramp.push(found);
    }
    const rest = deck.filter((card) => !ramp.includes(card));
    return ramp.concat(rest);
  }
  return deck;
}

export function saveBest(round) {
  try {
    const store = globalThis.localStorage;
    if (!store) return;
    const before = Number(store.getItem("pickpocket-best") || "0");
    if (round.score > before) store.setItem("pickpocket-best", String(round.score));
  } catch {
    // A browser that refuses storage simply keeps no best score.
  }
}

export function readBest() {
  try {
    return Number(globalThis.localStorage.getItem("pickpocket-best") || "0");
  } catch {
    return 0;
  }
}

export function createRound(seed) {
  return {
    phase: "howto",
    deck: shuffledDeck(seed),
    deckIndex: 0,
    card: null,
    hand: null,
    handIndex: -1,
    solved: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    secondsLeft: ROUND_SECONDS,
    feedback: "",
    feedbackKind: "info",
    won: false,
    lastGain: 0,
    peeksLeft: 1,
    peekActive: false,
  };
}

export function usePeek(round) {
  if (round.phase !== "play" || round.peeksLeft <= 0 || round.peekActive) return;
  round.peeksLeft -= 1;
  round.peekActive = true;
  round.feedback = "Peek spent: the glowing tile is the letter to steal. The drop spot is still on you.";
  round.feedbackKind = "info";
}

export function peekIndex(round) {
  if (!round.peekActive) return -1;
  const card = currentCard(round);
  return card.donor.indexOf(card.letter);
}

export function currentCard(round) {
  if (!round.card) round.card = round.deck[round.deckIndex % round.deck.length];
  return round.card;
}

export function startRound(round) {
  round.phase = "play";
  round.feedback = "Pick a letter from the top word. Leave the word its clue describes.";
  round.feedbackKind = "info";
}

export function tryPickLetter(round, index) {
  const card = currentCard(round);
  if (round.phase !== "play") return;
  if (round.hand !== null) {
    round.feedback = "Your hand is full. Drop the " + round.hand + " into the bottom word, or tap it again to put it back.";
    round.feedbackKind = "info";
    return;
  }
  const letter = card.donor[index];
  const rest = removeLetter(card.donor, index);
  if (rest === card.donorResult) {
    round.hand = letter;
    round.handIndex = index;
    round.feedback = "Clean lift! " + card.donor + " is now " + rest + ". Now slip the " + letter + " into the bottom word.";
    round.feedbackKind = "good";
  } else {
    round.feedback = "That leaves " + rest + " - but the clue says: " + card.donorClue + ". Try another letter.";
    round.feedbackKind = "bad";
  }
}

export function putLetterBack(round) {
  if (round.hand === null) return;
  round.feedback = "You slip the " + round.hand + " back into " + currentCard(round).donor + ". No harm done.";
  round.feedbackKind = "info";
  round.hand = null;
  round.handIndex = -1;
}

export function tryDropLetter(round, slot) {
  const card = currentCard(round);
  if (round.phase !== "play" || round.hand === null) return;
  const attempt = insertLetter(card.receiver, slot, round.hand);
  if (attempt === card.receiverResult) {
    const gain = SOLVE_POINTS + round.streak * 10;
    round.score += gain;
    round.lastGain = gain;
    round.streak += 1;
    round.bestStreak = Math.max(round.bestStreak, round.streak);
    round.secondsLeft = Math.min(99, round.secondsLeft + SOLVE_TIME_BONUS);
    round.solved.push({
      donor: card.donor,
      donorResult: card.donorResult,
      letter: card.letter,
      receiver: card.receiver,
      receiverResult: card.receiverResult,
    });
    round.hand = null;
    round.handIndex = -1;
    round.peekActive = false;
    round.deckIndex += 1;
    round.card = null;
    if (round.solved.length >= PUZZLES_TO_WIN) {
      round.phase = "end";
      round.won = true;
      round.score += Math.floor(round.secondsLeft) * 5;
      round.feedback = "The vault is empty and your pockets are full of letters.";
      round.feedbackKind = "good";
      saveBest(round);
    } else {
      round.feedback = "Picked clean! +" + gain + " points and +" + SOLVE_TIME_BONUS + "s banked. Next pocket...";
      round.feedbackKind = "good";
    }
  } else {
    round.secondsLeft = Math.max(0, round.secondsLeft - WRONG_DROP_PENALTY);
    round.streak = 0;
    round.feedback = "That makes " + attempt + " - the clue says: " + card.receiverClue + ". The alarm eats " + WRONG_DROP_PENALTY + " seconds!";
    round.feedbackKind = "bad";
    round.hand = null;
    round.handIndex = -1;
    if (round.secondsLeft <= 0) finishRound(round);
  }
}

export function skipPuzzle(round) {
  if (round.phase !== "play") return;
  round.deckIndex += 1;
  round.card = null;
  round.hand = null;
  round.handIndex = -1;
  round.peekActive = false;
  round.streak = 0;
  round.secondsLeft = Math.max(0, round.secondsLeft - 2);
  round.feedback = "You leave that pocket alone and move on. -2s.";
  round.feedbackKind = "info";
  if (round.secondsLeft <= 0) finishRound(round);
}

export function tickRound(round, deltaSeconds) {
  if (round.phase !== "play") return;
  round.secondsLeft = Math.max(0, round.secondsLeft - deltaSeconds);
  if (round.secondsLeft <= 0) finishRound(round);
}

export function finishRound(round) {
  if (round.phase === "end") return;
  saveBest(round);
  round.phase = "end";
  round.won = round.solved.length >= PUZZLES_TO_WIN;
  if (!round.won) {
    round.feedback = "The clock ran out and the alarm bells ring.";
    round.feedbackKind = "bad";
  }
}

export function rankTitle(round) {
  if (round.won && round.bestStreak >= 5) return "Master Pickpocket";
  if (round.won) return "Light-Fingered Pro";
  if (round.solved.length >= 3) return "Promising Pilferer";
  if (round.solved.length >= 1) return "Pocket Rookie";
  return "Caught Empty-Handed";
}
