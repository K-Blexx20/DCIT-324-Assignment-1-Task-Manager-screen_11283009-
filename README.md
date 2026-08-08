# Task Manager App — DCIT 324 Assignment 1

A React Native (Expo) rebuild of the Figma task manager home screen, extended
with 5 additional Category cards (7 total) and 5 additional Ongoing Task
cards (8 total).

## What's included

- **Header** — greeting text + profile avatar
- **Search bar** — text input with a filter button
- **Categories** — horizontally scrollable row of 7 cards (Exercise, Study,
  Work, Reading, Music, Cooking, Meditation)
- **Ongoing Task** — vertically scrollable list of 8 task cards (Mobile App
  Development, Web Development, Push Ups, UI/UX Design Practice, Data
  Structures & Algorithms, Yoga Session, Guitar Practice, Grocery Planning),
  each with a progress bar

All cards reuse the same rounded-card style so the new content stays visually
consistent with the original design. Icons come from `@expo/vector-icons`
(Ionicons), so no extra image assets are needed for the card icons.

## Project structure

```
TaskManagerApp/
├── App.js              # the whole screen
├── app.json             # Expo config
├── babel.config.js
├── package.json
└── assets/
    ├── icon.png
    ├── adaptive-icon.png
    ├── splash.png
    └── favicon.png
```

## Run it locally

```bash
npm install
npx expo start
```

Then scan the QR code with the **Expo Go** app on your phone, or press `a`
for an Android emulator / `i` for an iOS simulator.

## Push to GitHub and submit

1. Create a new empty repository on GitHub (do not initialize it with a
   README).
2. From inside this project folder:
   ```bash
   git init
   git add .
   git commit -m "DCIT 324 Assignment 1: Task Manager screen"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, click the green **Code** button → **Download ZIP**.
4. Submit the downloaded ZIP file on Sakai under this assignment.

## Customizing further

- Edit the `CATEGORIES` and `TASKS` arrays at the top of `App.js` to change
  titles, icons, colors, or progress values.
- Colors are defined inline per item (`bg` = card/icon background,
  `tint` = icon/accent color) so you can restyle a single card without
  touching the shared `StyleSheet`.
- Swap the avatar `uri` in the header for your own image if you'd rather not
  use the placeholder.
