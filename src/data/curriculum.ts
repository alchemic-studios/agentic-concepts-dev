import type {
  CurriculumCourseSummary,
  QuickCheckQuestion,
} from "@concepts-run/kit";

export const COURSES: readonly CurriculumCourseSummary[] = [
  {
    id: "course-1",
    number: 1,
    slug: "agent-loop-and-tools",
    title: "The Agent Loop & Tool Use",
    shortTitle: "Agent Loop & Tools",
    summary:
      "How a stateless LLM becomes a stateful problem-solver: structured tool schemas, observation loops, error recovery, and stopping criteria.",
    modules: [
      {
        id: "ac-1-1",
        slug: "anatomy-of-an-agent-loop",
        title: "Anatomy of an Agent Loop",
        estimatedMinutes: 12,
      },
      {
        id: "ac-1-2",
        slug: "tool-schemas-and-dispatch",
        title: "Tool Schemas, Validation & Dispatch",
        estimatedMinutes: 15,
      },
      {
        id: "ac-1-3",
        slug: "error-recovery-and-stopping",
        title: "Tool Error Recovery & Stopping Guards",
        estimatedMinutes: 15,
      },
    ],
  },
  {
    id: "course-2",
    number: 2,
    slug: "context-engineering-and-memory",
    title: "Context Engineering & Memory",
    shortTitle: "Context & Memory",
    summary:
      "Treat the context window like working RAM: prompt budgets, tool-output pruning, compaction, and episodic vs. semantic memory.",
    modules: [
      {
        id: "ac-2-1",
        slug: "context-as-working-memory",
        title: "Context as Working Memory",
        estimatedMinutes: 14,
      },
      {
        id: "ac-2-2",
        slug: "compaction-and-summarization",
        title: "Compaction, Truncation & Caching",
        estimatedMinutes: 16,
      },
      {
        id: "ac-2-3",
        slug: "retrieval-and-long-term-memory",
        title: "Retrieval & Long-Term Memory Stores",
        estimatedMinutes: 18,
      },
    ],
  },
  {
    id: "course-3",
    number: 3,
    slug: "planning-and-control-flow",
    title: "Planning, Verification & Control Flow",
    shortTitle: "Planning & Control",
    summary:
      "When to use deterministic workflows vs. open-ended loops, task decomposition, self-verification, and human-in-the-loop checkpoints.",
    modules: [
      {
        id: "ac-3-1",
        slug: "workflows-vs-agents",
        title: "Workflows vs. Autonomous Agents",
        estimatedMinutes: 12,
      },
      {
        id: "ac-3-2",
        slug: "decomposition-and-verification",
        title: "Task Decomposition & Verifier Loops",
        estimatedMinutes: 16,
      },
    ],
  },
  {
    id: "course-4",
    number: 4,
    slug: "sandboxes-guardrails-and-evals",
    title: "Sandboxes, Guardrails & Evals",
    shortTitle: "Safety & Evals",
    summary:
      "Isolating tool execution, least-privilege permissions, prompt-injection defense, and trajectory-level evaluation harnesses.",
    modules: [
      {
        id: "ac-4-1",
        slug: "least-privilege-sandboxing",
        title: "Least-Privilege Sandboxing",
        estimatedMinutes: 15,
      },
      {
        id: "ac-4-2",
        slug: "trajectory-evals-and-graders",
        title: "Trajectory Evals & Automated Graders",
        estimatedMinutes: 18,
      },
    ],
  },
  {
    id: "course-5",
    number: 5,
    slug: "multi-agent-orchestration",
    title: "Multi-Agent Orchestration",
    shortTitle: "Multi-Agent Systems",
    summary:
      "Subagent delegation, isolated context windows, parallel fan-out/fan-in pipelines, and shared-workspace coordination.",
    modules: [
      {
        id: "ac-5-1",
        slug: "subagents-and-context-isolation",
        title: "Subagents & Context Isolation",
        estimatedMinutes: 14,
      },
      {
        id: "ac-5-2",
        slug: "fan-out-pipelines-and-handovers",
        title: "Parallel Fan-Out & Handoff Contracts",
        estimatedMinutes: 16,
      },
    ],
  },
];

export const INTRO_QUICK_CHECK: QuickCheckQuestion = {
  id: "ac-intro-loop",
  question:
    "Why does a well-designed tool-calling agent return structured error messages back to the model instead of immediately crashing the loop?",
  options: [
    "Because LLMs cannot parse JSON unless an error occurs first",
    "Because the error becomes an observation in context, letting the model repair arguments or try an alternate tool",
    "Because retrying the exact same tool call always succeeds on the second attempt",
  ],
  correctIndex: 1,
  explanation:
    "In an agent loop, tool outputs — including structured errors — are fed back as observations. A clear error message (e.g., invalid path or missing parameter) lets the model self-correct on the next turn, while a step-limit guard prevents infinite retries.",
};
