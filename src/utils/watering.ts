import { Plant } from '../types/plant';

const DAY = 24 * 60 * 60 * 1000;

// Rule from the subject: a plant needs water when
// Date.now() - lastWatered > everyDays * 24 * 60 * 60 * 1000
export function needsWater(plant: Plant): boolean {
  return Date.now() - plant.lastWatered > plant.everyDays * DAY;
}

// Number of whole days since the last watering (0 = today).
export function daysSinceWatered(plant: Plant): number {
  return Math.floor((Date.now() - plant.lastWatered) / DAY);
}

// Human sentence shown on the plant page.
export function lastWateredText(plant: Plant): string {
  const days = daysSinceWatered(plant);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return `${days} days ago`;
}

// Plants that need water come first (bonus). We copy the array with [...plants]
// because sort() changes the array it is called on, and state must never be mutated.
export function sortByThirst(plants: Plant[]): Plant[] {
  return [...plants].sort((a, b) => Number(needsWater(b)) - Number(needsWater(a)));
}
