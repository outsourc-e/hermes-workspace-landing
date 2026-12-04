"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// One-time "We've moved to Aurora" card. No tracking and no network call
// beyond the agent images shipped in public/aurora: the only thing stored is
// one localStorage flag so it stays closed.
//
// Hermes Workspace is not shut down: the card says so. Keep that line.
export const AURORA_URL = "https://getaurora.app";
export const AURORA_CARD_STORAGE_KEY = "hermes-workspace-landing-aurora-card";

// Headline: swap `moved` for `meet` on the AURORA_CARD_HEADLINE line below
// for the softer wording.
export const AURORA_CARD_HEADLINES = {
  moved: "We've moved to Aurora",
  meet: "Meet Aurora, what we built next",
} as const;
export const AURORA_CARD_HEADLINE: string = AURORA_CARD_HEADLINES.moved;

// Aurora's own agent faces, from getaurora.app/art (see public/aurora).
const AGENTS = [
  { file: "fox", size: "sm" },
  { file: "owl", size: "md" },
  { file: "aurora", size: "lg" },
  { file: "crystal", size: "md" },
  { file: "phoenix", size: "sm" },
] as const;

function isDismissed(): boolean {
  try {
    return localStorage.getItem(AURORA_CARD_STORAGE_KEY) === "dismissed";
  } catch {
    // Storage blocked: stay quiet rather than show a card on every visit.
    return true;
  }
}

export function AuroraCard() {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const goRef = useRef<HTMLAnchorElement>(null);
  const returnFocusRef = useRef<Element | null>(null);

  useEffect(() => {
    // Read after mount so the static HTML and the first render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(!isDismissed());
  }, []);

  const close = useCallback(() => {
    try {
      localStorage.setItem(AURORA_CARD_STORAGE_KEY, "dismissed");
    } catch {
      // ignore
    }
    setVisible(false);
    const previous = returnFocusRef.current;
    if (previous instanceof HTMLElement && previous.isConnected) {
      previous.focus();
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    returnFocusRef.current = document.activeElement;
    goRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      // Keep Tab inside the card while it is open.
      const items = cardRef.current?.querySelectorAll<HTMLElement>("a, button");
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (!cardRef.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [visible, close]);

  if (!visible) return null;

  return (
    <div
      className="aurora-card-scrim"
      onMouseDown={(event) => {
        // Outside click: only when the press starts on the scrim itself.
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={cardRef}
        className="aurora-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="aurora-card-title"
        aria-describedby="aurora-card-text"
      >
        <button type="button" className="aurora-card-x" onClick={close} aria-label="Close">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
        <div className="aurora-card-band" aria-hidden="true">
          {AGENTS.map((agent) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={agent.file}
              src={`/aurora/${agent.file}.webp`}
              alt=""
              data-size={agent.size}
              width={agent.file === "aurora" ? 192 : 144}
              height={agent.file === "aurora" ? 192 : 144}
              draggable={false}
            />
          ))}
        </div>
        <div className="aurora-card-body">
          <p className="aurora-card-eyebrow">From the maker of Hermes Workspace</p>
          <h2 id="aurora-card-title" className="aurora-card-title">
            {AURORA_CARD_HEADLINE}
          </h2>
          <p id="aurora-card-text" className="aurora-card-text">
            Aurora is what we built next: your AI team, running on your own
            computer. Bring your own agents and harness, and run them as one
            team. <strong>Hermes Workspace stays free and open source.</strong>
          </p>
          <div className="aurora-card-actions">
            <a
              ref={goRef}
              className="aurora-card-go"
              href={AURORA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              Join the waitlist
            </a>
            <button type="button" className="aurora-card-stay" onClick={close}>
              Stay on Hermes Workspace
            </button>
          </div>
          <p className="aurora-card-fine">Private beta on Mac, Windows and iPhone.</p>
        </div>
      </div>
    </div>
  );
}
