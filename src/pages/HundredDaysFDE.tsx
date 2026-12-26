import { Handshake } from "lucide-react";
import TrackPage from "@/components/hundred-days/TrackPage";
import { fdePhases, FDE_AVAILABLE_DAYS } from "@/data/hundredDaysFdeData";

export default function HundredDaysFDE() {
  return (
    <TrackPage
      icon={Handshake}
      title="Forward Deployed Engineering"
      description="Learn to work next to customers and make software succeed in their world: discovery, scoping, integrations, AI deployments, security, adoption and turning what you learn into product. For engineers who like both code and people."
      basePath="/100-days/fde"
      phases={fdePhases}
      availableDays={FDE_AVAILABLE_DAYS}
    />
  );
}
