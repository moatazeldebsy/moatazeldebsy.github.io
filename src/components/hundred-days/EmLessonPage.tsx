import LessonPage from "./LessonPage";
import { emPhases, EM_AVAILABLE_DAYS } from "@/data/hundredDaysEmData";
import { emLessons } from "@/data/emLessons";

export default function EmLessonPage({ day }: { day: number }) {
  return <LessonPage day={day} basePath="/100-days/em" phases={emPhases} lessons={emLessons} availableDays={EM_AVAILABLE_DAYS} />;
}
