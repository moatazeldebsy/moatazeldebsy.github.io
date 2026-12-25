import { qaLessons as foundationLessons, type QaLesson } from "../hundredDaysQaLessons";

const phaseModules = import.meta.glob<Record<string, Record<number, QaLesson>>>("./phase*.ts", { eager: true });

export const qaLessons: Record<number, QaLesson> = Object.assign(
  {},
  foundationLessons,
  ...Object.values(phaseModules).flatMap((m) => Object.values(m)),
);

export type { QaLesson };
