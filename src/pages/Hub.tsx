import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CheatSheetsTab from "@/components/hub/CheatSheetsTab";
import EventsTab from "@/components/hub/EventsTab";
import ToolsTab from "@/components/hub/ToolsTab";
import LearningTab from "@/components/hub/LearningTab";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";

export default function Hub() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <a
            href="mailto:moatazeldebsy@gmail.com?subject=Platform%20Engineering%20Hub%20%E2%80%94%20suggestion"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
          >
            <Mail size={14} />
            Suggest a resource
          </a>
        </div>
      </header>

      <section className="py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Sparkles size={16} />
            For the Platform Engineering Community
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            Platform Engineering Hub
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A curated reference for platform engineers — cheat sheets you can copy, events worth attending, tools worth knowing, and the best learning resources in the ecosystem.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="cheatsheets" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full md:w-auto md:inline-flex mb-8">
              <TabsTrigger value="cheatsheets">Cheat Sheets</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="learning">Learning</TabsTrigger>
            </TabsList>
            <TabsContent value="cheatsheets"><CheatSheetsTab /></TabsContent>
            <TabsContent value="events"><EventsTab /></TabsContent>
            <TabsContent value="tools"><ToolsTab /></TabsContent>
            <TabsContent value="learning"><LearningTab /></TabsContent>
          </Tabs>
        </div>
      </section>

      {SHOW_SUBSTACK_CTA && (
        <section className="py-16 px-4 sm:px-6 bg-section-alt">
          <div className="max-w-3xl mx-auto">
            <NewsletterSignup isVisible={true} />
          </div>
        </section>
      )}

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to homepage
          </Link>
        </div>
      </footer>
    </div>
  );
}
