import { StaticImageData } from "next/image";
import {
  ApiIcon,
  AutomationIcon,
  ClaudeIcon,
  CssIcon,
  DesignIcon,
  FigmaIcon,
  FirebaseIcon,
  GoogleDocsIcon,
  GoogleSheetsIcon,
  HtmlIcon,
  JavaScriptIcon,
  LangchainIcon,
  MVPIcon,
  MySQLIcon,
  N8nIcon,
  NextjsIcon,
  NodejsIcon,
  NotionIcon,
  OpenAIIcon,
  PythonIcon,
  ReactIcon,
  ShadcnIcon,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  WebhookIcon,
  ZapierIcon,
} from "@/assets";
import { Rocket, Brain, Workflow, MessageSquareDot, Server, Database, Bot, Zap, Plug, ShieldCheck, Mic, FileText } from "lucide-react";

// ─── CALENDLY ───────────────────────────────────────────
export const CALENDLY_URL = "https://calendly.com/amosfridayogb/30min";

// ─── TYPES ──────────────────────────────────────────────
export interface CaseStudy {
  slug: string;
  title: string;
  description: string;
  image: string | StaticImageData;
  video?: string;
  architectureImage?: string;
  tags: string[];
  link: string;
  variant?: "featured";
  problem: string;
  solution: string;
  architecture: string;
  technologies: { name: string; category: string }[];
  results: string[];
  industry: string;
}

export interface Solution {
  icon: typeof Brain;
  title: string;
  description: string;
  useCase: string;
  slug: string;
}

export interface BusinessProblem {
  icon: typeof Workflow;
  title: string;
  description: string;
}

// ─── SOCIAL LINKS ───────────────────────────────────────
export const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/in/friday-ogbonna-amos-a62a5636b" },
  { name: "Calendly", url: "https://calendly.com/amosfridayogb/30min" },
  { name: "Email", url: "mailto:amosfridayogb@gmail.com" },
];

// ─── BUSINESS PROBLEMS ─────────────────────────────────
export const businessProblems: BusinessProblem[] = [
  {
    icon: Workflow,
    title: "Inconsistent Content Velocity",
    description:
      "Building audience traction requires massive short-form publishing volume. Creator burnout or disjointed branding kills growth feeds.",
  },
  {
    icon: MessageSquareDot,
    title: "Wasted Advertising Budgets",
    description:
      "Setting up Meta campaigns without Pixel datasets or Click-to-WhatsApp automation means burning money on cold, low-intent traffic.",
  },
  {
    icon: Plug,
    title: "Disconnected Content Workflows",
    description:
      "Spending hours manually scripting, editing, adding captions, and posting instead of leveraging streamlined Python automation loops.",
  },
  {
    icon: Brain,
    title: "Low Engagement & Sub-optimal Views",
    description:
      "Saturated algorithms suppress generic feeds. Without realistic, high-pacing video narrative structures, audiences drop off in seconds.",
  },
];

// ─── SOLUTIONS ──────────────────────────────────────────
export const solutions: Solution[] = [
  {
    icon: Bot,
    title: "Social Media Growth & Management",
    description:
      "Scale digital channels across platforms. Strategize and coordinate highly engaged digital communities, managing audiences of over 35,000 global subscribers.",
    useCase:
      "Grew cross-platform community past 35k subscribers with over 9 million peak aggregate views.",
    slug: "social-media-growth",
  },
  {
    icon: Workflow,
    title: "Meta Advertising Campaigns",
    description:
      "Setup and optimize Facebook and Instagram ad campaigns for local and international businesses, including Pixel integration and Click-to-WhatsApp strategies.",
    useCase:
      "Helped brands establish instant customer pipelines using Meta Pixel tracking and Click-to-WhatsApp custom conversions.",
    slug: "meta-advertising",
  },
  {
    icon: Brain,
    title: "High-Frequency Video Creation",
    description:
      "Produce engaging, niche-specific video content at scale utilizing professional editing tools like CapCut, Canva, and AI generation platforms.",
    useCase:
      "Designed templates that reduced editing turnarounds by 65%, maintaining absolute visual quality across daily feeds.",
    slug: "video-creation",
  },
  {
    icon: Server,
    title: "Python Automation & Insights",
    description:
      "Develop scripts to automate editing workflows, caption videos, and parse digital performance metrics to spot high-intent audience hooks.",
    useCase:
      "Built background analytical engines that crawl and parse video traffic logs to track retention spikes.",
    slug: "python-automation",
  },
];

