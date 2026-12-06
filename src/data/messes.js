import fc1Menu from "./fc1.json";
import maheMenu from "./mahe.json";
import nihFoodCourtMenu from "./nihFoodCourt.json";

// `key` is used everywhere internally (state, timeUtils week-order lookup,
// localStorage) and matches the existing naming already used across the app.
// `label` is the short name shown inside in-app selectors (buttons, sidebar).
// `fullLabel` is the longer, descriptive name shown only in the default-mess
// picker dialog.
//
// `isUpdated` / `notifyIfNotUpdated` are manual, creator-only controls (not
// derived from anything in the JSON) that drive the "menu not updated yet"
// banner on the menu page:
//   - isUpdated: flip to `false` whenever this mess's `data` file hasn't
//     been refreshed for the current week yet, and back to `true` once it
//     has. This is a plain code edit here — nothing end-users can touch.
//   - notifyIfNotUpdated: per-mess on/off switch for the banner itself. Set
//     to `false` to permanently silence the "not updated" notice for a
//     given mess (e.g. while its menu is known to be irregular), regardless
//     of what `isUpdated` says.
//
// Wgsha and Aradhana currently serve the same menu as Food Court-1, so they
// simply point at the same `fc1Menu` data object — updating fc1.json
// updates all three at once. NIH Food Court has its own menu file
// (nihFoodCourt.json, currently a placeholder — see `isUpdated` below) but
// still follows the same Wednesday-first week cycle as Food Court-1 (see
// MESS_WEEK_ORDER in timeUtils.js), so no change was needed there. Mahe
// Food Court has its own menu (`mahe.json`) on the normal Monday-first
// week.
export const MESSES = [
  {
    key: "Food Court-1",
    label: "Food Court-1",
    fullLabel: "Food Court - 1 (MIT)",
    data: fc1Menu,
    isUpdated: true,
    notifyIfNotUpdated: true,
  },
  {
    key: "Wgsha",
    label: "WGSHA",
    fullLabel: "WGSHA Mess",
    data: fc1Menu,
    isUpdated: true,
    notifyIfNotUpdated: true,
  },
  {
    key: "Aradhana",
    label: "Aradhana",
    fullLabel: "Aradhana Mess (MIT)",
    data: fc1Menu,
    isUpdated: true,
    notifyIfNotUpdated: true,
  },
  {
    key: "NIH Food Court",
    label: "NIH Food Court",
    fullLabel: "NIH Food Court (KMC)",
    data: nihFoodCourtMenu,
    isUpdated: true,
    notifyIfNotUpdated: true,
  },
  {
    key: "Mahe Food Court",
    label: "MAHE Food Court",
    fullLabel: "MAHE Food Court (KMC)",
    data: maheMenu,
    isUpdated: true,
    notifyIfNotUpdated: true,
  },
];

export const MESS_KEYS = MESSES.map((m) => m.key);

export const MESS_DATA = MESSES.reduce((acc, m) => {
  acc[m.key] = m.data;
  return acc;
}, {});

export const MESS_LABELS = MESSES.reduce((acc, m) => {
  acc[m.key] = m.label;
  return acc;
}, {});

export const MESS_FULL_LABELS = MESSES.reduce((acc, m) => {
  acc[m.key] = m.fullLabel;
  return acc;
}, {});

// Lookup maps for the manual "not updated" flags described above.
export const MESS_IS_UPDATED = MESSES.reduce((acc, m) => {
  acc[m.key] = m.isUpdated ?? true;
  return acc;
}, {});

export const MESS_NOTIFY_IF_NOT_UPDATED = MESSES.reduce((acc, m) => {
  acc[m.key] = m.notifyIfNotUpdated ?? true;
  return acc;
}, {});

/**
 * Whether the "this mess's menu hasn't been updated yet" banner should be
 * shown for the given mess key: only when the mess is actually marked
 * not-updated AND its per-mess notification switch is on.
 */
export function shouldShowNotUpdatedNotice(messKey) {
  const notifyEnabled = MESS_NOTIFY_IF_NOT_UPDATED[messKey] ?? true;
  const isUpdated = MESS_IS_UPDATED[messKey] ?? true;
  return notifyEnabled && !isUpdated;
}
