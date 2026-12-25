import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { BookOpen, Mic, ExternalLink, Youtube, CalendarDays, MapPin, Play } from "lucide-react";
import wadMasterclass from "@/assets/wad-masterclass.jpeg";
type FeaturedTalk = {
  title: string;
  venue: string;
  location: string;
  date: string;
  url: string;
  speaker?: string;
  abstract?: string[];
  videoUrl?: string;
};

const featuredTalks: FeaturedTalk[] = [
  {
    title: "Contract Testing with MCP: Building Self-Describing, Self-Testing APIs",
    venue: "WeAreDevelopers World Congress",
    location: "Berlin, Germany",
    date: "2026",
    url: "https://www.wearedevelopers.com/world-congress",
    videoUrl:
      "https://www.wearedevelopers.com/videos/100040-contract-testing-with-mcp-building-self-describing-self-testing-apis",
    speaker: "Moataz Nabil · Engineering Leader, AVIV Group",
    abstract: [
      "Contract testing hasn't evolved—but our systems have.",
      "Today's APIs run in dynamic environments shaped by user context, feature flags, and increasingly, AI-driven behaviour. Yet most teams still rely on static OpenAPI specs, brittle consumer-driven contracts, and manually maintained test suites that quickly drift from reality.",
      "In this talk, you'll discover how the Model Context Protocol (MCP) introduces a new approach: self-describing, self-testing APIs.",
      "By exposing runtime context—schemas, constraints, examples, and real usage scenarios—through MCP, services can automatically generate and maintain their own contract tests. This enables continuous compatibility between providers and consumers, reduces breaking changes, and transforms testing from a manual task into an automated, context-aware system.",
      "We'll walk through a practical architecture showing how MCP fits into an API platform, and demonstrate a working example where an API generates its own contract tests and runs them in CI.",
      "If you build, test, or operate APIs, this session will change how you think about contracts, testing, and quality in distributed systems.",
    ],
  },
  {
    title: "GenAI in Testing: Using GitHub Copilot to Accelerate Quality Without Losing Trust",
    venue: "WeAreDevelopers World Congress",
    location: "Berlin, Germany",
    date: "2026",
    url: "https://github.com/moatazeldebsy/copilot-testing-workshop",
    speaker: "Moataz Nabil · Engineering Leader, AVIV Group",
    abstract: [
      "Generative AI is rapidly changing how developers write code—but its impact on testing and quality engineering is often misunderstood. While tools like GitHub Copilot can dramatically speed up test creation, they can also introduce flaky tests, false confidence, and security risks if used without clear guardrails.",
      "In this hands-on workshop, we'll explore how to use GitHub Copilot effectively and responsibly for testing. Drawing from real-world experience rolling out AI-assisted developer tooling in platform and CI/CD environments, this session focuses on accelerating quality without sacrificing trust.",
      "Participants will learn where GenAI adds real value in testing workflows—and where human judgment is still essential. We'll work through practical examples of using Copilot to generate and refactor unit, API, and integration tests, create test data and mocks, and improve test readability and maintainability. Just as importantly, we'll cover how to review, validate, and govern AI-generated tests so they meet production-quality standards.",
      "The workshop also touches on how AI-assisted testing fits into modern CI/CD pipelines, including quality gates, security considerations, and best practices for team-wide adoption. Attendees will leave with concrete techniques and guardrails they can apply immediately in their own projects.",
    ],
  },
];