// ─── CASE STUDIES ───────────────────────────────────────
export const caseStudies: CaseStudy[] = [
  {
    slug: "youtube-channel-scaling",
    title: "YouTube Channel Scaling (Primate Niche)",
    description:
      "Scaled a niche digital content channel to a highly engaged global audience of over 35,000 subscribers and 9 million aggregate views.",
    image: "/projects/monkey-mind-analytics.png",
    tags: ["YouTube Analytics", "Canva", "CapCut", "Leonardo AI", "Flashloop", "Python"],
    link: "/case-studies/youtube-channel-scaling",
    variant: "featured",
    problem:
      "Building sustainable audience traction in highly saturated short-form video feeds requires intense publishing volume without dropping visual quality, which often causes creator burnout or disjointed branding.",
    solution:
      "Developed a highly optimized, high-frequency publishing workflow combining AI-generated imagery and realistic video footage. Streamlined the entire pipeline through a structured cross-border business partnership to maintain consistent daily uploads and automated asset rendering.",
    architecture:
      "Leonardo AI Assets ↔ Canva Asset Compositor ↔ CapCut Post-Production Suite ↔ Flashloop Pipeline ↔ YouTube Feed uploads ↔ Python Analytics Monitor ↔ Performance Logs",
    architectureImage: "/architecture-agent.png",
    technologies: [
      { name: "YouTube Analytics", category: "Analytics" },
      { name: "Leonardo AI", category: "AI Models" },
      { name: "Canva & CapCut", category: "Design & Editing" },
      { name: "Flashloop", category: "Automation" },
      { name: "Python Scripting", category: "Automation" },
    ],
    results: [
      "Surpassed 10,000 subscribers on the primary niche channel",
      "Hit a peak milestone of 3 million short views in a single week",
      "Grew total cross-platform audience to over 35,000 subscribers with 9 million aggregate views",
      "Slashed post-production video editing loops by 65% using modular templates",
      "Maintained consistent, daily multi-channel uploads with zero publisher burnout",
    ],
    industry: "Digital Media & Growth",
  },
  {
    slug: "project-aura-luxury",
    title: "Project Aura — Premium Luxury Brand Experience",
    description:
      "Engineered a high-end, design-focused digital showcase utilizing modular concepts, custom conversions, and a premium visual narrative.",
    image: "/projects/project-aura-reveal.png",
    tags: ["Canva", "CapCut", "Leonardo AI", "Meta Custom Conversions", "Multi-Channel Social Suites"],
    link: "/case-studies/project-aura-luxury",
    variant: "featured",
    problem:
      "Most traditional creative portfolios rely on generic, sterile grid layouts that fail to evoke an emotional response or reflect the premium, high-ticket positioning required by top-tier corporate brands.",
    solution:
      "Engineered a comprehensive visual identity system rooted in a sophisticated Dark Academia aesthetic. Developed a modular layout framework designed for high visual impact, completely optimizing asset deployment across Facebook, Twitter/X, and a dedicated cinematic luxury brand reveal on YouTube.",
    architecture:
      "Luxury Creative Brief → Dark Academia Palette → Leonardo AI Asset Deck → Canva Modular Templates ↔ CapCut Production Core ↔ Multi-Channel Meta Ad Campaigns ↔ Conversion APIs",
    architectureImage: "/architecture-workflow.png",
    technologies: [
      { name: "Canva & CapCut", category: "Design & Editing" },
      { name: "Leonardo AI", category: "AI Models" },
      { name: "Meta Ads Manager", category: "Paid Media" },
      { name: "Multi-Channel Suites", category: "Management" },
    ],
    results: [
      "100% Modular Design System: Created an asset framework that cuts creative turnaround time by half",
      "High-End Narrative Structure: Re-architected long-form project descriptions into high-retention, concise hooks tailored for executive-level engagement",
      "Cinematic Distribution-Ready: Tailored video pacing and aesthetics specifically to match luxury brand standards on YouTube and Meta platforms",
      "Established fully traceable Meta Pixel conversions for luxury product leads",
    ],
    industry: "Luxury Identity & Ads",
  },
];

// Legacy compatibility exports
export const projects = caseStudies;
export const automationCaseStudies = caseStudies;

// ─── TECH STACK (CATEGORIZED) ───────────────────────────
export const techStackCategories = [
  {
    category: "AI Models & Asset Engines",
    tools: [
      { id: "ai-1", name: "Leonardo AI", icon: OpenAIIcon },
      { id: "ai-2", name: "Claude AI", icon: ClaudeIcon },
    ],
  },
  {
    category: "Creative & Editing",
    tools: [
      { id: "edit-1", name: "CapCut", icon: ApiIcon },
      { id: "edit-2", name: "Canva", icon: DesignIcon },
      { id: "edit-3", name: "Figma", icon: FigmaIcon },
    ],
  },
  {
    category: "Automation & Scripting",
    tools: [
      { id: "auto-1", name: "Python", icon: PythonIcon },
      { id: "auto-2", name: "Flashloop", icon: WebhookIcon },
      { id: "auto-3", name: "Meta Conversion API", icon: N8nIcon },
    ],
  },
  {
    category: "Distribution & Analytics",
    tools: [
      { id: "dist-1", name: "YouTube Analytics", icon: NextjsIcon },
      { id: "dist-2", name: "Meta Ads Manager", icon: SupabaseIcon },
      { id: "dist-3", name: "Google Sheets", icon: GoogleSheetsIcon },
    ],
  },
];

