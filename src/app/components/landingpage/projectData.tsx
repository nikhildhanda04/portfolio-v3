import React from 'react';
import NextJs from '../svgs/technologies/NextJs';
import MongoDB from '../svgs/technologies/MongoDB';
import Motion from '../svgs/technologies/Motion';
import ReactIcon from '../svgs/technologies/ReactIcon';
import ExpressJs from '../svgs/technologies/ExpressJs';
import TailwindCss from '../svgs/technologies/TailwindCss';
import JavaScript from '../svgs/technologies/JavaScript';
import TypeScript from '../svgs/technologies/TypeScript';
import NodeJs from '../svgs/technologies/NodeJs';
import MDXIcon from '../svgs/technologies/MDXIcon';
import Ollama from '../svgs/technologies/Ollama';
import Scikit from '../svgs/technologies/Scikit';
import Shadcn from '../svgs/technologies/Shadcn';
import PostgreSQL from '../svgs/technologies/PostgreSQL';
import Vercel from '../svgs/technologies/Vercel';
import GoogleSheets from '../svgs/technologies/GoogleSheets';
import GoogleDrive from '../svgs/technologies/GoogleDrive';
import Jwt from '../svgs/technologies/Jwt';
import Prisma from '../svgs/technologies/Prisma';
import Gemini from '../svgs/technologies/Gemini';
import Puppeteer from '../svgs/technologies/Puppeteer';
import Zod from '../svgs/technologies/Zod';
import OpenAi from '../svgs/technologies/OpenAi';
import Vite from '../svgs/technologies/Vite';
import ReactFlow from '../svgs/technologies/ReactFlow';
import Axios from '../svgs/technologies/Axios';

export interface Project {
  slug: string;
  title: string;
  description: string;
  tech: Array<{ icon: React.ReactNode; name: string }>;
  link: string;
  live: string;
  image: string;
  tagline: string;
  isWorking?: boolean;
  categories: ("Frontend" | "Backend" | "Fullstack")[];
  timeline?: string;
  role?: string;
  team?: string;
  features?: { title: string; description: string }[];
  motivation?: { title: string; description: string; points: string[] };
  challenges?: string[];
  learnings?: string[];
}

const techMap: Record<string, React.ComponentType<{ className?: string }>> = {
  nextjs: NextJs,
  mongo: MongoDB,
  mongodb: MongoDB,
  motion: Motion,
  reactjs: ReactIcon,
  react: ReactIcon,
  express: ExpressJs,
  expressjs: ExpressJs,
  tailwind: TailwindCss,
  tailwindcss: TailwindCss,
  javascript: JavaScript,
  js: JavaScript,
  typescript: TypeScript,
  node: NodeJs,
  nodejs: NodeJs,
  manifest: MDXIcon,
  vercel: Vercel,
  postgresql: PostgreSQL,
  ollama: Ollama,
  scikit: Scikit,
  shadcn: Shadcn,
  jwt: Jwt,
  sheets: GoogleSheets,
  googlesheets: GoogleSheets,
  drive: GoogleDrive,
  googledrive: GoogleDrive,
  prisma: Prisma,
  gemini: Gemini,
  google: Gemini,
  puppeteer: Puppeteer,
  zod: Zod,
  openai: OpenAi,
  gpt: OpenAi,
  vite: Vite,
  reactflow: ReactFlow,
  axios: Axios,
};

const mapTechs = (techs: string[]) => {
  return techs
    .map((t) => {
      const key = t.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '');
      const Comp = techMap[key];
      if (!Comp) return null;
      return {
        icon: <Comp className="w-4 h-4" />,
        name: t
      };
    })
    .filter(Boolean) as Array<{ icon: React.ReactNode; name: string }>;
};

