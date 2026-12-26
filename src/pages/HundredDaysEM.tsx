import { Users } from "lucide-react";
import TrackPage from "@/components/hundred-days/TrackPage";
import { emPhases, EM_AVAILABLE_DAYS } from "@/data/hundredDaysEmData";

export default function HundredDaysEM() {
  return (
    <TrackPage
      icon={Users}
      title="Engineering Management"
      description="Learn to lead people and deliver through a team: 1:1s, feedback, growth, hiring, planning, technical leadership and change. For new managers, engineers who are thinking about it, and managers who want to go back to the basics."
      basePath="/100-days/em"
      phases={emPhases}
      availableDays={EM_AVAILABLE_DAYS}
    />
  );
}