export const fullStackTools = techStackCategories.flatMap((c) => c.tools);
export const automationTools = techStackCategories
  .filter((c) => c.category === "Automation & Scripting" || c.category === "AI Models & Asset Engines")
  .flatMap((c) => c.tools);

// ─── SERVICES ───────────────────────────────────────────
export const services = [
  {
    icon: MVPIcon,
    title: "Social Media Growth",
    description:
      "Scale digital channels across platforms. We coordinate and grow highly engaged digital communities, managing audiences of over 35,000 global subscribers.",
  },
  {
    icon: AutomationIcon,
    title: "Meta Advertising Campaigns",
    description:
      "Set up and optimize Facebook and Instagram ad campaigns for local and international businesses, including Pixel integration and Click-to-WhatsApp strategies.",
  },
  {
    icon: DesignIcon,
    title: "High-Frequency Video Creation",
    description:
      "Produce engaging, niche-specific video content at scale utilizing professional editing tools like CapCut, Canva, and AI generation platforms.",
  },
  {
    icon: MVPIcon,
    title: "Python Automation & Analytics",
    description:
      "Develop scripts to automate editing workflows, caption videos, and parse digital performance metrics to spot high-intent audience hooks.",
  },
];

// ─── WHY WORK WITH ME ───────────────────────────────────
export const whyWorkWithMe = [
  {
    icon: Rocket,
    title: "Audience-First Thinking",
    description: "I prioritize content structures that captivate human attention and build authentic subscribers.",
  },
  {
    icon: Rocket,
    title: "Data-Driven Ad Optimization",
    description: "No guesswork. Meta Pixel setup, custom conversions, and Python analytics map exactly what converts.",
  },
  {
    icon: Rocket,
    title: "Scale Without Burnout",
    description: "Automated editing templates and AI asset pipelines ensure high post-frequency without dropping visual quality.",
  },
  {
    icon: Rocket,
    title: "Clear executive reporting",
    description: "Simple weekly metrics reporting. No jargon, just clear charts showing your reach and conversion growth.",
  },
];

// ─── STATS ──────────────────────────────────────────────
export const stats = [
  {
    icon: Rocket,
    value: "35k+",
    label: "Global Subscribers",
    subtitle: "Active cross-platform audience members",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Rocket,
    value: "3M+",
    label: "Weekly Views Peak",
    subtitle: "Achieved on primary short-form channel",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Rocket,
    value: "50%",
    label: "Faster Creative Velocity",
    subtitle: "Using modular video & ad layout assets",
    bgColor: "bg-orange-500/10",
  },
];

// ─── PROCESS STEPS ──────────────────────────────────────
export const processSteps = [
  {
    number: 1,
    title: "Deep Asset Audit",
    description:
      "We audit your current social footprint, traffic logs, and brand assets to identify the biggest engagement gaps and content opportunities.",
  },
  {
    number: 2,
    title: "Creative Systems Setup",
    description:
      "I design your high-frequency content templates and set up your Meta tracking infrastructure (Pixel, custom conversions) within 7 business days.",
  },
  {
    number: 3,
    title: "High-Frequency Rollout",
    description:
      "We launch daily short-form uploads and custom ads, utilizing AI asset pipelines and streamlined CapCut edits to maintain maximum publishing velocity.",
  },
  {
    number: 4,
    title: "Performance Optimization",
    description:
      "I parse performance logs with Python automation scripts, optimizing target hooks, video pacing, and Meta ad bids for maximum conversion.",
  },
];

// ─── FAQS ───────────────────────────────────────────────
export const faqs = [
  {
    question: "What is your typical workflow for kicking off a social growth or ad campaign?",
    answer:
      "We begin with a deep dive into your target audience mechanics and asset audit, followed by setting up your Meta tracking infrastructure (Pixel/Datasets) or high-frequency content calendar within 7 business days.",
  },
  {
    question: "Do you handle both the creative production and the technical ad setup?",
    answer:
      "Yes. I bridge the gap between creative execution (high-end video editing and AI generation) and performance marketing (Python data automation, Meta custom conversions, and Click-to-WhatsApp funnels).",
  },
];

// Compatibility exports
export const automationSteps = processSteps;
export const automationCaseStudyCards = caseStudies;
export const automationServices = services;
export const automationFaqs = faqs;
