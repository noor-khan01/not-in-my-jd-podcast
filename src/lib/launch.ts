import { WAITLIST_COUNT_THRESHOLD } from "@/config/site";

export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

/** Parses the launch date; returns null when unset or invalid (countdown hidden). */
export function parseLaunchDate(value: string | null): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Time remaining until launch, clamped at zero. */
export function getTimeLeft(launch: Date, now: Date = new Date()): TimeLeft {
  const diff = Math.max(0, launch.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

/** The "Join N others" line is only shown with a real count at or above the threshold. */
export function shouldShowWaitlistCount(count: number | null | undefined): boolean {
  return typeof count === "number" && count >= WAITLIST_COUNT_THRESHOLD;
}