export const projects: Project[] = [
  {
    slug: "nikxel",
    categories: ["Fullstack", "Backend"],
    title: "nikxel.ai",
    tagline: "The context layer for AI-first companies",
    description: "A local-first desktop companion for macOS and Windows that turns a company's meetings, WhatsApp, Gmail and ERP into shared context teams can ask, act on and hand over. Built with native Swift and Electron apps, an Express and PostgreSQL backend, and a Next.js website.",
    tech: mapTechs(["Nextjs", "TypeScript", "PostgreSQL", "Express", "NodeJs", "Reactjs", "Tailwind"]),
    link: "https://github.com/nikhildhanda04/nikxel",
    live: "https://nikxel.ai/",
    image: "/nikxel.jpeg",
    isWorking: true,
    timeline: "Jun 2026 - Present",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      { title: "Meeting Capture & Notes", description: "Records mic and system audio as separate tracks, transcribes them on-device with Whisper, and writes per-speaker minutes with decisions and action items." },
      { title: "Chat That Takes Action", description: "Works across tasks, meetings, Gmail, Calendar, WhatsApp, Slack and the ERP, showing an Allow/Deny card before anything is changed or sent." },
      { title: "Shared Team Context", description: "Teams share summaries and project context through a dashboard. Only what someone chooses to Send leaves their computer." },
      { title: "Automatic Day Reviews", description: "Combines app activity, git commits, meetings and AI agent sessions into a written summary at the end of each day." },
    ],
    challenges: [
      "Captured system and mic audio separately with ScreenCaptureKit and AVAudioEngine, then merged both transcripts by timestamp to keep speakers apart.",
      "Kept personal data local by design, with a backend that stores only what users explicitly send.",
      "Brought a native Swift macOS app to Windows with Electron and TypeScript while keeping settings, prompts and notes in the same format.",
    ],
    learnings: [
      "Saving the raw transcript before AI generation means a failed or timed-out summary never loses a meeting.",
      "Routing WhatsApp replies to a smaller model and trimming unused context cut the cost per reply from about $0.12 to $0.001.",
      "Agents that act on real accounts need clear, per-action approval that shows exactly what will happen.",
    ],
  },
  {
    slug: "next-hire",
    categories: ["Fullstack", "Backend"],
    title: "Next Hire",
    tagline: "AI based job finding platform",
    description: "A full-stack AI platform and Extension to automate resume parsing and job application autofill, reducing application time by 40%. Features a fault-tolerant RAG pipeline and hybrid scraping engine.",
    tech: mapTechs(["Nextjs", "TypeScript", "Tailwind", "PostgreSQL", "Prisma", "Gemini", "Puppeteer", "Zod"]),
    link: "https://github.com/nikhildhanda04/next-hire",
    live: "https://next-hire-bice.vercel.app/",
    image: "/Next Hire.jpeg",
    isWorking: false,
    timeline: "Nov 2025 - Present",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      {title: "AI-Powered Resume Parsing", description: "Instantly converts raw PDF into structured data using custom schemas via Gemini 2.0 & OpenAI."},
      {title: "Smart Autofill Extension", description: "Chrome extension that 'reads' job pages and fills complex questions using profile context."},
      {title: "Bring Your Own Key (BYOK)", description: "Flexible auth system allowing power users to input their own Gemini/OpenAI keys."},
      {title: "Hybrid Scraping Engine", description: "Polymorphic engine switching between Puppeteer and Cheerio for optimal parsing."},
    ],
    learnings: [
      "Prompt Engineering is Code: Treated prompts as composable, typed software artifacts.",
      "Defensive API Design: Externalized state to DB/Redis for reliable serverless rate limiting.",
      "Stream Handling: Managed long-running AI streams with careful client-side chunk handling.",
    ],
    challenges: [
      "Engineered a self-healing JSON parsing layer (jsonrepair) to handle non-deterministic LLM outputs.",
      "Architected a context-aware 'RAG-Lite' engine acting as a retrieval orchestrator.",
      "Built a distributed Token Bucket rate limiter using PostgreSQL transactions for serverless.",
      "Implemented a hybrid polymorphic scraping engine switching between Cheerio and Puppeteer.",
    ],
  },
  {
    slug: "repd",
    categories: ["Fullstack", "Backend"],
    title: "repD",
    tagline: "AI-Powered Fitness & Workout Tracker via Telegram",
    description: "A full-stack fitness tracking platform that integrates with Telegram to log workouts seamlessly. Uses a custom NLP parsing engine backed by Gemini AI to interpret natural language workout messages and visualizes progress on an interactive web dashboard.",
    tech: mapTechs(["Reactjs", "Vite", "Tailwind", "Express", "PostgreSQL", "Gemini", "NodeJs"]),
    link: "https://github.com/nikhildhanda04/repD",
    live: "https://repd-rho.vercel.app/",
    image: "/repd.jpeg",
    isWorking: true,
    timeline: "May 2026 - Present",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      {title: "Telegram Bot Integration", description: "Log workouts instantly through a Telegram bot using natural language (e.g., 'bench press 3x10 60kg')."},
      {title: "Smart NLP Parser", description: "Accurately interprets various workout string formats and extracts exercise, sets, reps, and weight."},
      {title: "AI-Powered Analysis", description: "Integrates Gemini API to analyze complex or malformed inputs for resilient workout tracking."},
      {title: "Progress Visualization", description: "An interactive web dashboard built with React and Recharts to visualize workout progress over time."},
    ],
    learnings: [
      "Integrated serverless databases (Neon) and modern ORMs (Drizzle) for efficient data modeling.",
      "Built resilient webhook endpoints to handle asynchronous messages from Telegram reliably.",
    ],
    challenges: [
      "Engineered a robust regex-based NLP parser with Gemini fallback to process unstructured natural language inputs from Telegram.",
      "Managed state sync and secure authentication between the web dashboard and the Telegram webhook system.",
    ],
  },
  {
    slug: "vitb-notes",
    categories: ["Fullstack"],
    title: "VitB Notes",
    tagline: "AI-Powered Study Companion",
    description: "An advanced educational platform utilizing Gemini 2.0 Flash to transform raw syllabus materials into structured, textbook-quality notes and quizzes. Features a resilient AI pipeline and modern type-safe stack.",
    tech: mapTechs(["Nextjs", "TypeScript", "NodeJs", "Reactjs", "Tailwind", "Motion", "PostgreSQL", "Prisma"]),
    link: "https://github.com/nikhildhanda04/vitb-notes",
    live: "https://www.vitbnotes.info/",
    image: "/Vitb Notes.jpeg",
    isWorking: true,
    timeline: "Aug 2024 - Sep 2024",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      { title: "AI-Driven Content Gen", description: "Generates comprehensive markdown notes with LaTeX and Mermaid diagrams via Gemini 2.0 Flash." },
      { title: "Resilient AI Pipeline", description: "Implements schema validation, JSON repair, and exponential backoff retry logic for reliability." },
      { title: "Multi-Modal Parsing", description: "Ingests PDFs and images (OCR) to create structured study materials." },
      { title: "Role-Based Generation", description: "Secure admin-only generation endpoints using Better Auth and session verification." },
    ],
    challenges: [
      "Implemented a 'repair-and-retry' resiliency layer with jsonrepair to handle malformed LLM JSON outputs.",
      "Built a custom exponential backoff strategy to manage API rate limits during bulk generation.",
      "Enforced strict type-safety across the stack, ensuring AI output schemas mirror the Prisma database model.",
    ],
    learnings: [
      "Mastered prompt engineering to direct AI personas and enforce strict schema adherence.",
      "Gained expertise in building robust, error-tolerant backend systems for long-running AI processes.",
      "Leveraged Next.js 16 and Tailwind v4 to implement bleeding-edge frontend standards.",
    ]
  },

  {
    slug: "law-journal",
    categories: ["Frontend"],
    title: "Law Journal",
    tagline: "A blog website for law students",
    description: "A highly optimized Next.js blog that eliminates CMS costs by engineering a custom adapter for Google Sheets and Drive, featuring ISR for static performance and dynamic content updates.",
    tech: mapTechs(["Nextjs", "TypeScript", "Reactjs", "Tailwind", "Motion", "Vercel", "Google Sheets", "Google Drive"]),
    link: "https://github.com/nikhildhanda04/reblog",
    live: "https://lawjournal-rho.vercel.app/",
    image: "/Law Journal .jpeg",
    isWorking: true,
    timeline: "",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      {title: "Headless Google Sheets CMS", description: "Custom adapter transforming raw spreadsheet rows into fully typed content."},
      {title: "Zero-Cost Asset Hosting", description: "Clever URL transformation to use Google Drive as a CDN for blog images."},
      {title: "Incremental Static Regeneration", description: "Configured via ISR to serve static HTML that updates automatically every minute."},
      {title: "Type-Safe Architecture", description: "Full TypeScript implementation extending from the API layer to React components."},
    ],
    learnings: [
      "Deepened understanding of Next.js 15 App Router and server-side data fetching/caching.",
      "Mastered Service Account Authentication for secure GCP server-to-server requests.",
      "Applied the Adapter Pattern to bridge incompatible Google Sheets data with modern UI.",
    ],
    challenges: [
      "engineered a middleware layer to safely map untyped 2D arrays to typed interfaces.",
      "Reverse-engineered Google Drive URLs to create a regex translater for serving images directly.",
      "Implemented server-side caching with ISR to reduce Google API calls by over 95%.",
    ],
  },

 {
    slug: "gitme",
    categories: ["Fullstack"],
    title: "GitMe",
    tagline: "AI-Powered README Generator",
    description: "A full-stack SaaS tool that analyzes GitHub repositories — structure, dependencies, and code — to automatically generate professional-quality README files using AI. Features secure authentication, a polished landing page, and a custom Gemini-powered generation pipeline.",
    tech: mapTechs(["Nextjs", "TypeScript", "Reactjs", "Tailwind", "NodeJs", "PostgreSQL", "Prisma", "Gemini", "Zod"]),
    link: "https://github.com/nikhildhanda04/gitme",
    live: "https://gittme.vercel.app/",
    image: "/gitme.jpeg",
    isWorking: true,
    timeline: "Apr 2025 - Present",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      { title: "AI README Generation", description: "Analyzes repository structure, dependencies, and code to produce comprehensive, formatted README files via Gemini AI." },
      { title: "Repo-Aware Analysis", description: "Parses project directories, package.json, and source files to generate context-rich documentation automatically." },
      { title: "Secure Authentication", description: "Implements user auth with Better Auth to protect generated content and personalize the experience." },
      { title: "Customizable Output", description: "Allows users to tweak and refine AI-generated README content before exporting." },
    ],
    challenges: [
      "Engineered a reliable AI generation pipeline to handle diverse repository structures and produce consistently formatted output.",
      "Built a custom project-analysis layer that parses directory trees, dependencies, and file contents for accurate context injection.",
      "Designed a polished, high-conversion landing page with benefits, FAQ, and CTA sections to showcase the product.",
    ],
    learnings: [
      "Deepened expertise in Gemini API integration for structured content generation with schema enforcement.",
      "Mastered Prisma ORM with PostgreSQL for managing user data and generated README history.",
      "Applied modern landing page design patterns to create a compelling SaaS product experience.",
    ],
  },

  
  {
    slug: "roadmap-generator",
    categories: ["Frontend", "Fullstack"],
    title: "AI Roadmap Generator",
    tagline: "Intelligent Learning Pathways",
    description: "An intelligent, interactive learning platform that transforms abstract learning goals into structured, step-by-step visual pathways using AI. Features a custom DAG visualization engine and smart responsive layouts.",
    tech: mapTechs(["Reactjs", "JavaScript", "Vite", "NodeJs", "Express", "Tailwind", "Motion", "ReactFlow", "Axios"]),
    link: "https://github.com/nikhildhanda04/Roadmap-Generator",
    live: "https://roadmapgenerator.vercel.app/",
    image: "/Roadmap Gen.jpeg",
    isWorking: true,
    timeline: "Aug 2024 - Nov 2024",
    role: "Full Stack Developer",
    team: "Solo",
    features: [
      {title: "AI-Driven Content Gen", description: "Dynamically generates comprehensive learning paths based on user input via backend AI service."},
      {title: "Interactive DAG Visuals", description: "Visualizes learning paths as connected graphs with dependencies using a custom layout engine."},
      {title: "Smart Responsive Layout", description: "Automatically adapts graph structure: columnar for desktop, vertical stack for mobile."},
      {title: "Dynamic Prerequisite Map", description: "Visualizes non-linear dependencies between modules using dashed connection lines."},
    ],
    learnings: [
      "Mastered React Flow to build a custom visualization engine for hierarchical data.",
      "Implemented complex responsive logic to transform graph layouts based on device viewport.",
      "Orchestrated smooth fluid animations using Framer Motion for asynchronous state changes.",
    ],
    challenges: [
      "Engineered a two-pass custom layout algorithm to map hierarchical JSON to flat node coordinates.",
      "Solved complex mobile visualization challenges by switching layout strategies at runtime.",
      "Integrated Framer Motion to create polished entrance animations during async AI generation.",
    ],
  },
  
 
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}