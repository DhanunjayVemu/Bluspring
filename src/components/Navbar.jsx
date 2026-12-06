export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-[var(--color-line)] bg-[var(--color-base)]/90 backdrop-blur supports-backdrop:bg-[var(--color-base)]/75 lg:block">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="/logo.jpg"
            alt="Bluspring logo"
            className="h-7 w-7 shrink-0 rounded-[6px] object-cover"
          />
          <span className="font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-[var(--color-ink)]">
            Bluspring
          </span>
        </div>
      </div>
    </header>
  );
}
