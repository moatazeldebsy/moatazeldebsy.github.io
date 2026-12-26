import { describe, it, expect } from "vitest";
import { aiLessons } from "@/data/aiLessons";
import { emLessons } from "@/data/emLessons";
import { fdeLessons } from "@/data/fdeLessons";
import { aiPhases, AI_AVAILABLE_DAYS } from "@/data/hundredDaysAiData";
import { emPhases, EM_AVAILABLE_DAYS } from "@/data/hundredDaysEmData";
import { fdePhases, FDE_AVAILABLE_DAYS } from "@/data/hundredDaysFdeData";

describe.each([
  { track: "AI", phases: aiPhases, lessons: aiLessons, available: AI_AVAILABLE_DAYS },
  { track: "FDE", phases: fdePhases, lessons: fdeLessons, available: FDE_AVAILABLE_DAYS },
  { track: "EM", phases: emPhases, lessons: emLessons, available: EM_AVAILABLE_DAYS },
])("$track track", ({ phases, lessons, available }) => {
  it("outlines days 1-100 in order, ten per phase", () => {
    expect(phases.map((p) => p.days.length)).toEqual(Array(10).fill(10));
    expect(phases.flatMap((p) => p.days.map((d) => d.day))).toEqual(Array.from({ length: 100 }, (_, i) => i + 1));
  });
  it("has a full lesson for exactly the published days", () => {
    expect(Object.keys(lessons).map(Number)).toEqual(available);
    for (const d of available) {
      expect(lessons[d].sections.length, `day ${d}`).toBeGreaterThanOrEqual(3);
      expect(lessons[d].resources.length, `day ${d}`).toBeGreaterThanOrEqual(1);
      expect(lessons[d].action.length, `day ${d}`).toBeGreaterThan(0);
    }
  });
});
