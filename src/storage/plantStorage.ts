import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plant } from '../types/plant';

// One key in AsyncStorage holds the whole list, saved as a JSON string.
const KEY = 'plant-diary:plants';

export async function loadPlants(): Promise<Plant[]> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? (JSON.parse(json) as Plant[]) : [];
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
