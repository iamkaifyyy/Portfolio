"use client";

import { useState } from "react";

export function CopyMarkdownButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked: ignore */
    }
  }

  return (
    <button
      onClick={copy}
      className="rounded-md border border-neutral-500/40 px-3 py-1 text-xs hover:bg-neutral-500/10"
    >
      {copied ? "copied ✓" : "copy markdown"}
    </button>
  );
}

