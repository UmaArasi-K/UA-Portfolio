"use client";

import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export type Waypoint = { id: string; label: string };

/** Glowing journey bar across the top, plus a waypoint rail on wide screens. */
export function TrailMap({ waypoints }: { waypoints: Waypoint[] }) {
  const progress = useScrollProgress();
  const activeId = useActiveSection(waypoints.map((waypoint) => waypoint.id));

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
        <div className="relative h-full" style={{ width: `${progress * 100}%` }}>
          <div className="h-full bg-accent" />
          <span className="orb absolute -right-1.5 -top-1 h-3.5 w-3.5 rounded-full bg-accent-strong" />
        </div>
      </div>

      <nav aria-label="Journey map" className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
        <ol className="flex flex-col gap-4 border-l border-line pl-4">
          {waypoints.map((waypoint) => {
            const isActive = waypoint.id === activeId;
            return (
              <li key={waypoint.id} className="relative">
                <a
                  href={`#${waypoint.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`block py-1 text-xs uppercase tracking-widest transition-colors ${isActive ? "text-accent" : "text-muted hover:text-ink"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[21px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full ${isActive ? "orb bg-accent" : "bg-line"}`}
                  />
                  {waypoint.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
