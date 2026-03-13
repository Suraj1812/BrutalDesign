import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  ChartNoAxesColumnIncreasing,
  Handshake,
  Layers3,
  MessageSquareQuote,
  Paintbrush2,
  Rocket,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  accent: string;
  icon: LucideIcon;
};

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
  accent: string;
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  accent: string;
  highlight?: boolean;
  features: string[];
};

export const navItems: NavItem[] = [
  { href: "#features", label: "Features" },
  { href: "#proof", label: "Proof" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const heroStats = [
  { label: "Launch sprint", value: "10 days" },
  { label: "Avg. score lift", value: "+31%" },
  { label: "Design system reuse", value: "82%" },
];

export const featureItems: FeatureItem[] = [
  {
    title: "Package-first foundation",
    description:
      "Next.js App Router, Tailwind, Motion, Lucide, Radix, and Zod wired together as real dependencies.",
    accent: "bg-brand-yellow",
    icon: Rocket,
  },
  {
    title: "Neobrutal tokens",
    description:
      "A tight palette, thick borders, and hard shadows keep every section consistent instead of drifting.",
    accent: "bg-brand-cyan",
    icon: Paintbrush2,
  },
  {
    title: "Punchy motion",
    description:
      "Hover lifts, staggered reveals, and fast transitions add energy without turning the page into syrup.",
    accent: "bg-brand-pink",
    icon: Zap,
  },
  {
    title: "Accessible primitives",
    description:
      "Radix handles the interaction-heavy pieces so the loud visuals still work with keyboards and focus states.",
    accent: "bg-brand-green",
    icon: ShieldCheck,
  },
  {
    title: "Reusable blocks",
    description:
      "Buttons, cards, headings, forms, and layout wrappers are ready to scale into a larger marketing site.",
    accent: "bg-brand-orange",
    icon: Layers3,
  },
  {
    title: "Clear product storytelling",
    description:
      "The homepage structure is already organized around proof, pricing, and action instead of decoration only.",
    accent: "bg-brand-yellow",
    icon: Blocks,
  },
];

export const testimonials: TestimonialItem[] = [
  {
    name: "Rae Mitchell",
    role: "Founder, Draftlane",
    quote:
      "We stopped shipping pretty placeholders and started shipping pages that actually convert.",
    accent: "bg-brand-pink",
  },
  {
    name: "Jon Park",
    role: "Creative Director, Forge Room",
    quote:
      "The brutal design language stayed playful, but the codebase finally felt production-ready.",
    accent: "bg-brand-cyan",
  },
  {
    name: "Amina Yusuf",
    role: "Growth Lead, Snapsend",
    quote:
      "Every section feels loud and clear, and the form flow took almost no time to hook into our pipeline.",
    accent: "bg-brand-green",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$3.5k",
    description: "One polished landing page with a sharp visual system and launch-ready copy rhythm.",
    accent: "bg-brand-yellow",
    features: [
      "Strategy workshop",
      "Hero, feature, proof, FAQ, CTA sections",
      "Responsive polish",
      "Launch handoff",
    ],
  },
  {
    name: "Growth",
    price: "$7.2k",
    description: "A full marketing site foundation with reusable sections and a live contact flow.",
    accent: "bg-brand-cyan",
    highlight: true,
    features: [
      "Up to 5 pages",
      "Reusable neobrutal component system",
      "Motion pass",
      "Analytics and SEO basics",
    ],
  },
  {
    name: "Launch+",
    price: "$12k",
    description: "A bigger content and conversion system for teams shipping fast and iterating often.",
    accent: "bg-brand-orange",
    features: [
      "Content model planning",
      "Blog or case-study structure",
      "Advanced interactions",
      "Post-launch optimization sprint",
    ],
  },
];

export const faqItems = [
  {
    question: "Why not use CDN links for fonts and core libraries?",
    answer:
      "For a Next.js site, packages and next/font are the right baseline because they improve consistency, bundling, and performance without scattering key dependencies across external scripts.",
  },
  {
    question: "Can this grow into a larger site later?",
    answer:
      "Yes. The structure already separates sections, layout components, form logic, and shared tokens so new pages can reuse the same system.",
  },
  {
    question: "Is the contact form real or just a mockup?",
    answer:
      "The starter includes client-side validation with React Hook Form and Zod, plus a server action stub so the submission path is ready to connect to email, CRM, or automation later.",
  },
  {
    question: "Will the loud design hurt accessibility?",
    answer:
      "Not if the system stays disciplined. This starter keeps strong contrast, visible focus states, keyboard-friendly primitives, and reduced-motion-aware animation.",
  },
];

export const socialLinks = [
  {
    label: "Email",
    href: "mailto:hello@brutaldesign.studio",
    icon: MessageSquareQuote,
  },
  {
    label: "Strategy",
    href: "#pricing",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    label: "Partnerships",
    href: "#contact",
    icon: Handshake,
  },
  {
    label: "Showreel",
    href: "#proof",
    icon: Sparkles,
  },
];
