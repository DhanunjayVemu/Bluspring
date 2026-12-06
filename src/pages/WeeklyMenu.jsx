import { useEffect, useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { NavLink } from "react-router-dom";
import { MESS_DATA } from "../data/messes";
import { useMess } from "../context/MessContext";
import MessSelector from "../components/MessSelector";
import MessDropdown from "../components/MessDropdown";
import SetDefaultButton from "../components/SetDefaultButton";
import MenuNotUpdatedBanner from "../components/MenuNotUpdatedBanner";
import FilterBar from "../components/FilterBar";
import MealCard from "../components/MealCard";
import {
  MEAL_ORDER,
  getDateForDayInMessWeek,
  getDayOrderForMess,
  getEffectiveDayName,
  getTodayDayNameInMessWeek,
} from "../utils/timeUtils";

function filterItems(data, filter) {
  if (filter === "veg") {
    return {
      ...data,
      items: data.items.filter((i) => i.type?.toLowerCase().replace(/[\s-]/g, "") !== "nonveg"),
    };
  }
  return data;
}

export default function WeeklyMenu() {
  const { activeMess, selectMess, defaultMess, setAsDefault } = useMess();
  const [filter, setFilter] = useState("all");
  const dayOrder = useMemo(() => getDayOrderForMess(activeMess), [activeMess]);
  // The day (if any) in this mess's currently displayed week that's
  // genuinely today, by calendar date — used only for the "Today" badge.
  const todayInWeek = getTodayDayNameInMessWeek(activeMess);
  // Which section opens by default: today, or tomorrow once dinner's over —
  // same rule Home.jsx uses, so the two pages agree on what's "current".
  const [openDay, setOpenDay] = useState(() => getEffectiveDayName());

  useEffect(() => {
    setOpenDay((current) => (dayOrder.includes(current) ? current : dayOrder[0]));
  }, [dayOrder]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:py-8">
      <div className="sticky top-0 z-30 -mx-4 mb-4 border-b border-[var(--color-line)] bg-[var(--color-base)]/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        {/* Mess selector — current mess name, tap to switch */}
        <div className="flex items-center gap-2">
          <MessDropdown activeMess={activeMess} onSelect={selectMess} className="flex-1" />
          {activeMess !== defaultMess && <SetDefaultButton onClick={setAsDefault} />}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <h1 className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight text-[var(--color-ink)]">
            Weekly Menu
          </h1>
          <FilterBar value={filter} onChange={setFilter} />
        </div>

        <NavLink
          to="/"
          className="mt-3 inline-flex h-10 w-full items-center justify-center whitespace-nowrap rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] px-4 text-sm font-medium text-[var(--color-ink)] transition-colors duration-150 active:scale-[0.98] active:bg-[var(--color-accent-soft)] active:text-[var(--color-accent)]"
        >
          Today's Menu
        </NavLink>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start lg:gap-8 lg:py-0">
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <MessSelector
            activeMess={activeMess}
            defaultMess={defaultMess}
            onSelect={selectMess}
            onSetDefault={setAsDefault}
            className="block"
          />
        </aside>

        <main>
          <div className="hidden lg:mb-5 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-4">
            <h1 className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight text-[var(--color-ink)] sm:text-[21px]">
              Weekly Menu
            </h1>
            <FilterBar value={filter} onChange={setFilter} />
          </div>

          <MenuNotUpdatedBanner messName={activeMess} />

          <div className="flex flex-col gap-3">
            {dayOrder.map((day) => {
              const isOpen = openDay === day;
              const isToday = day === todayInWeek;
              const date = getDateForDayInMessWeek(day, activeMess);
              const menuForDay = MESS_DATA[activeMess]?.[day];

              return (
                <div
                  key={day}
                  className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]"
                >
                  <button
                    onClick={() => setOpenDay(isOpen ? null : day)}
                    className="flex w-full items-center justify-between px-5 py-3.5 text-left"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-[family-name:var(--font-display)] text-[14.5px] font-semibold text-[var(--color-ink)]">
                        {day}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-[11.5px] text-[var(--color-muted)]">
                        {date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </span>
                      {isToday && (
                        <span className="rounded-full bg-[var(--color-accent-soft)] px-2 py-[2px] text-[10px] font-semibold uppercase tracking-wide text-[var(--color-accent)]">
                          Today
                        </span>
                      )}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-[var(--color-muted)] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--color-line)] px-3 py-3 sm:gap-3 sm:px-5 sm:py-4">
                      {menuForDay ? (
                        MEAL_ORDER.map((mealName) => {
                          const raw = menuForDay[mealName];
                          if (!raw) return null;
                          return (
                            <MealCard
                              key={mealName}
                              mealName={mealName}
                              data={filterItems(raw, filter)}
                              status="upcoming"
                              compact
                              stackTime
                            />
                          );
                        })
                      ) : (
                        <p className="text-[13px] text-[var(--color-muted)]">
                          No menu available.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
