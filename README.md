# 🪴 Plant Diary

Plant Diary is a mobile application that helps students remember to water the plants in their room.
For each plant it keeps a **photo**, a **place** and the **date of the last watering**, and it tells you
when a plant **needs water**.

Final project of the Mobile Development module, EPI Digital School, 2026-2027.
Built with **Expo**, **React Native**, **TypeScript** and **Expo Router**.

**Author:** Mohamed Guirat (working alone)

## Demo video

▶️ Demo video (2–3 minutes): _link coming soon_

## Screenshots

<!--
Add your screenshots to the docs/ folder, then remove this comment line and the closing line below:

| My plants | Add a plant | Plant page |
| --- | --- | --- |
| ![My plants](docs/screen-home.png) | ![Add a plant](docs/screen-add.png) | ![Plant page](docs/screen-plant.png) |
-->

## Features

- **My plants** (home screen): list of plants with photo, name and place, the mention **💧 Needs water**
  when it is time to water, a message when the list is empty, and a button to add a plant.
- **Add a plant**: name, place, watering frequency (every N days) and a photo taken with the **camera**
  (the **gallery** is offered in addition). The form refuses an empty name or an empty place and shows a clear message.
- **Plant page**: photo and details, **Watered today** (saves the date), **Share**, and **Remove** with a confirmation.
- **Saved on the phone**: plants and their photos are still there after closing and reopening the app.
  A loading message is shown while they are loaded.
- **Camera permission refused**: a message is displayed and the app keeps working.
- **Bonus**: plants that need water are shown first, and **dark mode** follows the phone setting.

## Installation

Requirements: [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone
(or an Android/iOS emulator).

```bash
git clone https://github.com/medguirat/plant-diary.git
cd plant-diary
npm install
npx expo start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS).

The app can also be opened in a browser with `npx expo start --web`. On the web the camera depends on the
browser, and photos are not kept permanently, so a phone is recommended.

## Project structure

```
src/
├── app/                 Screens (Expo Router: one file = one screen)
│   ├── _layout.tsx      Navigation (Stack) + PlantsProvider around all screens
│   ├── index.tsx        My plants
│   ├── add.tsx          Add a plant
│   └── plant/[id].tsx   Plant page (dynamic route)
├── components/          PlantCard, PlantPhoto, AppButton (typed props)
├── context/             PlantsContext: shared data + actions (add, remove, water)
├── storage/             AsyncStorage (plants) and photo copy (expo-file-system)
├── theme/               Light and dark colors
├── types/               The Plant type
└── utils/               needsWater, sorting, dates
```

## How the data works

1. `PlantsContext` keeps the list of plants in a React state and shares it with every screen.
2. At start, the plants are loaded from AsyncStorage (a loading message is shown meanwhile).
3. Each time the list changes, it is saved again in AsyncStorage.
4. The state is never changed directly: new arrays are created with `[...]`, `filter` and `map` (no `push`).
5. A plant needs water when `Date.now() - lastWatered > everyDays * 24 * 60 * 60 * 1000`.
