import LessonPage from "./LessonPage";
import { qaPhases, QA_AVAILABLE_DAYS } from "@/data/hundredDaysQaData";
import { qaLessons } from "@/data/qaLessons";

export default function QaLessonPage({ day }: { day: number }) {
  return <LessonPage day={day} basePath="/100-days/qa" phases={qaPhases} lessons={qaLessons} availableDays={QA_AVAILABLE_DAYS} />;
}
