import React from "react";
import Link from "next/link";

export function OnewaveFooter() {
  return (
    <footer className="relative w-full bg-white dark:bg-zinc-950 overflow-hidden px-2 md:px-16 transition-colors">
      {/* Machine-readable & crawler links aligned with max-w-2xl portfolio layout */}
      <div className="max-w-2xl mx-auto pt-6 flex items-center justify-center gap-3 text-xs text-zinc-400 dark:text-zinc-500">
        <a
          href="/sitemap.xml"
          className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        >
          sitemap.xml
        </a>
        <span className="text-zinc-300 dark:text-zinc-800">•</span>
        <a
          href="/robots.txt"
          className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        >
          robots.txt
        </a>
        <span className="text-zinc-300 dark:text-zinc-800">•</span>
        <a
          href="/llms.txt"
          className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        >
          llms.txt
        </a>
        <span className="text-zinc-300 dark:text-zinc-800">•</span>
        <Link
          href="/ai-agents"
          className="hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        >
          ai-agents
        </Link>
      </div>

      {/* Giant watermark wordmark, bottom-centered with padding */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none w-full flex justify-center pb-8 pt-10"
      >
        <span
          className="font-bold leading-none text-transparent bg-clip-text bg-gradient-to-b from-gray-300 via-gray-100 to-white dark:from-zinc-800 dark:via-zinc-900/60 dark:to-zinc-950 text-center transition-colors"
          style={{
            fontSize: "clamp(3.5rem, 16vw, 12rem)",
          }}
        >
          Kaifyyy
        </span>
      </div>
    </footer>
  );
}

export default OnewaveFooter;
