"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** Starts the film once the page is in place, and stops it when the visitor leaves. */
export function FilmStage({ email, children }: { email: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    import("@/lib/film/engine").then(({ mountFilm }) => {
      if (!gone && root.current) stop = mountFilm(root.current, email);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, [email]);
  return (
    <div className="film" id="top" ref={root}>
      {children}
    </div>
  );
}
