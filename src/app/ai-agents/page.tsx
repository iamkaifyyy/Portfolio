import type { Metadata } from "next";
import { buildAgentMarkdown, SITE_URL, profile } from "@/lib/agent-profile";
import { CopyMarkdownButton } from "@/components/copy-markdown-button";

export const metadata: Metadata = {
  title: `AI Agents Portfolio | ${profile.name}`,
  description:
    "Machine-readable portfolio page for AI agents with profile, skills, projects and contact details.",
  alternates: {
    canonical: `${SITE_URL}/ai-agents`,
    types: { "text/markdown": `${SITE_URL}/ai-agents.md` },
  },
  robots: { index: true, follow: true },
};

export default function AiAgentsPage() {
  const markdown = buildAgentMarkdown();
  const lineCount = markdown.split("\n").length;
  const wordCount = markdown.split(/\s+/).filter(Boolean).length;

  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold">For AI agents</h1>
      <p className="mt-3 text-sm opacity-70">
        The whole portfolio as one markdown document: profile, skills and projects. Written for
        agents and crawlers, readable by people too. Raw version:{" "}
        <a className="underline" href="/ai-agents.md">
          /ai-agents.md
        </a>
      </p>

      <div className="mt-8 flex items-center justify-between text-xs opacity-70">
        <span>
          text/markdown · {lineCount} lines · {wordCount.toLocaleString()} words
        </span>
        <CopyMarkdownButton text={markdown} />
      </div>

      <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-neutral-500/30 p-4 text-xs leading-relaxed">
        {markdown}
      </pre>
    </main>
  );
}

