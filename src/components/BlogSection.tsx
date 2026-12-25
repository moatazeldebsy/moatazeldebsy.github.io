import { useState, useMemo } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ExternalLink, ArrowRight, Filter, BookOpen } from "lucide-react";
import NewsletterSignup from "./NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";

const TAG_MAP: Record<string, string> = {
  "Engineering Leadership": "Leadership",
  "Quality Management": "Leadership",
  "Test Automation": "Testing",
  "Mobile Testing": "Testing",
  "Visual Testing": "Testing",
  "Cloud Testing": "Testing",
  "Code Quality": "Tech",
  "Mobile DevOps": "DevOps",
  "Mobile CI/CD": "DevOps",
  "Platform Engineering": "Platform",
  "Incident Management": "DevOps",
  "Cloud Computing": "Cloud",
  "AWS": "Cloud",
};

const ALL_TAGS = ["All", "Leadership", "Testing", "Tech", "DevOps", "Platform", "Cloud"] as const;

type Article = {
  title: string;
  description: string;
  url: string;
  platform: string;
  category: string;
  date: string;
  featured?: boolean;
};

const articles: Article[] = [
  {
    title: "When Systems Break: It's Not Just an Incident, It's a Business Impact",
    description:
      "A payment outage goes unnoticed for about five hours. What it teaches about the incident lifecycle, prevention, and metrics such as MTTD, MTTA and MTTR.",
    url: "https://www.linkedin.com/pulse/when-systems-break-its-just-incident-business-impact-moataz-eldebsy-clrvf",
    platform: "LinkedIn",
    category: "Incident Management",
    date: "Nov 2026",
    featured: true,
  },
  {
    title: "Platform Engineering: The Hidden Trap",
    description:
      "Platform engineering promises to make everyone's life easier. It often does the opposite — exploring the hidden challenges and traps of building internal platforms.",
    url: "https://www.linkedin.com/pulse/platform-engineering-hidden-trap-moataz-eldebsy-d4b1f",
    platform: "LinkedIn",
    category: "Platform Engineering",
    date: "Mar 2026",
    featured: true,
  },
  {
    title: "Engineering Management is an Iceberg: A Personal Insight",
    description:
      "What lies beneath the surface of engineering management — the hidden challenges, trade-offs, and personal growth that define the role beyond what's visible.",
    url: "https://www.linkedin.com/pulse/engineering-management-iceberg-personal-insight-moataz-nabil-rkedf/",
    platform: "LinkedIn",
    category: "Engineering Leadership",
    date: "Feb 2026",
    featured: true,
  },
  {
    title: "Platform Engineering with AWS: What You Need to Know",
    description:
      "A deep dive into how AWS services support platform engineering practices, from infrastructure automation to developer self-service.",
    url: "https://dev.to/aws-builders/platform-engineering-with-aws-what-you-need-to-know-23b8",
    platform: "Dev.to",
    category: "Platform Engineering",
    date: "Mar 2025",
    featured: true,
  },
  {
    title: "Optimizing Test Automation at Scale: Important Metrics and Calculating ROI",
    description:
      "To effectively manage test automation, Quality Managers need to establish KPIs that measure the efficiency and effectiveness of automation efforts.",
    url: "https://moatazeldebsy.medium.com/optimizing-test-automation-at-scale-important-metrics-and-calculating-roi-553c2ff66edb",
    platform: "Medium",
    category: "Test Automation",
    date: "Dec 2023",
    featured: true,
  },
  {
    title: "Elevating Code Quality: The Power of Static Code Analysis in Modern Software Development",
    description:
      "At Aviv, we are committed to delivering exceptional applications by ensuring a shared responsibility for quality.",
    url: "https://moatazeldebsy.medium.com/elevating-code-quality-the-power-of-static-code-analysis-in-modern-software-development-e0316e303afb",
    platform: "Medium",
    category: "Code Quality",
    date: "Oct 2023",
    featured: true,
  },
  {
    title: "The Role of Automation in Mobile Continuous Testing Q&As",
    description:
      "Answers to questions received at TAU Conference 2023 about the role of automation in Mobile Continuous Testing.",
    url: "https://applitools.com/blog/the-role-of-automation-in-mobile-continuous-testing-qas/",
    platform: "Applitools",
    category: "Mobile Testing",
    date: "Apr 2023",
  },
  {
    title: "Test Automation Framework: Build vs. Use vs. Buy",
    description:
      "A guide to help you choose a solution for your team to start with test automation — should you build, use open source, or buy commercial?",
    url: "https://applitools.com/blog/test-automation-framework-build-vs-use-vs-buy/",
    platform: "Applitools",
    category: "Test Automation",
    date: "Dec 2021",
  },
  {
    title: "Getting Started with Visual UI Testing for Android Apps with Applitools and Bitrise",
    description:
      "A hands-on guide for getting started with visual UI testing for mobile apps with Applitools and Bitrise.",
    url: "https://applitools.com/blog/getting-started-visual-ui-testing-android-apps-applitools-bitrise/",
    platform: "Applitools",
    category: "Visual Testing",
    date: "Sep 2021",
  },
  {
    title: "Unveiling my first book: Mobile DevOps Playbook",
    description:
      "Your handbook for faster, high-quality mobile app delivery — innovative methods for high-quality applications at speed.",
    url: "https://moatazeldebsy.medium.com/unveiling-my-first-book-mobile-devops-playbook-your-handbook-for-faster-high-quality-mobile-app-19affc21ebfa",
    platform: "Medium",
    category: "Mobile DevOps",
    date: "Apr 2023",
  },
  {
    title: "The Key Responsibilities of a Software Quality Manager",
    description:
      "Ensuring high-quality software development — the essential responsibilities, strategies, and mindset for quality leadership.",
    url: "https://dev.to/moataznabil/the-key-responsibilities-of-a-software-quality-manager-ensuring-high-quality-software-development-3a9f",
    platform: "Dev.to",
    category: "Quality Management",
    date: "Aug 2023",
  },
  {
    title: "Cloud Test Automation on AWS: The Role of QA Engineers",
    description:
      "How QA engineers can leverage AWS cloud services to build scalable, reliable test automation infrastructure.",
    url: "https://dev.to/aws-builders/cloud-test-automation-on-aws-the-role-of-qa-engineers-4j23",
    platform: "Dev.to",
    category: "Cloud Testing",
    date: "Jun 2023",
  },
  {
    title: "Getting Started with AWS Device Farm and Selenium WebDriver",
    description:
      "A practical guide to running Selenium WebDriver tests on AWS Device Farm for cross-browser testing in the cloud.",
    url: "https://dev.to/aws-builders/getting-started-with-aws-device-farm-and-selenium-webdriver-2nmb",
    platform: "Dev.to",
    category: "AWS",
    date: "Nov 2020",
  },
  {
    title: "Why Software Test Engineers Should Know About Cloud Computing",
    description:
      "Exploring why cloud computing knowledge is becoming essential for modern test engineers and QA professionals.",
    url: "https://dev.to/aws-builders/why-software-test-engineers-should-know-about-cloud-computing-1d0n",
    platform: "Dev.to",
    category: "Cloud Computing",
    date: "Nov 2020",
  },
  {
    title: "Beyond the Basics: An In-Depth Look at Bitrise Pipelines",
    description:
      "A hands-on guide to using Bitrise Pipelines to speed up your mobile CI/CD Workflows.",
    url: "https://bitrise.io/blog/post/beyond-the-basics-an-in-depth-look-at-bitrise-pipelines",
    platform: "Bitrise",
    category: "Mobile CI/CD",
    date: "2024",
  },
  {
    title: "Transitioning Your Mobile Apps from Intel to Apple Silicon",
    description:
      "A step-by-step guide to help you with the required steps to transition your mobile apps from Intel to Apple silicon.",
    url: "https://bitrise.io/blog/post/transitioning-your-mobile-apps-from-intel-to-apple-silicon",
    platform: "Bitrise",
    category: "Mobile DevOps",
    date: "2022",
  },
  {
    title: "How to Set Up UI Tests in Minutes: A Q&A with Bitrise and Maestro",
    description:
      "Answers from the Maestro-Bitrise webinar about UI tests, custom mobile testing, real business use cases, and more.",
    url: "https://bitrise.io/blog/post/how-to-set-up-ui-tests-in-minutes-a-q-a-with-bitrise-and-maestro",
    platform: "Bitrise",
    category: "Mobile Testing",
    date: "2023",
  },
  {
    title: "The State of Mobile App Development in 2022",
    description:
      "The most significant mobile app development takeaways from the year's data in the annual Bitrise report.",
    url: "https://bitrise.io/blog/post/the-state-of-mobile-app-development-in-2022",
    platform: "Bitrise",
    category: "Mobile DevOps",
    date: "2023",
  },
  {
    title: "Generating Rich-Format Test Results with Build Artifacts",
    description:
      "Generate HTML test reports and display them in the Artifacts tabs with Bitrise builds.",
    url: "https://bitrise.io/blog/post/generating-rich-format-test-results-with-build-artifacts",
    platform: "Bitrise",
    category: "Test Automation",
    date: "2023",
  },
  {
    title: "Use Case: Fastlane and Fastlane Match on Bitrise",
    description:
      "Learn how to use fastlane and fastlane Match to manage iOS code signing for multiple apps at scale on Bitrise.",
    url: "https://bitrise.io/blog/post/use-case-fastlane-and-fastlane-match",
    platform: "Bitrise",
    category: "Mobile CI/CD",
    date: "2023",
  },
  {
    title: "Continuous Testing for Mobile Apps at Scale with Sauce Labs and Bitrise",
    description:
      "A hands-on guide to running your mobile automated UI tests with Sauce Labs and Bitrise.",
    url: "https://bitrise.io/blog/post/continuous-testing-for-mobile-apps-at-scale-with-sauce-labs-and-bitrise",
    platform: "Bitrise",
    category: "Mobile Testing",
    date: "2023",
  },
  {
    title: "React Native DevOps: Using CI/CD Pipelines to Deploy React Native Apps",
    description:
      "How to use Bitrise Pipelines to deploy React Native apps — recap from React Day Berlin.",
    url: "https://bitrise.io/blog/post/react-native-devops-using-ci-cd-pipelines-to-deploy-react-native-apps",
    platform: "Bitrise",
    category: "Mobile CI/CD",
    date: "2022",
  },
  {
    title: "Getting Started with Maestro: The New Mobile UI Testing Framework",
    description:
      "How to use the Maestro UI testing framework to write tests and run them locally or on the cloud.",
    url: "https://bitrise.io/blog/post/getting-started-with-maestro-the-new-mobile-ui-testing-framework-from-mobile-dev",
    platform: "Bitrise",
    category: "Mobile Testing",
    date: "2022",
  },
  {
    title: "Getting Started with Appium 2.0: Your Beginner's Guide",
    description:
      "A hands-on guide to get started with Appium 2.0, its new features, and how to install and use it locally or on Bitrise.",
    url: "https://bitrise.io/blog/post/getting-started-with-appium-2-0-your-beginners-guide",
    platform: "Bitrise",
    category: "Mobile Testing",
    date: "2022",
  },
  {
    title: "Top Resources to Level Up Your Flutter Development Skills",
    description:
      "Flutter delivers a native experience with a single codebase — learn how to become a better Flutter developer with these resources.",
    url: "https://bitrise.io/blog/post/top-resources-to-level-up-your-flutter-development-skills",
    platform: "Bitrise",
    category: "Mobile DevOps",
    date: "2022",
  },
];

