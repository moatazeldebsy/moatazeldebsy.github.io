import { qaLessons as foundationLessons, type QaLesson } from "../hundredDaysQaLessons";
import { extras as extras1 } from "./extras1";
import { extras as extras2 } from "./extras2";

const phaseModules = import.meta.glob<Record<string, Record<number, QaLesson>>>("./phase*.ts", { eager: true });

export const qaLessons: Record<number, QaLesson> = Object.assign(
  {},
  foundationLessons,
  ...Object.values(phaseModules).flatMap((m) => Object.values(m)),
);

// Each lesson gets its template or example and more free resources
for (const [day, { heading, body, code, resources }] of Object.entries({ ...extras1, ...extras2 })) {
  const lesson = qaLessons[Number(day)];
  qaLessons[Number(day)] = {
    ...lesson,
    sections: [...lesson.sections, { heading, body, code }],
    resources: [...lesson.resources, ...resources],
  };
}

export type { QaLesson };
