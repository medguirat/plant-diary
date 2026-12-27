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

// When is the next watering? Shown on the plant page.
// remaining > 0: the plant is fine. remaining <= 0: the plant is late.
export function nextWateringText(plant: Plant): string {
  const remaining = plant.lastWatered + plant.everyDays * DAY - Date.now();
  if (remaining > 0) {
    const days = Math.ceil(remaining / DAY);
    return days === 1 ? 'In 1 day' : `In ${days} days`;
  }
  const late = Math.floor(-remaining / DAY);
  if (late === 0) return 'Today';
  return late === 1 ? '1 day late' : `${late} days late`;
}

// Plants that need water come first (bonus). We copy the array with [...plants]
// because sort() changes the array it is called on, and state must never be mutated.
export function sortByThirst(plants: Plant[]): Plant[] {
  return [...plants].sort((a, b) => Number(needsWater(b)) - Number(needsWater(a)));
}
