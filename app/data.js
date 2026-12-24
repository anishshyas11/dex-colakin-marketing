import { Layers, FileText, Users, Bot, BarChart3, Activity } from "lucide-react";

export const nav = [
  { label: "Why DeX", href: "#why" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
export const hero = {
  eyebrow: "DeX by Colakin",
  title: "From idea to production on one agentic platform",
  subtitle: "DeX is where an entire IT delivery team works together across the full software development lifecycle.",
  primary: { label: "See how it works", href: "#how" },
  secondary: { label: "Explore features", href: "#features" },
};
export const features = [
  { icon: Layers, title: "Full lifecycle", text: "Run the whole software development lifecycle inside one platform." },
  { icon: FileText, title: "Spec-driven", text: "Describe the business problem in plain English and DeX translates it into a spec." },
  { icon: Users, title: "One shared workspace", text: "People and AI agents work against one shared spec and one shared codebase." },
  { icon: Bot, title: "DeX AI assistant", text: "Contextual support built directly into the Dashboard." },
  { icon: BarChart3, title: "Portfolio analysis", text: "Review health scores, coverage gaps and project status." },
  { icon: Activity, title: "Specs and telemetry", text: "Generate BRD, SRD and FSD documents and surface real-time telemetry." },
];
export const steps = [
  { title: "Get sandbox access", text: "Try DeX against a real or representative problem, without production risk." },
  { title: "Define the problem", text: "Describe what you need in plain English." },
  { title: "Deliver", text: "DeX and the assigned partners take it from there." },
];
export const faqs = [
  { q: "What is DeX?", a: "A single agentic platform for the full software development lifecycle." },
  { q: "Is DeX a code-completion tool?", a: "No. It is a platform for the whole delivery team, from idea to production." },
  { q: "Who is behind DeX?", a: "Colakin, which operates across Australia, India and the United States." },
];
// Add an official email to show the email button.
export const contact = { title: "Bring your next project to DeX", text: "Start with the business problem, described in plain English.", email: "" };
