import LessonPage from "./LessonPage";
import { aiPhases, AI_AVAILABLE_DAYS } from "@/data/hundredDaysAiData";
import { aiLessons } from "@/data/aiLessons";

export default function AiLessonPage({ day }: { day: number }) {
  return <LessonPage day={day} basePath="/100-days/ai" phases={aiPhases} lessons={aiLessons} availableDays={AI_AVAILABLE_DAYS} />;
}
