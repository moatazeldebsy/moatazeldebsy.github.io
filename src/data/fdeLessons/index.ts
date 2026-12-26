import type { QaLesson } from "../hundredDaysQaLessons";

const phaseModules = import.meta.glob<Record<string, Record<number, QaLesson>>>("./phase*.ts", { eager: true });

export const fdeLessons: Record<number, QaLesson> = Object.assign(
  {},
  ...Object.values(phaseModules).flatMap((m) => Object.values(m)),
);
