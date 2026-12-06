const OPTIONS = [
  { value: "all", label: "All" },
  { value: "veg", label: "Veg" },
  { value: "nonveg", label: "Non-Veg" },
];

export default function FilterBar({ value, onChange, className = "", stretch = false }) {
  return (
    <div
      className={`${stretch ? "flex w-full" : "inline-flex"} items-center rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-1 ${className}`}
      role="tablist"
      aria-label="Filter menu by diet"
    >
      {OPTIONS.map((opt) => {
        const isActive = value === opt.value;
        const isVeg = opt.value === "veg";
        const isNonVeg = opt.value === "nonveg";
        const toneClass = isVeg
          ? "text-[var(--color-veg)] hover:text-[var(--color-veg)]"
          : isNonVeg
          ? "text-[var(--color-nonveg)] hover:text-[var(--color-nonveg)]"
          : "";
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.value)}
            className={`relative rounded-md text-center font-medium transition-colors duration-150 ${
              stretch ? "flex-1 px-3 py-2 text-[13px]" : "px-3.5 py-1.5 text-[12.5px]"
            } ${
              isActive
                ? `bg-[var(--color-surface-2)] ${toneClass || "text-[var(--color-ink)]"}`
                : toneClass || "text-[var(--color-muted)] hover:text-[var(--color-ink-soft)]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
