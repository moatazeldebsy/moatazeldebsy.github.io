import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Github, Star, GitFork, ExternalLink, Pin, Filter, Rocket, ArrowRight } from "lucide-react";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  fork: boolean;
};

const GITHUB_USERNAME = "moatazeldebsy";

const PINNED_REPOS = [
  "backstage-platform-template",
  "claude-metrics-viewer",
  "mobilewright-action",
  "qa-engineering-deep-dive",
  "test-shop",
  "test-automation-practices",
  "Appium-Server-GitHub-Action",
];

// Not projects: the GitHub profile README and this website.
const HIDDEN_REPOS = ["moatazeldebsy", "moatazeldebsy.github.io"];

const languageColors: Record<string, string> = {
  JavaScript: "bg-yellow-400",
  TypeScript: "bg-blue-500",
  Python: "bg-green-500",
  Java: "bg-orange-500",
  Kotlin: "bg-purple-500",
  Swift: "bg-orange-400",
  Ruby: "bg-red-500",
  Go: "bg-cyan-500",
  Dart: "bg-sky-400",
  Shell: "bg-emerald-500",
  Dockerfile: "bg-sky-600",
};

export default function GitHubProjectsSection() {
  const { ref, isVisible } = useScrollReveal();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  useEffect(() => {
    const load = async (url: string) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url} answered ${res.status}`);
      const data: Repo[] = await res.json();
      // GitHub returns the most recently updated first; keep that order.
      setRepos(data.filter((r) => !r.fork && !HIDDEN_REPOS.includes(r.name)));
    };

    load(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=owner&sort=pushed`)
      // GitHub limits requests per visitor; use the copy saved at the last publish.
      .catch(() => load("/repos.json"))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Extract unique languages and top topics for filters
  const filters = useMemo(() => {
    const languages = new Set<string>();
    const topics = new Set<string>();
    repos.forEach((r) => {
      if (r.language) languages.add(r.language);
      r.topics?.forEach((t) => topics.add(t));
    });
    // Combine: "All", languages, then top topics
    const langArr = Array.from(languages).sort();
    const topicArr = Array.from(topics).sort().slice(0, 8);
    return { languages: langArr, topics: topicArr };
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (activeFilter === "all") return repos.slice(0, 12);
    if (activeFilter === "pinned")
      return repos.filter((r) => PINNED_REPOS.includes(r.name));
    // Check if filter matches a language or topic
    return repos.filter(
      (r) =>
        r.language === activeFilter ||
        r.topics?.includes(activeFilter)
    ).slice(0, 12);
  }, [repos, activeFilter]);

  const allFilters = useMemo(() => {
    const items: { label: string; value: string }[] = [
      { label: "All", value: "all" },
      { label: "📌 Pinned", value: "pinned" },
    ];
    filters.languages.forEach((l) => items.push({ label: l, value: l }));
    filters.topics.slice(0, 5).forEach((t) =>
      items.push({ label: `#${t}`, value: t })
    );
    return items;
  }, [filters]);

  return (
    <section id="projects" className="py-12 md:py-16 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Open Source
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          GitHub Projects
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-10 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          A selection of my open-source repositories — tools, frameworks, and
          resources for the developer community.
        </p>

        {/* Project in Progress */}
        <div
          className={`mb-8 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
          style={{ animationDelay: "0.18s" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Rocket size={18} className="text-accent" />
            <h3 className="font-semibold text-foreground">Project in Progress</h3>
          </div>
          <div className="rounded-xl border border-accent/30 bg-card p-6 ring-1 ring-accent/10">
            <div className="flex items-start justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                In Progress
              </span>
            </div>
            <h4 className="text-lg font-bold text-foreground mb-2">backstage-platform-template — Internal Developer Platform</h4>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              A production-ready, open-source IDP template. Backstage portal, a golden-path Helm chart,
              <strong className="text-foreground"> 60 software templates</strong> (services, QA suites, mobile, AI/ML and infrastructure),
              an AI/ML stack (KAgent, MLflow, Langfuse and 8 MCP servers), Prometheus + Grafana observability,
              and AWS EKS via Terraform — running locally on Kind in minutes. MIT-licensed and template-ready.
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {["Backstage", "Helm", "Terraform", "EKS", "ArgoCD", "Prometheus", "MLflow", "GitOps"].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/platform"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
              >
                Explore the platform <ArrowRight size={12} />
              </Link>
              <a
                href="https://github.com/moatazeldebsy/backstage-platform-template"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border border-border text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                <Github size={12} /> View on GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Filters */}
        {!loading && allFilters.length > 2 && (
          <div
            className={`flex flex-wrap items-center gap-2 mb-10 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.18s" }}
          >
            <Filter size={14} className="text-muted-foreground mr-1" />
            {allFilters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                  activeFilter === f.value
                    ? "bg-accent text-accent-foreground border-accent shadow-sm"
                    : "bg-card text-muted-foreground border-border hover:border-accent/40 hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="h-44 rounded-xl bg-muted animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRepos.map((repo, i) => {
              const isPinned = PINNED_REPOS.includes(repo.name);
              return (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group block rounded-xl border p-6 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 ${
                    isPinned
                      ? "border-accent/30 bg-card ring-1 ring-accent/10 hover:border-accent"
                      : "border-border bg-card hover:border-accent/50"
                  } ${isVisible ? "animate-fade-up" : "opacity-0"}`}
                  style={{ animationDelay: `${0.2 + i * 0.06}s` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Github
                        size={20}
                        className="text-muted-foreground group-hover:text-accent transition-colors"
                      />
                      {isPinned && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/10 text-accent">
                          <Pin size={10} /> Pinned
                        </span>
                      )}
                    </div>
                    <ExternalLink
                      size={14}
                      className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>

                  <h3 className="font-semibold text-foreground mb-1.5 group-hover:text-accent transition-colors truncate">
                    {repo.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-4 min-h-[2.5rem]">
                    {repo.description || "No description provided."}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            languageColors[repo.language] ||
                            "bg-muted-foreground"
                          }`}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && filteredRepos.length === 0 && (
          <div className="text-center py-12 text-muted-foreground text-sm">
            {repos.length === 0
              ? "The projects can't be loaded right now. You can see them all on GitHub."
              : "No repositories found for this filter."}
          </div>
        )}

        {/* View all link */}
        <div
          className={`mt-10 text-center ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.7s" }}
        >
          <a
            href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4 decoration-border hover:decoration-accent"
          >
            <Github size={16} />
            View all repositories on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
