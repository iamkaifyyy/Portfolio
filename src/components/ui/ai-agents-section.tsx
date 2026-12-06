"use client";

import { useState } from "react";
import Link from "next/link";
import { Bot, FileText, ArrowUpRight, Copy, Check } from "lucide-react";
import { buildAgentMarkdown } from "@/lib/agent-profile";

export function AiAgentsSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(buildAgentMarkdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  return (
    <section className="w-full flex flex-col gap-3 mt-4 mb-10">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <Bot className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
          <span>For AI Agents</span>
        </h3>

        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy markdown</span>
            </>
          )}
        </button>
      </div>

      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
        Machine-readable portfolio endpoints for AI agents, LLMs, and crawlers.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-1">
        <Link
          href="/ai-agents"
          className="group flex items-center justify-between rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/50 px-3.5 py-2.5 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 transition-colors"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              /ai-agents
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Agent view
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>

        <a
          href="/ai-agents.md"
          className="group flex items-center justify-between rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/50 px-3.5 py-2.5 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 transition-colors"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
              <FileText className="w-3 h-3 text-zinc-500" />
              /ai-agents.md
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Raw markdown
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        <a
          href="/llms.txt"
          className="group flex items-center justify-between rounded-lg border border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-900/50 px-3.5 py-2.5 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/70 transition-colors"
        >
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              /llms.txt
            </span>
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              LLMs index
            </span>
          </div>
          <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </section>
  );
}
