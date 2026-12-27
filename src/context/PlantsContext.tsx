import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { loadPlants, savePlants } from '../storage/plantStorage';
import { deletePhoto, keepPhoto } from '../storage/photoStorage';
import { NewPlant, Plant } from '../types/plant';

// Everything the screens can read or do with the plants.
type PlantsContextValue = {
  plants: Plant[];
  loading: boolean;
  addPlant: (data: NewPlant) => void;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [loading, setLoading] = useState(true);

  // 1) At start: load the saved plants, then hide the loading message.
  useEffect(() => {
    let mounted = true;
    loadPlants().then((saved) => {
      if (mounted) {
        setPlants(saved);
        setLoading(false);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // 2) Every time the list changes: save it. We wait for the end of loading,
  //    otherwise the empty starting list would erase the saved data.
  useEffect(() => {
    if (!loading) savePlants(plants);
  }, [plants, loading]);

  // Action 1: add. We build a NEW array with the spread operator (no push).
  const addPlant = (data: NewPlant) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const plant: Plant = {
      ...data,
      id,
      lastWatered: data.lastWatered ?? Date.now(),
      photoUri: keepPhoto(data.photoUri),
    };
    setPlants((current) => [plant, ...current]);
  };

  // Action 2: remove. filter() returns a NEW array without the plant.
  const removePlant = (id: string) => {
    const plant = plants.find((p) => p.id === id);
    if (plant) deletePhoto(plant.photoUri);
    setPlants((current) => current.filter((p) => p.id !== id));
  };

  // Action 3: watered today. map() returns a NEW array where one plant is a new object.
  const waterPlant = (id: string) => {
    setPlants((current) =>
      current.map((p) => (p.id === id ? { ...p, lastWatered: Date.now() } : p))
    );
  };

  return (
    <PlantsContext.Provider value={{ plants, loading, addPlant, removePlant, waterPlant }}>
      {children}
    </PlantsContext.Provider>
  );
}

// Small hook so screens write usePlants() instead of useContext(PlantsContext).
export function usePlants(): PlantsContextValue {
  const value = useContext(PlantsContext);
  if (!value) throw new Error('usePlants must be used inside <PlantsProvider>');
  return value;
}
