import { getGlossary } from "@concepts-run/kit";
import { GlossaryView } from "@concepts-run/kit/ui";

export const metadata = {
  title: "Glossary",
  description: "Find out what goes into an agent run, from the first prompt to the last tool call.",
};

export default function GlossaryPage() {
  return (
    <GlossaryView
      entries={getGlossary("agentic")}
      description={metadata.description}
    />
  );
}
