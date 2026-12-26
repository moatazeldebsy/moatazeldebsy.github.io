import { FlaskConical } from "lucide-react";
import TrackPage from "@/components/hundred-days/TrackPage";
import { qaPhases, QA_AVAILABLE_DAYS } from "@/data/hundredDaysQaData";

export default function HundredDaysQA() {
  return (
    <TrackPage
      icon={FlaskConical}
      title="Quality Engineering & Test Automation"
      description="A structured, hands-on path from QA foundations to quality leadership — test strategy, UI and API automation, contract testing, mobile, performance, security, accessibility and AI in testing."
      basePath="/100-days/qa"
      phases={qaPhases}
      availableDays={QA_AVAILABLE_DAYS}
    />
  );
}
