// PricingConfig.tsx — edit here ONLY. Never touch animation/component code to update content.

export interface PricingCard {
  id: string;
  label: string;
  title: string;
  image?: string;
  bg: "black" | "white";
  tagline: string;
  startingAt: string;
  features: string[];
}

export const pricingCards: PricingCard[] = [
  {
    id: "micro-site",
    label: "MICRO-SITE",
    title: "STARTER MICRO-SITE",
    bg: "white",
    tagline: "Clean, essential, low-budget web presence.",
    startingAt: "From $150",
    features: [
      "Single-page responsive layout",
      "Fast page loads (static HTML/CSS)",
      "Essential business or contact details",
      "Functional contact form",
      "Self-managed hosting ready"
    ]
  },
  {
    id: "personal-portfolio",
    label: "PORTFOLIO",
    title: "PERSONAL PORTFOLIO",
    bg: "black",
    tagline: "Express your unique personal brand.",
    startingAt: "From $350",
    features: [
      "Up to 3 pages / sections",
      "Framer Motion animations",
      "Resume download integration",
      "Basic SEO setup",
      "Custom domain connection ready"
    ]
  },
  {
    id: "interactive-portfolio",
    label: "CREATIVE",
    title: "INTERACTIVE PORTFOLIO",
    bg: "white",
    tagline: "Premium visual interactive showcase.",
    startingAt: "From $600",
    features: [
      "GSAP scroll-triggered timelines",
      "Elastic hover & text reveals",
      "Custom tracking cursor logic",
      "Seamless dark/light theme switch",
      "Modern client page transitions"
    ]
  },
  {
    id: "landing-page",
    label: "MARKETING",
    title: "LANDING PAGE",
    bg: "black",
    tagline: "High converting single-page app.",
    startingAt: "From $300",
    features: [
      "1 section-rich converting page",
      "Strong call-to-action blocks",
      "Responsive contact/capture forms",
      "Optimized assets for fast loading",
      "Newsletter sign-up integration"
    ]
  },
  {
    id: "premium-landing",
    label: "MARKETING+",
    title: "PREMIUM LANDING",
    bg: "white",
    tagline: "Aesthetic immersive marketing page.",
    startingAt: "From $550",
    features: [
      "GSAP scroll timeline triggers",
      "Custom Webpack/Vite loaders",
      "Premium micro-interactions",
      "A/B testing readiness structure",
      "Google Analytics & pixel events"
    ]
  },
  {
    id: "ecommerce-starter",
    label: "E-SHOP",
    title: "E-COMMERCE STARTER",
    bg: "black",
    tagline: "Sell online with zero friction.",
    startingAt: "From $850",
    features: [
      "Up to 10 standard products",
      "Stripe payment gateway",
      "Simple CMS configuration",
      "Order notifications system",
      "Secure admin control panel"
    ]
  },
  {
    id: "premium-ecommerce",
    label: "ENTERPRISE",
    title: "PREMIUM E-COMMERCE",
    bg: "white",
    tagline: "Full-scale online store experience.",
    startingAt: "From $1,500",
    features: [
      "Unlimited products & catalogs",
      "Custom cart & checkout flow",
      "User accounts and login systems",
      "Advanced filtering & product search",
      "CRM & email marketing sync"
    ]
  },
  {
    id: "saas-website",
    label: "SAAS",
    title: "SAAS MARKETING",
    bg: "black",
    tagline: "Convert visitors into active users.",
    startingAt: "From $800",
    features: [
      "Dynamic interactive pricing table",
      "Detailed FAQ & resources pages",
      "Visual feature breakdowns",
      "Email capture & newsletter setups",
      "Highly optimized SEO pages"
    ]
  },
  {
    id: "saas-dashboard",
    label: "APP MVP",
    title: "SAAS DASHBOARD MVP",
    bg: "white",
    tagline: "Production-ready functional dashboard.",
    startingAt: "From $1,800",
    features: [
      "React/Next.js dashboard structure",
      "NextAuth/Supabase authentication",
      "Database schema integration",
      "Interactive data charts & stats",
      "Secure external API hooks"
    ]
  },
  {
    id: "basic-extension",
    label: "UTILITY",
    title: "BASIC EXTENSION",
    bg: "black",
    tagline: "Inject scripts, automate simple task.",
    startingAt: "From $450",
    features: [
      "Popup graphical interface",
      "Custom background scripting",
      "Chrome storage API persistence",
      "Minor website automations",
      "Manifest V3 compliant code"
    ]
  },
  {
    id: "premium-extension",
    label: "BROWSER SAAS",
    title: "ADVANCED EXTENSION",
    bg: "white",
    tagline: "Robust SaaS inside the web browser.",
    startingAt: "From $900",
    features: [
      "Custom sidebar & options pages",
      "Third-party API integration",
      "User licensing & payments check",
      "Real-time state synchronization",
      "Chrome Web Store publishing"
    ]
  },
  {
    id: "cli-tool",
    label: "DEV TOOLING",
    title: "CLI / NPM PACKAGE",
    bg: "black",
    tagline: "For developers, by developers.",
    startingAt: "From $400",
    features: [
      "Interactive prompt-driven menus",
      "Auto-update checks & configurations",
      "Full TypeScript configuration",
      "NPM registry automated publish",
      "Clean README & test framework"
    ]
  },
  {
    id: "backend-api",
    label: "BACKEND",
    title: "BACKEND API SERVICE",
    bg: "white",
    tagline: "Scalable, secure, and fast endpoints.",
    startingAt: "From $700",
    features: [
      "Node.js / Express or Bun microservice",
      "PostgreSQL / MongoDB database integration",
      "JWT auth, cors, and rate limiting",
      "Comprehensive Swagger API docs",
      "Dockerization and CI/CD setup"
    ]
  },
  {
    id: "webgl-3d",
    label: "WEBGL",
    title: "3D WEBGL EXPERIENCE",
    bg: "black",
    tagline: "Mind-blowing 3D interactive site.",
    startingAt: "From $2,500",
    features: [
      "Three.js / React Three Fiber setup",
      "Custom 3D model loaders & shaders",
      "Audio-reactive ambient movements",
      "Interactive physics & cursor mouse effects",
      "Failsafes & performance optimized"
    ]
  }
];

export const cardStack = pricingCards; // alias for safety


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
