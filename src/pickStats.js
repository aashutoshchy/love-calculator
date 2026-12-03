// Chooses which stats appear on the result screen

// One stat is always picked from each of these categories
export const REQUIRED_CATEGORIES = ["ehhh", "orange", "history", "crush"];

// Extra random stats are added until there are this many
export const TOTAL_STATS = 5;

const randomIndex = (list) => Math.floor(Math.random() * list.length);

export function pickStats(
  stats = [],
  categories = REQUIRED_CATEGORIES,
  total = TOTAL_STATS,
) {
  // Work on a copy, so the original array is never changed
  const remaining = stats.filter(Boolean);
  const picked = [];

  // Removes one random matching stat from "remaining" and adds it to "picked"
  const takeRandom = (matches) => {
    const options = remaining.filter(matches);
    if (options.length === 0) return; // empty or missing category: skip it

    const choice = options[randomIndex(options)];
    remaining.splice(remaining.indexOf(choice), 1);
    picked.push(choice);
  };

  // 1. One from each required category
  categories.forEach((category) => {
    takeRandom((stat) => stat.category === category);
  });

  // 2. Fill the free places from whatever is left, in any category
  while (picked.length < total && remaining.length > 0) {
    takeRandom(() => true);
  }

  return picked;
}
