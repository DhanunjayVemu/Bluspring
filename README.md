# Bluspring — University Mess Menu

A frontend-only mess menu site. React + Vite + Tailwind CSS v4, no backend, no database — the whole thing runs off `src/data/menu.json`.

## Run it

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Output goes to `dist/`, which you can host on any static host (Vercel, Netlify, GitHub Pages, S3, etc).

## Updating the weekly menu

Each mess has its own file:

- **`src/data/fc1.json`** — Food Court-1
- **`src/data/annapoorna.json`** — Annapoorna

Each week, replace the contents of the relevant file with the new timetable — no code changes needed. Both files share the same shape, keyed by day then meal:

```json
{
  "Monday": {
    "Breakfast": {
      "time": "7:00 – 9:30 AM",
      "note": "",
      "items": [
        { "name": "Idli", "type": "veg" },
        { "name": "Boiled Eggs", "type": "nonveg" }
      ]
    },
    "Lunch": { "...": "..." },
    "Snacks": { "...": "..." },
    "Dinner": { "...": "..." }
  },
  "Tuesday": { "...": "..." }
}
```

Notes:

- Day keys must be full English day names (`Monday` … `Sunday`).
- `type` on each item must be `"veg"` or `"nonveg"`. Every item renders as its own box; `"nonveg"` items get the reddish box styling, everything else renders as a neutral dark box. This same field drives the Veg / Non-Veg filter.
- `note` is optional — leave it as an empty string `""` to hide it, or use it for things like "Live counter: Dosa" or "Weekend timing".
- `time` is just a display string; it isn't used for the "now serving" logic (see below).
- If a mess isn't serving a particular meal that day, omit that meal's key entirely and the card is skipped.
- Adding a third mess: create `src/data/<messname>.json` in the same shape, import it, and add it to the `MESS_DATA` map (and `MESSES` array) in `src/pages/Home.jsx` and `src/pages/WeeklyMenu.jsx`.

## "Now serving" logic

The clock-based windows used to decide which meal is currently active (and which one the page auto-scrolls to) live in `src/utils/timeUtils.js`, in the `MEAL_WINDOWS` object. Adjust the start/end minutes there if your mess's actual serving hours change — this is deliberately separate from the `time` string in the JSON so the two can differ (e.g. weekend timing shown to students vs. the internal cutoff used for highlighting).

## Project structure

```
src/
  components/   Navbar, MessSelector, DaySelector, FilterBar, MealCard, MealSection, FoodItemBox
  pages/        Home, WeeklyMenu
  data/         fc1.json, annapoorna.json  ← edit these every week
  utils/        timeUtils.js, useNow.js
```

## Stack

- React 19 + Vite
- Tailwind CSS v4 (CSS-first `@theme` config in `src/index.css`)
- react-router-dom for the two routes
- lucide-react for icons — no emoji anywhere