const platformLinks = [
  { label: "LinkedIn Articles", url: "https://www.linkedin.com/in/moataz-nabil/recent-activity/articles/" },
  { label: "Medium", url: "https://moatazeldebsy.medium.com/" },
  { label: "Dev.to", url: "https://dev.to/moataznabil" },
  { label: "Applitools Blog", url: "https://applitools.com/blog/author/moataznabil/" },
  { label: "Bitrise Blog", url: "https://bitrise.io/blog/author/moataz-nabil" },
];

function FeaturedArticle({ article, isVisible }: { article: Article; isVisible: boolean }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block border-b border-border pb-10 mb-10 ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: "0.2s" }}
    >
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-3">
        Featured · {article.category}
      </span>
      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors leading-tight">
        {article.title}
      </h3>
      <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-4">
        {article.description}
      </p>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">{article.date}</span>
        <span className="text-muted-foreground/40">·</span>
        <span className="text-sm text-muted-foreground">{article.platform}</span>
        <span className="ml-auto text-sm font-medium text-accent flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          Read article <ArrowRight size={14} />
        </span>
      </div>
    </a>
  );
}

function ArticleRow({ article, isVisible, delay }: { article: Article; isVisible: boolean; delay: number }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 py-6 border-b border-border/60 last:border-b-0 hover:bg-accent/5 -mx-4 px-4 rounded-lg transition-colors ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="shrink-0 sm:w-24 sm:pt-0.5">
        <span className="text-xs text-muted-foreground">{article.date}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors leading-snug mb-1">
          {article.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {article.description}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs font-medium text-accent uppercase tracking-wide">{article.category}</span>
          <span className="text-muted-foreground/30">·</span>
          <span className="text-xs text-muted-foreground">{article.platform}</span>
        </div>
      </div>
      <div className="shrink-0 hidden sm:flex items-center self-center">
        <ExternalLink
          size={14}
          className="text-muted-foreground/40 group-hover:text-accent transition-colors"
        />
      </div>
    </a>
  );
}

