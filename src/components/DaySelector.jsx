import { getDateForDayInMessWeek, getTodayDayNameInMessWeek } from "../utils/timeUtils";

const SHORT = {
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
  Sunday: "Sun",
};

export default function DaySelector({
  days,
  activeDay,
  onSelect,
  messName,
  className = "",
}) {
  const todayInWeek = getTodayDayNameInMessWeek(messName);

  return (
    <div className={className}>
      <p className="mb-3 px-1 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-muted)]">
        This Week
      </p>
      <div className="flex flex-col gap-0.5">
        {days.map((day) => {
          const isActive = day === activeDay;
          const isToday = day === todayInWeek;
          const date = getDateForDayInMessWeek(day, messName);
          const dateNum = String(date.getDate()).padStart(2, "0");

          return (
            <button
              key={day}
              onClick={() => onSelect(day)}
              className={`group relative flex items-center justify-between rounded-md px-3 py-2 text-[13px] transition-colors duration-150 ${
                isActive
                  ? "bg-[var(--color-surface-2)] text-[var(--color-ink)]"
                  : "text-[var(--color-ink-soft)] hover:bg-[var(--color-surface)]"
              }`}
            >
              <span
                className={`absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full transition-colors duration-150 ${
                  isActive ? "bg-[var(--color-accent)]" : "bg-transparent"
                }`}
              />
              <span className="flex items-center gap-2">
                <span className="font-medium">{SHORT[day]}</span>
                {isToday && (
                  <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
                )}
              </span>
              <span className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--color-muted)]">
                {dateNum}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
