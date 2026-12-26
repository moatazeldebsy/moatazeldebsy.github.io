import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, CheckCircle } from "lucide-react";
import CodeBlock from "@/components/hub/CodeBlock";
import type { Phase } from "@/data/hundredDaysData";
import type { QaLesson } from "@/data/hundredDaysQaLessons";

interface LessonPageProps {
  day: number;
  basePath: string;
  phases: Phase[];
  lessons: Record<number, QaLesson>;
  availableDays: number[];
}

/** One lesson of the Quality or AI Engineering track. */
export default function LessonPage({ day, basePath, phases, lessons, availableDays }: LessonPageProps) {
  const phase = phases.find((p) => p.days.some((d) => d.day === day))!;
  const meta = phase.days.find((d) => d.day === day)!;
  const lesson = lessons[day];
  const hasNext = availableDays.includes(day + 1);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to={basePath} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day {day} / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <span className="text-sm font-medium text-accent">Phase {phase.number} · {phase.title}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">{meta.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">{lesson.intro}</p>

          <div className="space-y-8">
            {lesson.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-xl font-semibold text-foreground mb-3">{s.heading}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                {s.points && (
                  <ul className="mt-3 space-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle size={14} className="text-accent shrink-0 mt-0.5" /> {p}
                      </li>
                    ))}
                  </ul>
                )}
                {s.code && (
                  <div className="mt-4">
                    <CodeBlock code={s.code.code} language={s.code.language} />
                  </div>
                )}
              </section>
            ))}

            {meta.tools && (
              <section>
                <h2 className="text-xl font-semibold text-foreground mb-3">Tools</h2>
                <div className="flex flex-wrap gap-2">
                  {meta.tools.map((t) => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{t}</span>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Resources</h2>
              <ul className="space-y-2">
                {lesson.resources.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
                      <ExternalLink size={14} /> {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{lesson.action}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            {day > 1 ? (
              <Link to={`${basePath}/day/${day - 1}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft size={16} /> Day {day - 1}
              </Link>
            ) : <span />}
            {hasNext ? (
              <Link to={`${basePath}/day/${day + 1}`} className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                Day {day + 1} <ArrowRight size={16} />
              </Link>
            ) : (
              <Link to={day === 100 ? "/100-days" : basePath} className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                {day === 100 ? "You've completed the track" : "See what comes next"} <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </article>

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
