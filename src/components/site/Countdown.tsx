import { useEffect, useState } from "react";
import { useHydrated } from "@tanstack/react-router";

import { LAUNCH_DATE } from "@/config/site";
import { getTimeLeft, parseLaunchDate, type TimeLeft } from "@/lib/launch";

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  const launch = parseLaunchDate(LAUNCH_DATE);
  const hydrated = useHydrated();
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    if (!launch) return;
    const tick = () => setLeft(getTimeLeft(launch));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
    // launch is derived from a constant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!launch) {
    return (
      <p className="doc-label mx-auto flex max-w-xs items-center justify-center gap-3 text-balance text-muted-foreground sm:max-w-none">
        <span aria-hidden="true" className="hidden h-px w-8 bg-border sm:block" />
        Episode one: date TBC, sign up to hear first
        <span aria-hidden="true" className="hidden h-px w-8 bg-border sm:block" />
      </p>
    );
  }

  const units: Array<[string, number | null]> = [
    ["Days", hydrated && left ? left.days : null],
    ["Hours", hydrated && left ? left.hours : null],
    ["Min", hydrated && left ? left.minutes : null],
    ["Sec", hydrated && left ? left.seconds : null],
  ];

  return (
    <div
      role="timer"
      aria-label="Time until episode one"
      className="flex items-start justify-center gap-3 sm:gap-6"
    >
      {units.map(([label, value], i) => (
        <div key={label} className="flex items-start gap-3 sm:gap-6">
          <div className="flex min-w-[3.25rem] flex-col items-center sm:min-w-[5rem]">
            <span className="font-display text-5xl font-semibold leading-none tabular-nums text-foreground sm:text-7xl">
              {value === null ? "--" : pad(value)}
            </span>
            <span className="doc-label mt-3 text-muted-foreground">{label}</span>
          </div>
          {i < units.length - 1 ? (
            <span aria-hidden="true" className="font-display text-4xl leading-none text-dusty sm:text-6xl">
              :
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
