export default function FoodItemBox({ name, type, compact = false }) {
  const isNonVeg =
    type?.toLowerCase().replace(/[\s-]/g, "") === "nonveg";

  return (
    <div
      className={`flex h-9 items-center rounded-md border px-3 text-[13px] font-medium transition-colors duration-150 ${
        isNonVeg
          ? "border-[var(--color-nonveg-border)] bg-[var(--color-nonveg-bg)] text-[var(--color-nonveg-ink)]"
          : "border-[var(--color-line)] bg-[var(--color-surface-2)] text-[var(--color-ink-soft)]"
      }`}
    >
      {name}
    </div>
  );
}