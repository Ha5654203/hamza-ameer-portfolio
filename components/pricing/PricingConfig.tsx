// PricingConfig.tsx — edit here ONLY. Never touch animation/component code to update content.

export const cardStack = [
  {
    id: "landing-page",
    label: "WEBSITE",
    title: "LANDING PAGE",
    image: "/images/landing-page.jpg",
    bg: "black" as const,
    tagline: "Fast. Sharp. Memorable.",
    startingAt: "From $300",
  },
  {
    id: "full-stack",
    label: "FULL STACK",
    title: "FULL STACK APP",
    image: "/images/full-stack.jpg",
    bg: "white" as const,
    tagline: "End-to-end. Production ready.",
    startingAt: "From $1,200",
  },
  {
    id: "chrome-extension",
    label: "BROWSER TOOL",
    title: "CHROME EXTENSION",
    image: "/images/extension.jpg",
    bg: "black" as const,
    tagline: "Your browser. Custom logic.",
    startingAt: "From $900",
  },
  {
    id: "cli-npm",
    label: "DEV TOOLING",
    title: "CLI / NPM PACKAGE",
    image: "/images/cli.jpg",
    bg: "white" as const,
    tagline: "Dev tooling. Scalable CLI.",
    startingAt: "From $700",
  },
];

export type ConfigStepType = "single-select" | "multi-select" | "slider" | "toggle";

export interface ConfigStep {
  id: string;
  question: string;
  type: ConfigStepType;
  options: string[];
  hint?: string;
}

export const configSteps: ConfigStep[] = [
  {
    id: "build-type",
    question: "What do you need built?",
    type: "single-select",
    options: [
      "Landing Page",
      "Portfolio",
      "Full Web App",
      "E-commerce",
      "Custom Tool",
      "Chrome Extension",
      "CLI / NPM Package",
    ],
    hint: "Choose the primary type of project you want shipped.",
  },
  {
    id: "scope",
    question: "Scope",
    type: "single-select",
    options: ["Frontend only", "Backend only", "Full stack"],
    hint: "Select the required architectural layers.",
  },
  {
    id: "pages",
    question: "How many pages?",
    type: "slider",
    options: ["1", "2-5", "6-10", "10+"],
    hint: "More pages means more layouts and content sections.",
  },
  {
    id: "animation-level",
    question: "Animation level",
    type: "single-select",
    options: ["None", "Light", "Medium", "Heavy"],
    hint: "Choose visual fidelity and layout animation depth.",
  },
  {
    id: "animation-types",
    question: "Which animation types do you want?",
    type: "multi-select",
    options: [
      "Scroll-triggered",
      "Hover micro-interactions",
      "Page transitions",
      "Cursor-follow effects",
      "Text reveal / blur-in",
      "Parallax",
      "SVG path drawing",
      "3D / WebGL motion",
    ],
    hint: "Pick custom visual micro-interactions.",
  },
  {
    id: "custom-elements",
    question: "Customized element types",
    type: "multi-select",
    options: [
      "Custom buttons",
      "Custom form fields",
      "Custom dropdowns/selects",
      "Custom scrollbar",
      "Custom loaders/preloaders",
      "Custom tooltips",
      "Custom modals/popups",
    ],
    hint: "Choose elements requiring tailored stylesheets.",
  },
  {
    id: "cms",
    question: "Do you need a CMS?",
    type: "toggle",
    options: ["No CMS", "Yes — add CMS"],
    hint: "Enable dynamic content management.",
  },
  {
    id: "3d-objects",
    question: "Add 3D objects/elements to the site?",
    type: "toggle",
    options: ["No 3D", "Yes — add 3D (Three.js/WebGL)"],
    hint: "Integrate fully custom 3D mesh components.",
  },
  {
    id: "audio-interaction",
    question: "Music/audio interaction with the website?",
    type: "toggle",
    options: ["No audio", "Yes — add sound design/audio reactivity"],
    hint: "Add immersive click soundscapes or reactive ambient noise.",
  },
  {
    id: "custom-cursor",
    question: "Custom cursor design?",
    type: "toggle",
    options: ["No", "Yes"],
    hint: "Custom graphic following the mouse path.",
  },
  {
    id: "feel",
    question: "Should the site feel alive or static?",
    type: "single-select",
    options: ["Static", "Interactive & animated"],
    hint: "Determine visual interactivity model.",
  },
  {
    id: "navigation",
    question: "Navigation style",
    type: "single-select",
    options: ["Single-page scroll", "Multi-page with menu bar"],
    hint: "Layout routing scheme.",
  },
  {
    id: "hosting-domain",
    question: "Hosting & Domain",
    type: "multi-select",
    options: [
      "I have hosting",
      "I have a domain",
      "Manage hosting for me",
      "Manage domain for me",
    ],
    hint: "Managed hosting is set up and configured by Zain.",
  },
];

export const pricing = {
  base: {
    "Landing Page": 300,
    "Portfolio": 400,
    "Full Web App": 1200,
    "E-commerce": 1500,
    "Custom Tool": 1800,
    "Chrome Extension": 900,
    "CLI / NPM Package": 700,
  } as Record<string, number>,
  scopeMultiplier: {
    "Frontend only": 1,
    "Backend only": 1.1,
    "Full stack": 1.6,
  } as Record<string, number>,
  pageMultiplier: {
    "1": 1,
    "2-5": 1.25,
    "6-10": 1.6,
    "10+": 2.2,
  } as Record<string, number>,
  animationAddOn: {
    "None": 0,
    "Light": 100,
    "Medium": 300,
    "Heavy": 700,
  } as Record<string, number>,
  animationTypeFee: {
    "Scroll-triggered": 50,
    "Hover micro-interactions": 40,
    "Page transitions": 80,
    "Cursor-follow effects": 60,
    "Text reveal / blur-in": 40,
    "Parallax": 70,
    "SVG path drawing": 90,
    "3D / WebGL motion": 250,
  } as Record<string, number>,
  customElementFee: {
    "Custom buttons": 30,
    "Custom form fields": 50,
    "Custom dropdowns/selects": 50,
    "Custom scrollbar": 60,
    "Custom loaders/preloaders": 70,
    "Custom tooltips": 30,
    "Custom modals/popups": 80,
  } as Record<string, number>,
  cmsFee: 500,
  threeDFee: 600,
  audioInteractionFee: 350,
  customCursorFee: 100,
  hostingFee: 150,
  domainFee: 50,
};

export const socialLinks = [
  { label: "WhatsApp", href: "https://whatsapp.com/channel/0029VbBUVv35fM5eAnXw3w2D" },
  { label: "Skool", href: "https://www.skool.com/@zain-ali-2909" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zain-ali-2909" },
  { label: "GitHub", href: "https://github.com/devmughal8" },
];

export const footerLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Projects", href: "/#projects" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Contact", href: "/#contact" },
  { label: "Community", href: "/community" },
  { label: "Pricing", href: "/pricing" },
];
