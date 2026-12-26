import type { QaLesson } from "./hundredDaysQaLessons";

/** A ready-to-use template or example, plus free resources, added to an existing lesson. */
export interface LessonExtra {
  heading: string;
  body: string;
  code: { language: string; code: string };
  resources: QaLesson["resources"];
}

/** Short form for writing an extra. */
export const extra = (heading: string, body: string, language: string, code: string, resources: LessonExtra["resources"]): LessonExtra => ({
  heading,
  body,
  code: { language, code },
  resources,
});
