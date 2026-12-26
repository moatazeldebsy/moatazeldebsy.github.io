import { Sparkles } from "lucide-react";
import TrackPage from "@/components/hundred-days/TrackPage";
import { aiPhases, AI_AVAILABLE_DAYS } from "@/data/hundredDaysAiData";

export default function HundredDaysAI() {
  return (
    <TrackPage
      icon={Sparkles}
      title="AI Engineering"
      description="Build reliable software with AI models: prompts, search over your own data, tools and MCP, agents, evals, security and running it all in production. For developers, QA and platform engineers. No machine learning background needed."
      basePath="/100-days/ai"
      phases={aiPhases}
      availableDays={AI_AVAILABLE_DAYS}
    />
  );
}
