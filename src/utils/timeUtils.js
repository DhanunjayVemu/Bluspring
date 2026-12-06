// Central place for day / meal-window logic.
// Meal windows define when each meal is "current" for auto-highlighting & auto-scroll.

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const MEAL_ORDER = ["Breakfast", "Lunch", "Snacks", "Dinner"];

// Food Court-1's data file (fc1.json) is keyed Wednesday-first. Wgsha,
// Aradhana and NIH Food Court currently share that exact same data object
// (see src/data/messes.js), so they need the same day order to look up the
// right day. Mahe Food Court has its own data keyed the normal
// Monday-first way, so it doesn't need an entry here — it just falls back
// to the default `DAYS` order below.
const FOOD_COURT_1_WEEK_ORDER = [
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
];

export const MESS_WEEK_ORDER = {
  "Food Court-1": FOOD_COURT_1_WEEK_ORDER,
  Wgsha: FOOD_COURT_1_WEEK_ORDER,
  Aradhana: FOOD_COURT_1_WEEK_ORDER,
  "NIH Food Court": FOOD_COURT_1_WEEK_ORDER,
};

// 24hr minute-of-day windows used to decide the "current" meal.
// Kept separate from the display "time" string in the mess JSON files so weekend
// display times can differ without breaking the current-meal logic.
const MEAL_WINDOWS = {
  Breakfast: { start: 7 * 60, end: 9 * 60 + 30 },
  Lunch: { start: 11 * 60 + 45, end: 14 * 60 + 15 },
  Snacks: { start: 16 * 60 + 30, end: 18 * 60 },
  Dinner: { start: 19 * 60 + 30, end: 21 * 60 + 30 },
};

export function getTodayName(date = new Date()) {
  return DAYS[(date.getDay() + 6) % 7]; // JS getDay(): 0=Sun -> map to Mon-first index
}

export function getMinutesOfDay(date = new Date()) {
  return date.getHours() * 60 + date.getMinutes();
}

/**
 * Returns the meal that is currently active, based on the clock.
 * If between meals, returns the *next upcoming* meal so the UI still
 * has something sensible to highlight/scroll to.
 * Falls back to the last meal of the day after dinner ends.
 */
export function getCurrentMeal(date = new Date()) {
  const minutes = getMinutesOfDay(date);

  for (const meal of MEAL_ORDER) {
    const w = MEAL_WINDOWS[meal];
    if (minutes >= w.start && minutes <= w.end) {
      return { meal, status: "active" };
    }
  }

  for (const meal of MEAL_ORDER) {
    const w = MEAL_WINDOWS[meal];
    if (minutes < w.start) {
      return { meal, status: "upcoming" };
    }
  }

  return { meal: MEAL_ORDER[MEAL_ORDER.length - 1], status: "past" };
}

export function getMealStatus(mealName, date = new Date()) {
  const minutes = getMinutesOfDay(date);
  const w = MEAL_WINDOWS[mealName];
  if (!w) return "upcoming";
  if (minutes > w.end) return "past";
  if (minutes >= w.start && minutes <= w.end) return "active";
  return "upcoming";
}

/** True once today's dinner service window has ended for the given clock time. */
export function isPastDinner(date = new Date()) {
  const minutes = getMinutesOfDay(date);
  return minutes > MEAL_WINDOWS.Dinner.end;
}

/**
 * The day the app should default to. Once dinner is over for the day there's
 * nothing left to show for "today", so this rolls forward to tomorrow so the
 * app can highlight tomorrow's breakfast as the upcoming meal.
 */
export function getEffectiveDayName(date = new Date()) {
  if (isPastDinner(date)) {
    const next = new Date(date);
    next.setDate(date.getDate() + 1);
    return getTodayName(next);
  }
  return getTodayName(date);
}

export function formatDateHeading(date = new Date()) {
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const day = date.getDate();
  const month = date.toLocaleDateString("en-US", { month: "long" });
  return `${weekday}, ${month} ${day}`;
}

export function getDateForDayInCurrentWeek(dayName, referenceDate = new Date()) {
  const todayIndex = (referenceDate.getDay() + 6) % 7;
  const targetIndex = DAYS.indexOf(dayName);
  const diff = targetIndex - todayIndex;
  const result = new Date(referenceDate);
  result.setDate(referenceDate.getDate() + diff);
  return result;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function getNextDayOccurrence(dayName, referenceDate = new Date()) {
  const todayIndex = DAYS.indexOf(getTodayName(referenceDate));
  const targetIndex = DAYS.indexOf(dayName);
  const diff = (targetIndex - todayIndex + 7) % 7;
  return addDays(referenceDate, diff);
}

function getMostRecentDayOccurrence(dayName, referenceDate = new Date()) {
  const targetJsDay = (DAYS.indexOf(dayName) + 1) % 7;
  const referenceJsDay = referenceDate.getDay();
  const diff = (referenceJsDay - targetJsDay + 7) % 7;
  return addDays(referenceDate, -diff);
}

export function isSameCalendarDate(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/**
 * The start-of-week date for a mess's day order. Once dinner service has
 * ended on the very last day of the currently displayed week, there's
 * nothing left to show for that week — so this rolls forward to next
 * week's start instead of continuing to point at a week that's over.
 */
function getWeekStartForMess(startDay, referenceDate) {
  const weekStart = getMostRecentDayOccurrence(startDay, referenceDate);
  const lastDayOfWeek = addDays(weekStart, 6);
  const shouldRollToNextWeek =
    isSameCalendarDate(lastDayOfWeek, referenceDate) && isPastDinner(referenceDate);
  return shouldRollToNextWeek ? addDays(weekStart, 7) : weekStart;
}

export function getDayOrderForMess(messName) {
  return MESS_WEEK_ORDER[messName] ?? DAYS;
}

export function getDateForDayInMessWeek(dayName, messName, referenceDate = new Date()) {
  const dayOrder = getDayOrderForMess(messName);
  const startDay = dayOrder[0];
  const offset = dayOrder.indexOf(dayName);

  if (offset < 0) {
    return getNextDayOccurrence(dayName, referenceDate);
  }

  const weekStart = getWeekStartForMess(startDay, referenceDate);
  return addDays(weekStart, offset);
}

/**
 * Which day (if any) in this mess's currently displayed week is genuinely
 * today, by calendar date rather than weekday name. Normally this is just
 * today's real weekday. But once the week has rolled forward (see
 * getWeekStartForMess, above) — dinner's over on the mess's last day —
 * none of the displayed days are today anymore, so this is null and
 * nothing should show a "Today" badge until the week is back in sync with
 * the calendar tomorrow.
 */
export function getTodayDayNameInMessWeek(messName, referenceDate = new Date()) {
  const dayOrder = getDayOrderForMess(messName);
  for (const day of dayOrder) {
    const date = getDateForDayInMessWeek(day, messName, referenceDate);
    if (isSameCalendarDate(date, referenceDate)) return day;
  }
  return null;
}