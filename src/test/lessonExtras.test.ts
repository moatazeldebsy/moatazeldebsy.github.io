import { describe, it, expect } from "vitest";
import { platformExtras } from "@/data/platformExtras";
import { qaLessons } from "@/data/qaLessons";

const pages = import.meta.glob<string>("../pages/hundred-days/Day*.tsx", { query: "?raw", import: "default", eager: true });
const days = Array.from({ length: 100 }, (_, i) => i + 1);

describe("templates and free resources", () => {
  it("every Platform page shows its own template and resources", () => {
    for (const day of days) {
      expect(platformExtras[day]?.code.code, `day ${day}`).toBeTruthy();
      expect(platformExtras[day].resources.length, `day ${day}`).toBeGreaterThanOrEqual(2);
      const page = pages[`../pages/hundred-days/Day${day}.tsx`];
      expect(page.split(`<DayExtra day={${day}} />`), `day ${day}`).toHaveLength(2);
    }
  });

  it("every Quality lesson ends with a template and lists no link twice", () => {
    for (const day of days) {
      const { sections, resources } = qaLessons[day];
      expect(sections[sections.length - 1].code?.code, `day ${day}`).toBeTruthy();
      const urls = resources.map((r) => r.url);
      expect(urls.length, `day ${day}`).toBeGreaterThanOrEqual(3);
      expect(new Set(urls).size, `day ${day}`).toBe(urls.length);
    }
  });
});
