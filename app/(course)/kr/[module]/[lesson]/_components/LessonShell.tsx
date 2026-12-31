"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconButton } from "@/components/IconButton";
import { ExitConfirmModal } from "./ExitConfirmModal";

type Props = {
  moduleSlug: string;
  progressTotal: number;
  progressCurrent: number;
  showProgress?: boolean;
  title?: string;
  children: ReactNode;
};

export function LessonShell({
  moduleSlug,
  progressTotal,
  progressCurrent,
  showProgress = true,
  title = "Lesson",
  children,
}: Props) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const bodyRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Each exercise replaces the last one, and the button that had focus goes
  // with it. Move focus to the new screen so a keyboard or screen reader user
  // carries on from its top instead of from the top of the page.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    bodyRef.current?.focus();
  }, [progressCurrent, showProgress]);

  return (
    <div className="lesson-shell">
      <header className="lesson-shell-top">
        <IconButton
          variant="chrome"
          size="sm"
          onClick={() => setConfirmOpen(true)}
          ariaLabel="Exit lesson"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </svg>
        </IconButton>
        {showProgress && (
          <div
            className="lesson-progress"
            role="progressbar"
            aria-valuenow={progressCurrent}
            aria-valuemin={0}
            aria-valuemax={progressTotal}
            aria-label={`Lesson progress: ${progressCurrent} of ${progressTotal}`}
          >
            {Array.from({ length: progressTotal }, (_, i) => (
              <span
                key={i}
                className={`lesson-progress-dot ${i < progressCurrent ? "done" : i === progressCurrent ? "current" : ""}`}
                aria-hidden="true"
              />
            ))}
          </div>
        )}
        <span className="lesson-shell-spacer" aria-hidden="true" />
      </header>
      <main
        id="content"
        ref={bodyRef}
        tabIndex={-1}
        className="lesson-shell-body"
      >
        <h1 className="sr-only">{title}</h1>
        {children}
      </main>

      <ExitConfirmModal
        moduleSlug={moduleSlug}
        open={confirmOpen}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