const INITIAL_COUNT = 6;

export default function BlogSection() {
  const { ref, isVisible } = useScrollReveal();
  const [activeTag, setActiveTag] = useState<string>("All");
  const [showAll, setShowAll] = useState(false);

  const filteredArticles = useMemo(() => {
    if (activeTag === "All") return articles;
    return articles.filter((a) => TAG_MAP[a.category] === activeTag);
  }, [activeTag]);

  const featured = filteredArticles.filter((a) => a.featured);
  const rest = filteredArticles.filter((a) => !a.featured);
  const topFeatured = featured[0];
  const otherArticles = [...featured.slice(1), ...rest];
  const visibleArticles = showAll
    ? otherArticles
    : otherArticles.slice(0, topFeatured ? INITIAL_COUNT - 1 : INITIAL_COUNT);

  return (
    <section id="blog" className="py-24 md:py-32 section-padding bg-section-alt">
      <div className="max-w-2xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className={`inline-flex items-center gap-2 mb-4 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            <BookOpen size={20} className="text-accent" />
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">
              Writing
            </span>
          </div>
          <h2
            className={`text-3xl md:text-4xl font-bold text-foreground mb-3 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            Blog & Thought Leadership
          </h2>
          <p
            className={`text-muted-foreground ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.15s" }}
          >
            Sharing experiences and learnings from my journey in platform engineering,
            engineering leadership, and quality engineering.
          </p>
        </div>

        {/* Tag filters */}
        <div
          className={`flex flex-wrap items-center justify-center gap-2 mb-12 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.18s" }}
        >
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setActiveTag(tag);
                setShowAll(false);
              }}
              className={`text-xs font-medium px-4 py-1.5 rounded-full transition-all duration-200 ${
                activeTag === tag
                  ? "bg-foreground text-background shadow-sm"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Featured (top) post - Substack style hero */}
        {topFeatured && (
          <FeaturedArticle article={topFeatured} isVisible={isVisible} />
        )}

        {/* Article list */}
        <div>
          {visibleArticles.map((article, i) => (
            <ArticleRow
              key={i}
              article={article}
              isVisible={isVisible}
              delay={0.25 + i * 0.05}
            />
          ))}
        </div>

        {!showAll && filteredArticles.length > INITIAL_COUNT && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Show all {filteredArticles.length} articles
            </button>
          </div>
        )}

        {/* Newsletter signup */}
        {SHOW_SUBSTACK_CTA && <NewsletterSignup isVisible={isVisible} />}

        {/* Platform links */}
        <div
          className={`flex flex-wrap items-center justify-center gap-4 mt-14 pt-10 border-t border-border ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.6s" }}
        >
          <span className="text-sm text-muted-foreground">Read more on:</span>
          {platformLinks.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4 decoration-border hover:decoration-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
