import LessonPage from "./LessonPage";
import { fdePhases, FDE_AVAILABLE_DAYS } from "@/data/hundredDaysFdeData";
import { fdeLessons } from "@/data/fdeLessons";

export default function FdeLessonPage({ day }: { day: number }) {
  return <LessonPage day={day} basePath="/100-days/fde" phases={fdePhases} lessons={fdeLessons} availableDays={FDE_AVAILABLE_DAYS} />;
}
