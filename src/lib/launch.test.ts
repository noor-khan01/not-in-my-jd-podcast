import { describe, expect, it } from "vitest";

import { getTimeLeft, parseLaunchDate, shouldShowWaitlistCount } from "./launch";

describe("waitlist count line", () => {
  it("is hidden while fewer than 25 people have joined", () => {
    expect(shouldShowWaitlistCount(24)).toBe(false);
    expect(shouldShowWaitlistCount(0)).toBe(false);
  });

  it("shows from 25 people upwards", () => {
    expect(shouldShowWaitlistCount(25)).toBe(true);
  });

  it("is hidden when the count is unknown", () => {
    expect(shouldShowWaitlistCount(null)).toBe(false);
  });
});

describe("launch countdown", () => {
  it("is hidden when no launch date is set", () => {
    expect(parseLaunchDate(null)).toBeNull();
  });

  it("counts down days, hours, minutes and seconds", () => {
    const launch = new Date("2026-12-01T00:00:00Z");
    const now = new Date("2026-11-29T22:58:30Z");
    expect(getTimeLeft(launch, now)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 30 });
  });

  it("stops at zero once launch has passed", () => {
    const launch = new Date("2026-12-01T00:00:00Z");
    const now = new Date("2026-12-02T00:00:00Z");
    expect(getTimeLeft(launch, now)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});
