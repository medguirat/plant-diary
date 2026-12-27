// The shape of one plant. Every screen and the storage use this same type.
export type Plant = {
  id: string;
  name: string;
  place: string;
  everyDays: number; // water every N days
  lastWatered: number; // timestamp (Date.now()) of the last watering
  photoUri: string;
};

// What the "Add a plant" form gives us. The id is created by the context.
// lastWatered is optional: if the form does not give it, the plant is watered "now".
export type NewPlant = Omit<Plant, 'id' | 'lastWatered'> & { lastWatered?: number };
