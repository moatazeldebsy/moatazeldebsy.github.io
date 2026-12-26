import type { LessonExtra } from "../lessonExtra";
import { extras as part1 } from "./part1";
import { extras as part2 } from "./part2";

export const platformExtras: Record<number, LessonExtra> = { ...part1, ...part2 };