const talks = [
  { title: "Scale-up iOS Automated UI Tests", venue: "iOS Conf SG", url: "https://www.youtube.com/watch?v=GhexZke-grA" },
  { title: "The Road to Mobile DevOps for Android", venue: "Android Worldwide", url: "https://www.youtube.com/watch?v=DqvmMi8wKkg" },
  { title: "Parallelize Android UI Tests with Bitrise, Flank and Firebase Test Lab", venue: "Bitrise", url: "https://www.youtube.com/watch?v=_KGaJie0Qbc" },
  { title: "DevSecOps: Injecting Security into Android CI/CD Pipelines", venue: "Android Worldwide", url: "https://www.youtube.com/watch?v=GEjdbcBW-TU" },
  { title: "DevSecOps: Injecting Security Testing into iOS CI/CD Pipelines", venue: "Bitrise", url: "https://www.youtube.com/watch?v=h51vYxmIFAA" },
  { title: "Continuous Testing and Mobile DevOps", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=8IdeUJdx8Xg" },
  { title: "The Road to MobileDevTestOps", venue: "Kobiton Odyssey", url: "https://www.youtube.com/watch?v=ddgwQlL_RBk" },
  { title: "Scale-up Mobile UI Tests", venue: "Google Cloud Budapest", url: "https://www.youtube.com/watch?v=SqYSongXukA" },
  { title: "Testing Strategies for Mobile Apps in 2022", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=46aQXKmF9Z0" },
  { title: "Let Me Tell You a Real Story About Our Mobile CI/CD", venue: "Sauce Labs", url: "https://www.youtube.com/watch?v=OZd12kX2TQk" },
  { title: "From Development to Production: Tips to Optimise Android App Deployments", venue: "Droidcon Italy", url: "https://www.youtube.com/watch?v=KUAwV0ewmGg" },
  { title: "Scale up your Android UI Tests", venue: "TestAutomationTalks", url: "https://www.youtube.com/watch?v=ukVDhVczCO0" },
  { title: "From Development to Production", venue: "Craft Conference", url: "https://www.youtube.com/watch?v=m7p28Hwi28g" },
  { title: "A Nutshell Guide to React Native DevOps", venue: "React Day Berlin", url: "https://gitnation.com/contents/a-nutshell-guide-to-react-native-devops" },
];

const publications = [
  { label: "Book Author", title: "Mobile DevOps Playbook", url: "https://www.packtpub.com/en-us/product/mobile-devops-playbook-9781803242552" },
  { label: "Instructor", title: "4 Courses on Test Automation University", url: "https://testautomationu.applitools.com/instructors/moataz_nabil.html" },
  { label: "Instructor", title: "Selenium WebDriver From Foundation to Framework (Udemy)", url: "https://www.udemy.com/course/selenium-webdriver-from-foundation-to-framework-in-arabic/" },
];


const INITIAL_COUNT = 6;

// Saved YouTube thumbnails, named after the video id.
const thumbnails = import.meta.glob<string>("@/assets/talks/*.webp", { eager: true, import: "default" });
const thumbnailOf = (url: string) => {
  const id = new URL(url).searchParams.get("v");
  return Object.entries(thumbnails).find(([path]) => path.endsWith(`/${id}.webp`))?.[1];
};

function TalkCard({ talk }: { talk: (typeof talks)[0] }) {
  const thumbnail = thumbnailOf(talk.url);
  return (
    <a
      href={talk.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-accent/50 transition-colors"
    >
      <div className="relative aspect-video overflow-hidden bg-hero">
        {thumbnail ? (
          <img src={thumbnail} alt="" width={480} height={270} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-accent/10 text-lg font-bold text-accent">{talk.venue}</div>
        )}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
          <Play size={15} fill="currentColor" aria-hidden="true" />
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-accent mb-1">{talk.venue}</p>
        <p className="text-sm font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">{talk.title}</p>
      </div>
    </a>
  );
}

export default function SpeakingSection() {
  const [showAll, setShowAll] = useState(false);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="speaking" className="py-24 md:py-32 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Thought Leadership
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-16 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Speaking, writing & credentials
        </h2>

        <div className="space-y-16">
          {/* Talks */}
          <div
            className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <Mic size={18} className="text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Conference Talks</h3>
            </div>
            {featuredTalks.length > 0 && (
              <div className="mb-6 grid md:grid-cols-2 gap-6 items-start">
                {featuredTalks.map((talk, i) => (
                  <div
                    key={i}
                    className="group p-4 rounded-xl bg-accent/5 border border-accent/20 hover:border-accent/50 hover:bg-accent/10 transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {talk.videoUrl ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[10px] font-semibold tracking-widest uppercase text-accent">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                          </span>
                          Now Live
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[10px] font-semibold tracking-widest uppercase text-accent">
                          <Mic size={11} />
                          {talk.date} talk
                        </span>
                      )}
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-semibold tracking-wide uppercase text-accent">
                        WeAreDevelopers World Congress
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-foreground/5 border border-border text-[10px] font-semibold tracking-wide uppercase text-foreground/80">
                        Berlin 2026
                      </span>
                    </div>
                    <a
                      href={talk.videoUrl ?? talk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors leading-snug">
                        {talk.title}
                        <ExternalLink size={12} className="inline ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                    </a>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground/80">{talk.venue}</span>
                      <span className="inline-flex items-center gap-1"><MapPin size={11} className="text-accent" />{talk.location}</span>
                      <span className="inline-flex items-center gap-1"><CalendarDays size={11} className="text-accent" />{talk.date}</span>
                    </div>
                    {talk.speaker && (
                      <p className="mt-2 text-xs font-medium text-foreground/90">{talk.speaker}</p>
                    )}
                    {talk.abstract && (
                      <details className="mt-3 text-xs text-muted-foreground leading-relaxed">
                        <summary className="cursor-pointer py-1 font-medium text-accent hover:underline">About this talk</summary>
                        <div className="mt-2 space-y-2">
                          {talk.abstract.map((para, j) => (
                            <p key={j}>{para}</p>
                          ))}
                        </div>
                      </details>
                    )}
                    {talk.videoUrl ? (
                      <a
                        href={talk.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
                      >
                        <Play size={13} />
                        Watch the talk
                        <ExternalLink size={11} />
                      </a>
                    ) : (
                      <a
                        href={talk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-accent transition-colors"
                      >
                        Workshop materials
                        <ExternalLink size={11} className="text-accent" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {(showAll ? talks : talks.slice(0, INITIAL_COUNT)).map((talk) => (
                <li key={talk.url}>
                  <TalkCard talk={talk} />
                </li>
              ))}
            </ul>
            {!showAll && (
              <div className="text-center mb-8">
                <button
                  onClick={() => setShowAll(true)}
                  className="px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
                >
                  Show all {talks.length} talks
                </button>
              </div>
            )}
            <a
              href="https://www.youtube.com/playlist?list=PLTgnULQbEpQDsrNfLGfOTCJ--8ovbmata"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-foreground hover:text-accent transition-colors"
            >
              <Youtube size={14} className="text-red-500" />
              Watch full playlist on YouTube
              <ExternalLink size={11} className="text-accent" />
            </a>
          </div>

          {/* Publications */}
          <div
            className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
            style={{ animationDelay: "0.35s" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <BookOpen size={18} className="text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Publications</h3>
            </div>
            <ul className="grid md:grid-cols-3 gap-6">
              {publications.map((pub, i) => (
                <li key={i}>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block pl-4 border-l-2 border-border hover:border-accent transition-colors"
                  >
                    <p className="text-xs font-medium text-accent uppercase tracking-wide">{pub.label}</p>
                    <p className="text-sm text-foreground mt-0.5 group-hover:text-accent transition-colors">
                      {pub.title}
                      <ExternalLink size={12} className="inline ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
