import { describe, it, expect } from "vitest";
import { qaLessons } from "@/data/qaLessons";
import { QA_AVAILABLE_DAYS } from "@/data/hundredDaysQaData";

describe("QA track lessons", () => {
  it("publishes all 100 days", () => {
    expect(QA_AVAILABLE_DAYS).toHaveLength(100);
  });
  it("has a full lesson for every day 1-100", () => {
    for (let d = 1; d <= 100; d++) {
      const l = qaLessons[d];
      expect(l, `day ${d}`).toBeDefined();
      expect(l.sections.length, `day ${d}`).toBeGreaterThanOrEqual(3);
      expect(l.resources.length, `day ${d}`).toBeGreaterThanOrEqual(1);
      expect(l.action.length, `day ${d}`).toBeGreaterThan(0);
    }
  });
});
