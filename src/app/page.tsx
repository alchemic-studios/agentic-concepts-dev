import { CourseProgressBar, QuickCheckCard } from "@concepts-run/kit/ui";
import { AgentLoopSandbox } from "@/components/AgentLoopSandbox";
import { COURSES, INTRO_QUICK_CHECK } from "@/data/curriculum";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-engineering-grid border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)] shadow-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--brand-accent)]"
              />
              <span>agenticconcepts.dev · Part of concepts.run</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Understand how AI agents actually work under the hood.
            </h1>

            <p className="text-lg leading-relaxed text-[var(--ink-secondary)]">
              Strip away the framework hype. Learn tool-use loops, context
              engineering, planning, sandboxing, evals, and multi-agent
              orchestration through interactive browser labs and plain-English
              mental models.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Loop Preview + Quick Check */}
      <section id="sandbox" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AgentLoopSandbox />
          </div>
          <div className="lg:col-span-5">
            <QuickCheckCard question={INTRO_QUICK_CHECK} />
          </div>
        </div>
      </section>

      {/* Curriculum Roadmap */}
      <section
        id="curriculum"
        className="border-t border-[var(--border-subtle)] bg-[var(--surface-subtle)]/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)]">
              Curriculum Roadmap
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Five courses from single-turn tool calls to multi-agent systems
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {COURSES.map((course) => (
              <article
                key={course.id}
                id={course.slug}
                className="flex flex-col justify-between space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-6 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--brand-accent)]">
                      COURSE 0{course.number}
                    </span>
                    <span className="font-mono text-xs text-[var(--ink-muted)]">
                      {course.modules.length} modules
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
                    {course.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {course.summary}
                  </p>

                  <ul className="space-y-1.5 pt-2 text-xs text-[var(--ink-secondary)]">
                    {course.modules.map((mod, idx) => (
                      <li key={mod.id} className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {course.number}.{idx + 1}
                        </span>
                        <span>{mod.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[var(--border-subtle)] pt-4">
                  <CourseProgressBar
                    courseSlug={course.slug}
                    courseTitle={course.title}
                    compact
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
