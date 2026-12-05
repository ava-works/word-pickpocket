// cards.js - the hand-built puzzle deck for Word Pickpocket.
// Every card was checked letter by letter: removing the stolen letter from
// the donor, keeping the rest in order, spells the donor result; inserting
// that same letter into the receiver spells the receiver result.

export const CARDS = [
  { donor: "STOP", letter: "S", donorResult: "TOP", donorClue: "a spinning toy, or the highest point", receiver: "CAR", receiverResult: "CARS", receiverClue: "vehicles on a road" },
  { donor: "PEARS", letter: "P", donorResult: "EARS", donorClue: "you hear with these", receiver: "ANT", receiverResult: "PANT", receiverClue: "to breathe hard after a run" },
  { donor: "BRAKE", letter: "B", donorResult: "RAKE", donorClue: "a garden tool for gathering leaves", receiver: "READ", receiverResult: "BREAD", receiverClue: "a baked loaf for sandwiches" },
  { donor: "SNAIL", letter: "S", donorResult: "NAIL", donorClue: "a metal pin, or the hard tip of a finger", receiver: "OIL", receiverResult: "SOIL", receiverClue: "the earth that plants grow in" },
  { donor: "TRAIN", letter: "T", donorResult: "RAIN", donorClue: "water falling from clouds", receiver: "RAY", receiverResult: "TRAY", receiverClue: "a flat board for carrying drinks" },
  { donor: "SMART", letter: "S", donorResult: "MART", donorClue: "a shop or market", receiver: "POT", receiverResult: "POST", receiverClue: "to mail a letter; also a sturdy pole" },
  { donor: "STONE", letter: "S", donorResult: "TONE", donorClue: "the sound or shade of something", receiver: "AND", receiverResult: "SAND", receiverClue: "tiny grains on a beach" },
  { donor: "PRICE", letter: "P", donorResult: "RICE", donorClue: "a small white grain, cooked for dinner", receiver: "EAR", receiverResult: "PEAR", receiverClue: "a sweet green fruit" },
  { donor: "BRIDE", letter: "B", donorResult: "RIDE", donorClue: "to travel on a bike or a horse", receiver: "EACH", receiverResult: "BEACH", receiverClue: "a sandy shore by the sea" },
  { donor: "GHOST", letter: "G", donorResult: "HOST", donorClue: "the person who invites the guests", receiver: "OAT", receiverResult: "GOAT", receiverClue: "a farm animal with horns and a beard" },
  { donor: "WHEAT", letter: "W", donorResult: "HEAT", donorClue: "warmth; what a stove gives off", receiver: "HALE", receiverResult: "WHALE", receiverClue: "the largest animal in the ocean" },
  { donor: "CHAIR", letter: "C", donorResult: "HAIR", donorClue: "it grows on your head", receiver: "OAT", receiverResult: "COAT", receiverClue: "you wear it over a sweater in the snow" },
  { donor: "SPEAR", letter: "S", donorResult: "PEAR", donorClue: "a sweet green fruit", receiver: "PARK", receiverResult: "SPARK", receiverClue: "a tiny glowing bit that starts a fire" },
  { donor: "TRACK", letter: "T", donorResult: "RACK", donorClue: "a frame for storing things", receiver: "RAIN", receiverResult: "TRAIN", receiverClue: "it runs on rails and carries passengers" },
  { donor: "BREAD", letter: "B", donorResult: "READ", donorClue: "to look at words and understand them", receiver: "EAR", receiverResult: "BEAR", receiverClue: "a big forest animal that loves honey" },
  { donor: "TABLE", letter: "T", donorResult: "ABLE", donorClue: "capable; having the skill to do it", receiver: "ALE", receiverResult: "TALE", receiverClue: "a story, often with a lesson" },
  { donor: "BEACH", letter: "B", donorResult: "EACH", donorClue: "every single one", receiver: "OAR", receiverResult: "BOAR", receiverClue: "a wild pig with tusks" },
  { donor: "COAST", letter: "S", donorResult: "COAT", donorClue: "a warm outer layer for winter", receiver: "OLD", receiverResult: "SOLD", receiverClue: "bought and paid for; gone from the shelf" },
  { donor: "BLOOM", letter: "B", donorResult: "LOOM", donorClue: "a frame that weaves cloth", receiver: "AND", receiverResult: "BAND", receiverClue: "a group of musicians" },
  { donor: "PLANE", letter: "P", donorResult: "LANE", donorClue: "a narrow road, or a bowling alley", receiver: "ART", receiverResult: "PART", receiverClue: "a piece of the whole" },
  { donor: "SPACE", letter: "S", donorResult: "PACE", donorClue: "the speed you walk at", receiver: "ALE", receiverResult: "SALE", receiverClue: "a shopping discount event" },
  { donor: "TRACE", letter: "T", donorResult: "RACE", donorClue: "a running competition", receiver: "APE", receiverResult: "TAPE", receiverClue: "a sticky strip for sealing a box" },
  { donor: "LEARN", letter: "L", donorResult: "EARN", donorClue: "to get money for work", receiver: "AND", receiverResult: "LAND", receiverClue: "the ground; where a plane touches down" },
  { donor: "STEAM", letter: "S", donorResult: "TEAM", donorClue: "a group playing together", receiver: "EAT", receiverResult: "SEAT", receiverClue: "something you sit on" },
  { donor: "SWORD", letter: "S", donorResult: "WORD", donorClue: "a single unit of language", receiver: "AIL", receiverResult: "SAIL", receiverClue: "to travel by wind across water" },
  { donor: "GLOVE", letter: "G", donorResult: "LOVE", donorClue: "the warmest feeling of all", receiver: "OLD", receiverResult: "GOLD", receiverClue: "a shiny yellow precious metal" },
  { donor: "CRUST", letter: "C", donorResult: "RUST", donorClue: "the reddish coat on old iron", receiver: "OLD", receiverResult: "COLD", receiverClue: "chilly; the opposite of hot" },
  { donor: "CLOUD", letter: "C", donorResult: "LOUD", donorClue: "noisy; easy to hear", receiver: "ORE", receiverResult: "CORE", receiverClue: "the centre of an apple" },
  { donor: "PLAIN", letter: "P", donorResult: "LAIN", donorClue: "rested flat, as a cat in the sun has done", receiver: "AIL", receiverResult: "PAIL", receiverClue: "a bucket with a handle" },
  { donor: "ORANGE", letter: "O", donorResult: "RANGE", donorClue: "a line of mountains; also a cooking stove", receiver: "PEN", receiverResult: "OPEN", receiverClue: "not closed; ready for visitors" },
  { donor: "GLOVE", letter: "G", donorResult: "LOVE", donorClue: "deep affection", receiver: "DO", receiverResult: "DOG", receiverClue: "a pet that barks" },
  { donor: "PLATE", letter: "P", donorResult: "LATE", donorClue: "after the expected time", receiver: "EAR", receiverResult: "PEAR", receiverClue: "a fruit with a narrow top and a rounded base" },
  { donor: "SCARF", letter: "F", donorResult: "SCAR", donorClue: "a mark left by a healed cut", receiver: "OUR", receiverResult: "FOUR", receiverClue: "the number after three" },
  { donor: "FARM", letter: "M", donorResult: "FAR", donorClue: "a long way away", receiver: "TEA", receiverResult: "TEAM", receiverClue: "a group of players on the same side" },
  { donor: "BREAD", letter: "B", donorResult: "READ", donorClue: "to make sense of written words", receiver: "RUSH", receiverResult: "BRUSH", receiverClue: "a tool with bristles for hair or paint" },
  { donor: "PAINT", letter: "T", donorResult: "PAIN", donorClue: "what a stubbed toe causes", receiver: "RAIN", receiverResult: "TRAIN", receiverClue: "a set of connected cars that runs on rails" },
  { donor: "DRAFT", letter: "D", donorResult: "RAFT", donorClue: "a flat platform that floats", receiver: "RIP", receiverResult: "DRIP", receiverClue: "to fall one drop at a time" },
  { donor: "STARE", letter: "E", donorResult: "STAR", donorClue: "a bright point in the night sky", receiver: "HOP", receiverResult: "HOPE", receiverClue: "to want something and think it might happen" },
  { donor: "WHEAT", letter: "W", donorResult: "HEAT", donorClue: "warmth from a fire or a heater", receiver: "ASH", receiverResult: "WASH", receiverClue: "to clean with water" },
  { donor: "COAT", letter: "C", donorResult: "OAT", donorClue: "a grain used to make porridge", receiver: "RUST", receiverResult: "CRUST", receiverClue: "the browned outside of a loaf" },
  { donor: "TWIN", letter: "T", donorResult: "WIN", donorClue: "to come first in a contest", receiver: "SACK", receiverResult: "STACK", receiverClue: "a pile of things set one on top of another" },
  { donor: "BOAT", letter: "O", donorResult: "BAT", donorClue: "a flying mammal", receiver: "PEN", receiverResult: "OPEN", receiverClue: "to move a door so someone can come in" },
  { donor: "TRAIL", letter: "T", donorResult: "RAIL", donorClue: "a bar you hold beside a staircase", receiver: "SORE", receiverResult: "STORE", receiverClue: "a place where you buy things" },
  { donor: "CHART", letter: "H", donorResult: "CART", donorClue: "a small wheeled carrier", receiver: "AIR", receiverResult: "HAIR", receiverClue: "what grows on your scalp" },
  { donor: "PEACH", letter: "P", donorResult: "EACH", donorClue: "every one, considered separately", receiver: "SLIT", receiverResult: "SPLIT", receiverClue: "to divide into parts" },
  { donor: "BLEND", letter: "L", donorResult: "BEND", donorClue: "to make something curve", receiver: "ACE", receiverResult: "LACE", receiverClue: "delicate fabric with an open pattern" },
  { donor: "SMILE", letter: "S", donorResult: "MILE", donorClue: "a distance of about 1.6 kilometres", receiver: "PAT", receiverResult: "PAST", receiverClue: "the time before now" },
  { donor: "SNAIL", letter: "N", donorResult: "SAIL", donorClue: "a sheet that catches wind to move a boat", receiver: "EAT", receiverResult: "NEAT", receiverClue: "tidy and well arranged" },
  { donor: "FRAME", letter: "R", donorResult: "FAME", donorClue: "being widely known", receiver: "ICE", receiverResult: "RICE", receiverClue: "a grain often served with stir-fry" },
  { donor: "CHAIN", letter: "A", donorResult: "CHIN", donorClue: "the part of your face below your mouth", receiver: "STIR", receiverResult: "STAIR", receiverClue: "one of the steps leading up to the next floor" },
  { donor: "BRAND", letter: "R", donorResult: "BAND", donorClue: "a group that plays music together", receiver: "FIST", receiverResult: "FIRST", receiverClue: "ahead of everyone else in a race" },
  { donor: "COAST", letter: "A", donorResult: "COST", donorClue: "what you have to pay", receiver: "BEST", receiverResult: "BEAST", receiverClue: "a large, wild animal" },
  { donor: "SWEAT", letter: "W", donorResult: "SEAT", donorClue: "a place to sit", receiver: "SING", receiverResult: "SWING", receiverClue: "to move back and forth like a pendulum" },
  { donor: "THREAT", letter: "H", donorResult: "TREAT", donorClue: "a small reward, often something sweet", receiver: "CAT", receiverResult: "CHAT", receiverClue: "a casual conversation" },
  { donor: "CREAM", letter: "E", donorResult: "CRAM", donorClue: "to force something into a tight space", receiver: "TAR", receiverResult: "TEAR", receiverClue: "a drop that falls when you cry" },
  { donor: "STEAM", letter: "T", donorResult: "SEAM", donorClue: "the line where two pieces of fabric are sewn together", receiver: "SAND", receiverResult: "STAND", receiverClue: "to be on your feet" },
  { donor: "SHOUT", letter: "U", donorResult: "SHOT", donorClue: "an attempt to score in basketball", receiver: "COLD", receiverResult: "COULD", receiverClue: "was able to" },
  { donor: "CLOVER", letter: "L", donorResult: "COVER", donorClue: "to place something over an object to protect it", receiver: "PANE", receiverResult: "PLANE", receiverClue: "an aircraft with fixed wings" },
  { donor: "BROTHER", letter: "R", donorResult: "BOTHER", donorClue: "to annoy or disturb someone", receiver: "WING", receiverResult: "WRING", receiverClue: "to twist and squeeze water out" },
  { donor: "SPINE", letter: "E", donorResult: "SPIN", donorClue: "to turn round and round", receiver: "CAP", receiverResult: "CAPE", receiverClue: "a cloak a hero wears" },
  { donor: "CART", letter: "R", donorResult: "CAT", donorClue: "a pet that meows", receiver: "ICE", receiverResult: "RICE", receiverClue: "a grain often served with stir-fry" },
  { donor: "PLAIN", letter: "I", donorResult: "PLAN", donorClue: "a scheme for what to do next", receiver: "PAN", receiverResult: "PAIN", receiverClue: "what a stubbed toe causes" },
  { donor: "BREAD", letter: "B", donorResult: "READ", donorClue: "to look at words and understand them", receiver: "OAT", receiverResult: "BOAT", receiverClue: "it floats and sails on water" },
  { donor: "COAST", letter: "S", donorResult: "COAT", donorClue: "a warm outer layer for winter", receiver: "POT", receiverResult: "POST", receiverClue: "to mail a letter; also a sturdy pole" },
];

// The first-run ramp: the five gentlest pockets, played in this order the
// very first time someone opens the game, so the first solve lands fast.
export const RAMP_DONORS = ["BREAD", "SPINE", "CART", "COAST", "PLAIN"];
export const RAMP_RECEIVERS = ["OAT", "CAP", "ICE", "POT", "PAN"];

export function removeLetter(word, index) {
  return word.slice(0, index) + word.slice(index + 1);
}

export function insertLetter(word, index, letter) {
  return word.slice(0, index) + letter + word.slice(index);
}

export function pickIndices(card) {
  const donorIndex = card.donor.indexOf(card.letter);
  return { donorIndex };
}
