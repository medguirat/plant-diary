import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plant } from '../types/plant';

// One key in AsyncStorage holds the whole list, saved as a JSON string.
const KEY = 'plant-diary:plants';

export async function loadPlants(): Promise<Plant[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    if (!json) return [];

    const parsed: unknown = JSON.parse(json);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
      .filter((item) =>
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.place === 'string' &&
        typeof item.everyDays === 'number' &&
        Number.isInteger(item.everyDays) &&
        item.everyDays >= 1 &&
        typeof item.lastWatered === 'number'
      )
      .map((item) => ({
        id: item.id as string,
        name: item.name as string,
        place: item.place as string,
        everyDays: item.everyDays as number,
        lastWatered: item.lastWatered as number,
        photoUri: typeof item.photoUri === 'string' ? item.photoUri : '',
      }));
  } catch {
    // Corrupted or unreadable data: start with an empty list instead of crashing.
    return [];
  }
}

export async function savePlants(plants: Plant[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(plants));
  } catch {
    // A failed save must not stop the app.
  }
}
