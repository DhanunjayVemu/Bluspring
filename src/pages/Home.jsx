import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, LayoutGrid } from "lucide-react";
import { NavLink } from "react-router-dom";
import { MESS_DATA } from "../data/messes";
import { useMess } from "../context/MessContext";
import MessSelector from "../components/MessSelector";
import MessDropdown from "../components/MessDropdown";
import SetDefaultButton from "../components/SetDefaultButton";
import MenuNotUpdatedBanner from "../components/MenuNotUpdatedBanner";
import DaySelector from "../components/DaySelector";
import FilterBar from "../components/FilterBar";
import MealSection from "../components/MealSection";
import { useNow } from "../utils/useNow";
import {
  MEAL_ORDER,
  formatDateHeading,
  getCurrentMeal,
  getDateForDayInMessWeek,
  getDayOrderForMess,
  getEffectiveDayName,
  getMealStatus,
  getTodayDayNameInMessWeek,
} from "../utils/timeUtils";

function formatShortDateHeading(date = new Date()) {
  const weekday = date.toLocaleDateString("en-US", { weekday: "short" });
  const day = date.getDate();
  const month = date.toLocaleDateString("en-US", { month: "short" });
  return `${weekday}, ${month} ${day}`;
}

export default function Home() {
  const now = useNow(30000);
  const { activeMess, selectMess, defaultMess, setAsDefault } = useMess();
  // The day (if any) in this mess's currently displayed week that's
  // genuinely today, by calendar date — not just weekday name. Used for
  // "Today" badges; null once the week has rolled forward past dinner on
  // the mess's last day (see getWeekStartForMess in timeUtils.js).
  const todayInWeek = getTodayDayNameInMessWeek(activeMess, now);
  // The day the app defaults to. Once today's dinner service has ended
  // there's nothing left to show for today, so this rolls forward to
  // tomorrow and highlights its breakfast as the upcoming meal.
  const defaultDay = getEffectiveDayName(now);

  const [activeDay, setActiveDay] = useState(defaultDay);
  const [filter, setFilter] = useState("all");
  const [dayPickerOpen, setDayPickerOpen] = useState(false);

  const dayOrder = useMemo(() => getDayOrderForMess(activeMess), [activeMess]);

  const activeMealRef = useRef(null);
  const prevDefaultDayRef = useRef(defaultDay);
  const dayPickerRef = useRef(null);

  useEffect(() => {
    setActiveDay((current) => (dayOrder.includes(current) ? current : dayOrder[0]));
  }, [dayOrder]);

  // Roll the selection forward whenever the default day changes — either
  // at midnight, or the moment dinner service ends — but only if the user
  // hadn't already navigated away to a different day.
  useEffect(() => {
    if (defaultDay !== prevDefaultDayRef.current) {
      const previousDefault = prevDefaultDayRef.current;
      setActiveDay((current) => (current === previousDefault ? defaultDay : current));
      prevDefaultDayRef.current = defaultDay;
    }
  }, [defaultDay]);

  // Close the mobile day picker on outside click.
  useEffect(() => {
    if (!dayPickerOpen) return;
    function onDocClick(e) {
      if (dayPickerRef.current && !dayPickerRef.current.contains(e.target)) {
        setDayPickerOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [dayPickerOpen]);

  const menuForDay = MESS_DATA[activeMess]?.[activeDay];

  const { meal: currentMeal } = useMemo(() => getCurrentMeal(now), [now]);

  const displayDate = getDateForDayInMessWeek(activeDay, activeMess, now);

  // Where activeDay sits relative to the real calendar today (ignoring time
  // of day — only the calendar date matters here).
  const dayRelation = useMemo(() => {
    const a = new Date(displayDate.getFullYear(), displayDate.getMonth(), displayDate.getDate());
    const b = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (a.getTime() < b.getTime()) return "past";
    if (a.getTime() > b.getTime()) return "future";
    return "today";
  }, [displayDate, now]);

  // Badge meal ("Now Serving" / "Up Next") — only meaningful for today,
  // where it reflects the live clock. Future/past days just scroll to the
  // relevant meal without any badge or highlight styling.
  const badgeMeal = dayRelation === "today" ? currentMeal : null;

  // Which meal card to auto-scroll/center to when the day changes.
  // - Today → whatever's currently being served/up next.
  // - Future day → Breakfast, since nothing has started yet.
  // - Past day → Dinner, the last meal that was served.
  const scrollTargetMeal =
    dayRelation === "today"
      ? currentMeal
      : dayRelation === "future"
      ? MEAL_ORDER[0]
      : MEAL_ORDER[MEAL_ORDER.length - 1];

  const mealStatuses = useMemo(() => {
    const result = {};
    for (const meal of MEAL_ORDER) {
      if (dayRelation === "today") {
        result[meal] = getMealStatus(meal, now);
      } else if (dayRelation === "past") {
        result[meal] = "past";
      } else {
        result[meal] = "upcoming";
      }
    }
    return result;
  }, [dayRelation, now]);

  useEffect(() => {
    const id = setTimeout(() => {
      activeMealRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "center",
      });
    }, 150);
    return () => clearTimeout(id);
  }, [activeDay, activeMess, scrollTargetMeal]);

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="relative z-40 -mx-4 mb-4 border-b border-[var(--color-line)] bg-[var(--color-base)]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        {/* Mess selector — current mess name, tap to switch */}
        <div className="flex items-center gap-2">
          <MessDropdown activeMess={activeMess} onSelect={selectMess} className="flex-1" />
          {activeMess !== defaultMess && <SetDefaultButton onClick={setAsDefault} />}
        </div>

        {/* Weekday selector + diet filter — same row to cut down on vertical scroll */}
        <div className="mt-3 flex items-center gap-2">
          <div ref={dayPickerRef} className="relative min-w-0 flex-1">
            <button
              onClick={() => setDayPickerOpen((open) => !open)}
              className="flex w-full items-center justify-between gap-2 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 transition-colors duration-150 active:scale-[0.98]"
              aria-haspopup="listbox"
              aria-expanded={dayPickerOpen}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <CalendarDays size={17} className="shrink-0 text-[var(--color-accent)]" strokeWidth={2} />
                <span className="min-w-0 truncate font-[family-name:var(--font-display)] text-[14px] font-semibold tracking-tight text-[var(--color-ink)]">
                  {formatShortDateHeading(displayDate)}
                </span>
              </span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-[var(--color-muted)] transition-transform duration-200 ${
                  dayPickerOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {dayPickerOpen && (
              <div
                role="listbox"
                className="absolute left-0 right-0 top-full z-40 mt-1.5 max-h-[60vh] overflow-y-auto rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-1 shadow-lg"
              >
                {dayOrder.map((day) => {
                  const isActive = day === activeDay;
                  const isTodayOption = day === todayInWeek;
                  const date = getDateForDayInMessWeek(day, activeMess, now);
                  return (
                    <button
                      key={day}
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveDay(day);
                        setDayPickerOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-[14px] transition-colors duration-150 ${
                        isActive
                          ? "bg-[var(--color-surface-2)] text-[var(--color-ink)]"
                          : "text-[var(--color-ink-soft)]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-medium">{day}</span>
                        {isTodayOption && (
                          <span className="rounded-full bg-[var(--color-accent-soft)] px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                            Today
                          </span>
                        )}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted)]">
                        {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <FilterBar value={filter} onChange={setFilter} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)_220px] lg:items-start lg:gap-8 lg:py-0">
        {/* Left sidebar — mess selector */}
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <MessSelector
            activeMess={activeMess}
            defaultMess={defaultMess}
            onSelect={selectMess}
            onSetDefault={setAsDefault}
            className="block"
          />
        </aside>

        {/* Center — the menu */}
        <main>
          <div className="hidden lg:sticky lg:top-14 lg:z-20 lg:mb-5 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:bg-[var(--color-base)]/95 lg:py-3 lg:backdrop-blur">
            <div className="flex items-center gap-2.5">
              <CalendarDays size={17} className="text-[var(--color-accent)]" strokeWidth={2} />
              <h1 className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight text-[var(--color-ink)] sm:text-[21px]">
                {formatDateHeading(displayDate)}
              </h1>
            </div>
            <FilterBar value={filter} onChange={setFilter} />
          </div>

          <MenuNotUpdatedBanner messName={activeMess} />

          <div className="menu-scroll">
            {menuForDay ? (
              <MealSection
                menuForDay={menuForDay}
                mealStatuses={mealStatuses}
                filter={filter}
                activeMealRef={activeMealRef}
                currentMeal={badgeMeal}
                scrollTargetMeal={scrollTargetMeal}
                compact
              />
            ) : (
              <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-8 text-center text-[13px] text-[var(--color-muted)]">
                No menu available for this selection.
              </div>
            )}
          </div>

          {/* Weekly Menu — small button below the menu, in normal flow */}
          <NavLink
            to="/weekly"
            className="mt-8 mb-4 inline-flex items-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-4.5 py-2.5 text-[13px] font-medium text-[var(--color-accent)] transition-colors duration-150 active:scale-[0.98] active:bg-[var(--color-accent-soft)] lg:hidden"
          >
            <LayoutGrid size={15} strokeWidth={2} />
            View Full Week Menu
          </NavLink>
        </main>

        {/* Right sidebar — day selector */}
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <DaySelector
            days={dayOrder}
            activeDay={activeDay}
            onSelect={setActiveDay}
            messName={activeMess}
            className="block"
          />
        </aside>
      </div>
      </div>
    </>
  );
}
