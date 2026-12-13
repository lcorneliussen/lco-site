import contributionStatus from "./contribution-status.json";

export type Project = {
  name: string;
  href: string;
  description: string;
  label: string;
  mark: string;
  image?: string;
  tone: "forest" | "blue" | "amber" | "plum" | "graphite";
  category: "companies" | "investments" | "tooling" | "productivity";
};

export const projects: Project[] = [
  {
    name: "inquoto.ai",
    href: "https://inquoto.ai/",
    label: "Founding partner & CTO",
    mark: "IQ",
    image: "project-screens/inquoto.webp",
    tone: "blue",
    category: "companies",
    description:
      "AI-powered tender management for construction and finishing trades across Germany, Austria, and Switzerland.",
  },
  {
    name: "whoo",
    href: "https://whoo.ai",
    label: "Shareholder & CTO",
    mark: "◎",
    image: "project-screens/whoo.webp",
    tone: "plum",
    category: "companies",
    description:
      "Cloud-based intercoms and access technology, built around a practical product platform and applied AI.",
  },
  {
    name: "OMS Prüfservice",
    href: "https://oms-pruefservice.de",
    label: "Consultant / Data Lead",
    mark: "Ω",
    image: "project-screens/oms.webp",
    tone: "blue",
    category: "companies",
    description:
      "Digital platforms and technology work for electrical safety at scale across Germany.",
  },
  {
    name: "Faktum Faktura",
    href: "https://www.faktumfaktura.de",
    label: "Investor",
    mark: "F",
    image: "project-screens/faktum-faktura.webp",
    tone: "amber",
    category: "investments",
    description:
      "Straightforward invoicing software for small businesses, including e-invoices and local-first data.",
  },
  {
    name: "CC Billing",
    href: "https://www.carecloud.de/",
    label: "Investor",
    mark: "CC",
    image: "project-screens/carecloud.webp",
    tone: "blue",
    category: "investments",
    description:
      "Billing software for residential elderly care, built as part of the CareCloud platform.",
  },
  {
    name: "revans.ai",
    href: "https://revans.ai/",
    label: "Investor",
    mark: "R",
    image: "project-screens/revans.webp",
    tone: "plum",
    category: "investments",
    description:
      "Feedback operations software that turns reviews and surveys into visible patterns and measurable improvements.",
  },
  {
    name: "taba.sh",
    href: "https://taba.sh",
    label: "AI tooling",
    mark: ">_",
    image: "project-screens/taba.webp",
    tone: "graphite",
    category: "tooling",
    description:
      "Git worktree collections for work that spans repositories, agents, and environments. One workspace per task.",
  },
  {
    name: "pqx.design",
    href: "https://pqx.design/",
    label: "UX principles",
    mark: "pqx",
    image: "project-screens/pqx.webp",
    tone: "forest",
    category: "tooling",
    description:
      "Personal UX principles for people and coding agents, explored through an interactive affordance-cycle guide.",
  },
  {
    name: "ppf",
    href: "https://github.com/lcorneliussen/ppf",
    label: "Agent guidance",
    mark: "ppf",
    image: "project-screens/ppf.webp",
    tone: "blue",
    category: "tooling",
    description:
      "Past in Git, present in code, future in the tracker — deterministic agent guidance instead of drifting prose.",
  },
  {
    name: "weeks.app",
    href: "https://about.weeks.app",
    label: "Shift planning",
    mark: "W",
    image: "project-screens/weeks.webp",
    tone: "forest",
    category: "productivity",
    description:
      "Staff scheduling for the messy parts of real operations, with an API and agent-friendly command-line tools.",
  },
  {
    name: "kaessli.app",
    href: "https://kaessli.app",
    label: "Budgets and Inventory",
    mark: "K",
    tone: "amber",
    category: "productivity",
    description:
      "A focused application for shared money, clear records, and less administrative friction.",
  },
  {
    name: "jenda.run",
    href: "https://jenda.run",
    label: "Agendas and Rundowns",
    mark: "↻",
    image: "project-screens/jenda.webp",
    tone: "blue",
    category: "productivity",
    description:
      "A shared, understandable view of time-based workflows — built to make complex processes easier to run together.",
  },
  {
    name: "anuary.app",
    href: "https://anuary.app/",
    label: "Free to use today",
    mark: "A",
    image: "project-screens/anuary.webp",
    tone: "plum",
    category: "productivity",
    description:
      "A shared annual planner that brings the year, holidays, and the plans around them into one clear view.",
  },
];

export const projectSections = [
  {
    id: "companies",
    eyebrow: "Operating roles",
    title: "Companies I build.",
    summary:
      "Long-term responsibility for product, technology, data, and the teams around them.",
  },
  {
    id: "investments",
    eyebrow: "Through Talendos",
    title: "Investments.",
    summary: "Software companies I back as an investor through Talendos.",
  },
  {
    id: "tooling",
    eyebrow: "Principles into practice",
    title: "Tooling.",
    summary:
      "Small, opinionated tools for agents, product work, and durable software practice.",
  },
  {
    id: "productivity",
    eyebrow: "Free to use today",
    title: "Productivity apps.",
    summary:
      "Focused applications for planning, coordination, and shared operational clarity.",
  },
] as const;

export const interests = [
  {
    name: "omacontrib",
    kind: "My open-source project",
    mark: "OC",
    href: "https://github.com/lcorneliussen/omacontrib",
    primaryLabel: "GitHub",
    image: "interest-screens/omacontrib.webp",
    description:
      "An Omarchy bar plugin that follows upstream contributions until the fix lands locally.",
  },
  {
    name: "omaego",
    kind: "My open-source project",
    mark: "OE",
    href: "https://github.com/lcorneliussen/omaego",
    image: "interest-screens/omaego.webp",
    description:
      "Context-separated browser identities, workspace-aware routing, and web apps for Omarchy.",
  },
  {
    name: "md365",
    kind: "My open-source project",
    mark: "M365",
    href: "https://github.com/lcorneliussen/md365",
    image: "interest-screens/md365.webp",
    description:
      "An AI-native Microsoft 365 CLI that makes mail, calendars, contacts, Teams, and files agent-friendly.",
  },
  {
    name: "Omarchy",
    kind: contributionStatus.omarchy,
    mark: "O",
    href: "https://omarchy.org",
    image: "interest-screens/omarchy.webp",
    description:
      "A beautiful, modern, opinionated Linux environment — and a community I contribute to.",
  },
  {
    name: "Omacom / Hype",
    kind: contributionStatus.hype,
    mark: "H",
    href: "https://github.com/omacom/hype",
    image: "interest-screens/hype.webp",
    secondaryHref: "https://github.com/lcorneliussen/hype",
    secondaryLabel: "my fork",
    description: "Simple Markdown presentations with a visual slide editor.",
  },
  {
    name: "OpenClaw",
    kind: contributionStatus.openclaw,
    mark: "OC",
    href: "https://github.com/openclaw/openclaw",
    primaryLabel: "GitHub",
    image: "interest-screens/openclaw.webp",
    description:
      "The open-source AI assistant that gets things done across operating systems and platforms.",
  },
];
