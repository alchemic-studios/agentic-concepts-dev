"use client";

import { useState } from "react";
import { RotateCcw, StepForward, Wrench } from "lucide-react";
import { RuntimeBadge } from "@concepts-run/kit/ui";

interface TraceStep {
  role: "user" | "model" | "tool";
  label: string;
  tokens: number;
  content: string;
}

const HAPPY_PATH: TraceStep[] = [
  {
    role: "user",
    label: "User Goal",
    tokens: 28,
    content: "Check whether tests pass in auth.ts and summarize any failures.",
  },
  {
    role: "model",
    label: "Model → Tool Call",
    tokens: 46,
    content: 'call run_tests({ target: "src/auth.test.ts" })',
  },
  {
    role: "tool",
    label: "Tool Observation",
    tokens: 92,
    content:
      "1 failed, 7 passed — FAIL: token refresh rejects expired clock skew > 30s (auth.ts:84)",
  },
  {
    role: "model",
    label: "Model → Final Answer",
    tokens: 64,
    content:
      "7 of 8 tests passed. The failing test is token refresh clock skew handling at auth.ts:84.",
  },
];

const ERROR_RECOVERY_PATH: TraceStep[] = [
  HAPPY_PATH[0],
  {
    role: "model",
    label: "Model → Tool Call",
    tokens: 42,
    content: 'call run_tests({ target: "auth.test.ts" })',
  },
  {
    role: "tool",
    label: "Tool Error Observation",
    tokens: 54,
    content:
      'Error [ENOENT]: "auth.test.ts" not found. Hint: matching file at "src/auth.test.ts".',
  },
  {
    role: "model",
    label: "Model Self-Corrects",
    tokens: 48,
    content: 'call run_tests({ target: "src/auth.test.ts" })',
  },
  HAPPY_PATH[2],
  HAPPY_PATH[3],
];

const ROLE_STYLES: Record<TraceStep["role"], string> = {
  user: "border-[var(--border-subtle)] bg-[var(--surface-subtle)]",
  model: "border-[var(--brand-accent)]/35 bg-[var(--brand-accent-soft)]",
  tool: "border-amber-500/35 bg-amber-500/10",
};

export function AgentLoopSandbox() {
  const [simulateError, setSimulateError] = useState(false);
  const [stepCount, setStepCount] = useState(1);

  const trace = simulateError ? ERROR_RECOVERY_PATH : HAPPY_PATH;
  const visible = trace.slice(0, stepCount);
  const totalTokens = visible.reduce((sum, item) => sum + item.tokens, 0);
  const done = stepCount >= trace.length;

  const handleToggleScenario = () => {
    setSimulateError((prev) => !prev);
    setStepCount(1);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Wrench
              className="h-4 w-4 text-[var(--brand-accent)]"
              aria-hidden="true"
            />
            <h3 className="text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
              Interactive Lab: Inside the Tool-Use Agent Loop
            </h3>
          </div>
          <p className="text-xs text-[var(--ink-secondary)]">
            Step through each turn and watch how tool observations accumulate in
            the model&apos;s working context.
          </p>
        </div>
        <RuntimeBadge runtime="interactive-react" live />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/60 px-3.5 py-2.5 text-xs">
        <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--ink-primary)]">
          <input
            type="checkbox"
            checked={simulateError}
            onChange={handleToggleScenario}
            className="h-4 w-4 rounded"
          />
          <span>Simulate missing-file tool error</span>
        </label>

        <div className="flex items-center gap-3 font-mono text-[var(--ink-secondary)]">
          <span>
            Turn {stepCount}/{trace.length}
          </span>
          <span>·</span>
          <span>Context: {totalTokens} tokens</span>
        </div>
      </div>

      <ol className="space-y-2.5" aria-live="polite">
        {visible.map((item, idx) => (
          <li
            key={`${item.label}-${idx}`}
            className={`rounded-xl border px-4 py-3 text-xs sm:text-sm ${ROLE_STYLES[item.role]}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                {idx + 1}. {item.label}
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                +{item.tokens} tok
              </span>
            </div>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--ink-primary)]">
              {item.content}
            </p>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={done}
            onClick={() => setStepCount((n) => Math.min(n + 1, trace.length))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--brand-accent)] px-3.5 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{done ? "Loop Finished" : "Step Next Turn"}</span>
          </button>
          <button
            type="button"
            onClick={() => setStepCount(1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <p className="text-xs text-[var(--ink-muted)]">
          {done
            ? "Stop condition met: model returned a final answer without further tool calls."
            : "Every turn re-sends the full accumulated context to the model."}
        </p>
      </div>
    </div>
  );
}
