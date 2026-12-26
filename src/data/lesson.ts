import type { QaLesson } from "./hundredDaysQaLessons";

type Code = { language: string; code: string };
type Section = [heading: string, body: string, points?: string[], code?: Code];
type Resource = QaLesson["resources"][number];

/** Short form for writing a lesson. */
export const lesson = (intro: string, sections: Section[], resources: Resource[], action: string): QaLesson => ({
  intro,
  sections: sections.map(([heading, body, points, code]) => ({
    heading,
    body,
    ...(points?.length ? { points } : {}),
    ...(code ? { code } : {}),
  })),
  resources,
  action,
});

export const code = (language: string, code: string): Code => ({ language, code });
