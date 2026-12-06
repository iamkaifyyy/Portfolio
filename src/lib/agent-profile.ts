// Single source of truth for the machine-readable portfolio.
// Edit this file only; /ai-agents, /ai-agents.md and /llms.txt all read from it.

export const SITE_URL = "https://kaify-dev.vercel.app";

export const profile = {
  name: "Kaify",
  role: "Web2 & Web3 Developer at Onewave Studio",
  summary:
    "Full-stack Web2 & Web3 developer building AI-powered products at Onewave Studio, crafting high-performance dApps and smart contracts on Solana & EVM chains.",
  availability: "Available for work",
  contact: {
    Email: "mkaifm728@gmail.com",
    GitHub: "https://github.com/iamkaifyyy",
    X: "https://x.com/iamkaifyyy",
    LinkedIn: "https://linkedin.com/in/iamkaifyyy",
    Instagram: "https://www.instagram.com/iamkaifyyy",
    Resume: `${SITE_URL}/resume`,
    Studio: "https://onewavestudio.vercel.app/",
  } as Record<string, string>,
};

export const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "Python", "C++", "SQL", "Solidity", "Rust"],
  Frontend: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "RainbowKit"],
  Backend: ["Node.js", "Express.js", "FastAPI", "REST APIs", "WebSocket", "JWT", "RBAC"],
  "Web3 & Databases": [
    "Solana",
    "Smart Contracts",
    "On-chain Attestation",
    "IPFS",
    "PostgreSQL",
    "MongoDB",
    "Supabase",
  ],
  "DevOps & Tools": ["Docker", "Git", "GitHub Actions", "Linux", "Vercel", "Render", "Postman"],
};

export type Project = {
  name: string;
  tag: string;
  description: string;
  repo: string;
  live?: string;
  award?: string;
};

export const projects: Project[] = [
  {
    name: "NodeStudio",
    tag: "AI Engine",
    description: "AI automation visual workflow builder.",
    repo: "https://github.com/iamkaifyyy/NodeStudio",
    live: "https://node-studio-ecru.vercel.app",
  },
  {
    name: "RescueNet",
    tag: "Emergency telemetry",
    description: "Real-time emergency disaster telemetry platform.",
    repo: "https://github.com/iamkaifyyy/RescueNet",
    live: "https://rescue-net-pi.vercel.app",
    award: "1st Prize Winner",
  },
  {
    name: "DiagnosLAB",
    tag: "Healthcare",
    description: "Diagnostic lab management & telemetry.",
    repo: "https://github.com/iamkaifyyy/DiagnosLAB",
    live: "https://diagnos-lab.vercel.app",
    award: "1st Prize Winner",
  },
  {
    name: "Odyssey",
    tag: "Solana & EVM",
    description: "Web3 ETH & SOL wallet.",
    repo: "https://github.com/iamkaifyyy/Odyssey",
    live: "https://odyssey-1yjh.vercel.app",
  },
  {
    name: "Lumina",
    tag: "Solana Protocol",
    description: "Proof-of-Progress decentralized Solana protocol.",
    repo: "https://github.com/iamkaifyyy/lumina",
    // live: add the real URL once deployed (your site currently links lumina.example.com)
  },
  {
    name: "Onewave Studio",
    tag: "Web3 Studio",
    description: "Next-gen AI & Web3 studio.",
    repo: "https://github.com/iamkaifyyy/onewavestudio",
    live: "https://onewavestudio.vercel.app/",
  },
];

export function buildAgentMarkdown(): string {
  const lines: string[] = [];

  lines.push(`# ${profile.name}`, "");
  lines.push("## Role", profile.role, "");
  lines.push("## Summary", profile.summary, "");
  lines.push("## Availability", profile.availability, "");

  lines.push("## Contact");
  for (const [k, v] of Object.entries(profile.contact)) lines.push(`- ${k}: ${v}`);
  lines.push("");

  lines.push("## Skills");
  for (const [group, items] of Object.entries(skills)) {
    lines.push(`### ${group}`);
    for (const s of items) lines.push(`- ${s}`);
    lines.push("");
  }

  lines.push("## Projects");
  for (const p of projects) {
    lines.push(`### ${p.name}`);
    lines.push(`- Kind: ${p.tag}`);
    lines.push(`- Description: ${p.description}`);
    if (p.award) lines.push(`- Award: ${p.award}`);
    lines.push(`- Repo: ${p.repo}`);
    if (p.live) lines.push(`- Live: ${p.live}`);
    lines.push("");
  }

  lines.push("## Canonical Site", SITE_URL, "");
  return lines.join("\n");
}

// Short index for the llms.txt convention
export function buildLlmsTxt(): string {
  return [
    `# ${profile.name}`,
    "",
    `> ${profile.summary}`,
    "",
    "## Pages",
    `- [Full portfolio as markdown](${SITE_URL}/ai-agents.md): profile, skills, projects, contact`,
    `- [Human-readable version](${SITE_URL}/ai-agents)`,
    `- [Resume](${SITE_URL}/resume)`,
    `- [Home](${SITE_URL})`,
    "",
    "## Contact",
    `- Email: ${profile.contact.Email}`,
    `- GitHub: ${profile.contact.GitHub}`,
    "",
  ].join("\n");
}

