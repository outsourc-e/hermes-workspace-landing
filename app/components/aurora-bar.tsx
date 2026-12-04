"use client";

// Dismissible top bar pointing to Aurora. No tracking and no network call:
// the only thing stored is one localStorage flag so it stays dismissed.
// The boot script in app/layout.tsx hides it before paint for people who
// already dismissed it (html[data-aurora-bar='dismissed'] in globals.css).

export const AURORA_BAR_STORAGE_KEY = "hermes-workspace-landing-aurora-bar";

export function AuroraBar() {
  function dismiss() {
    document.documentElement.setAttribute("data-aurora-bar", "dismissed");
    try {
      localStorage.setItem(AURORA_BAR_STORAGE_KEY, "dismissed");
    } catch {
      // Storage blocked: it stays hidden for this page view only.
    }
  }

  return (
    <aside
      aria-label="Meet Aurora"
      className="aurora-bar relative z-50 border-b border-[var(--brand-line)] bg-[var(--brand-soft)]"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-2 md:px-10">
        <p className="min-w-0 flex-1 text-xs leading-relaxed tracking-tight text-[var(--muted-strong)] md:text-center md:text-sm">
          <span className="mr-2 rounded-sm border border-[var(--brand-line)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--brand)]">
            New
          </span>
          From the maker of Hermes Workspace:{" "}
          <strong className="font-semibold text-[var(--foreground)]">Aurora</strong>
          <span className="hidden sm:inline">
            , your AI team running on your own computer
          </span>
          .{" "}
          <a
            href="https://getaurora.app"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap font-medium text-[var(--brand)] underline decoration-[var(--brand-line)] underline-offset-4 transition-colors hover:decoration-[var(--brand)]"
          >
            Join the waitlist →
          </a>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss Aurora announcement"
          className="shrink-0 rounded p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--brand-soft)] hover:text-[var(--foreground)]"
        >
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
