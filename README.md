# 🌐 Zain Ali Mughal — Awwwards-Grade Interactive Portfolio & Pricing System

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS%20v4-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP / ScrollTrigger](https://img.shields.io/badge/GSAP%20/%20ScrollTrigger-3.12-green?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com/)
[![Lenis Smooth Scroll](https://img.shields.io/badge/Lenis%20Scroll-1.1-lightgrey?style=for-the-badge&logo=react)](https://github.com/darkroomengineering/lenis)
[![i18n Supported](https://img.shields.io/badge/Locales-8%20Languages-orange?style=for-the-badge&logo=googletranslate&logoColor=white)](#-multi-language-i18n-setup)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](#-license)

An open-source, highly interactive, production-ready developer showcase and custom pricing calculator system built with Next.js, TS, GSAP, and Framer Motion. Engineered with high-contrast monochromatic aesthetics, micro-interactions, responsive physics, internationalization, and strict technical SEO compliance.

---

## 🎨 Design & Interaction Pillars

### 1. Curved Bulge Fullscreen Navigation Menu
Inspired by Poppr’s fluid organic wipes, the navigation utilizes an overlay container driven by **GSAP** and **SplitType**:
- **SVG Morphing Wipe:** Animates path coordinates dynamically from flat, to bulging (`OPEN_BULGE`), to fully stretched (`OPEN_FULL`) on menu toggle.
- **Elastic Stagger Reveal:** Text links are split into characters and staggered elastically (`elastic.out(1, 0.25)`) while contact details slide upwards.
- **Wave Ripple Hover:** Moving the mouse over menu links staggers character positions from left to right, creating a wiggling elastic wave.

### 2. Scroll-Pinned Interactive Card Stack Hero (`/pricing`)
A pricing stack section pinned to the viewport using ScrollTrigger:
- **Imperative Z-Index Manager:** Calculates user progress `self.progress * (total - 1)` and adjusts cards dynamically so the front card slides out upward while subsequent items ease forward.
- **Grayscale Layout & Zoom:** Displays grayscale project preview images on the right of the cards that scale elastically on hover. Hides fallbacks gracefully if the asset fails to load.

### 3. Interactive Pricing Configurator (`/pricing`)
A multi-step custom calculator mapping features directly to a budget estimate:
- Supports single-select buttons, multi-select checkboxes, toggle widgets, and slider inputs.
- Computes dynamic budget ranges (min/max estimates) and detailed billing breakdowns based on base project types, multipliers, custom animations, 3D/audio plugins, and hosting tiers.

### 4. Monochromatic High-Contrast Style
Minimalist design utilizing tailored color palettes (`bg-background` and `text-foreground`), dynamic grid overlays, and subtle particle backdrops (`InteractiveParticles`) supporting dark and light theme toggles.

---

## ⚙️ How It Works (System Architecture)

```mermaid
graph TD
    A[Browser Request] --> B[i18n Subfolder Router /[lang]]
    B --> C{Locale Validator}
    C -- Valid --> D[Dynamic Dictionaries Loader]
    C -- Invalid --> E[Redirect/404 Page]
    D --> F[Layout Wrapper]
    F --> G[Smooth Scroll Provider - Lenis]
    F --> H[Transition Provider - Framer Motion]
    G --> I[Page Render: Home, Pricing, Community]
```

### 1. Multi-Language (i18n) Setup
Route directories are structured under `app/[lang]`. Supported segments:
- **`/en`** / **`/en-US`** (English US) / **`/en-GB`** (English UK)
- **`/tr`** (Türkçe)
- **`/ja`** (日本語)
- **`/id`** (Indonesia)
- **`/zh-CN`** (简体中文)
- **`/ur`** (اردو)

A localized dictionary is loaded server-side by checking the `lang` routing parameter against `lib/loaders.ts`.

### 2. Lifecycles & Animation Threads (`@gsap/react`)
To ensure smooth frame updates and prevent memory leaks, animations are bound to react references using the official `@gsap/react` `useGSAP` hook:
- Timeline triggers, ScrollTriggers, and scroll pinning are garbage-collected automatically on page unmount.
- Navigating pages triggers exit transitions via `TransitionProvider` before routing. Lenis smooth scroll popstate hooks automatically catch hash parameters (like `/en#stack`) and trigger offset scrolls once page animations settle.

### 3. Core Directory Layout
```text
├── app/
│   ├── [lang]/
│   │   ├── community/    # Server Wrapper & SEO Schema Markup
│   │   ├── pricing/      # Pricing Hero Stack & Configurator
│   │   ├── layout.tsx    # Alternate Metadata & Root i18n
│   │   └── page.tsx      # Landing Section wrappers (id references)
│   ├── robots.ts         # Robots.txt Dynamic Config
│   └── sitemap.ts        # Sitemap Alternate Mappings (8 Locales)
├── components/
│   ├── layout/
│   │   ├── navbar.tsx    # Bulge path SVG & Elastic menu
│   │   └── preloader.tsx # Entrance Wipe
│   ├── pricing/
│   │   ├── CardStack.tsx # Pinned Card stack ScrollTrigger
│   │   └── Configurator.tsx # Calculator logic & layout
│   └── sections/
│       ├── stack.tsx     # Tech Stack grid (Devicons & Simple Icons)
│       └── community-client.tsx # Dynamic forum board
├── contents/             # Shared JSON database file (socials, stack icons)
└── dictionaries/         # Localized translation JSON records
```

---

## 🛠️ Technology Stack

| Technology | Purpose | Documentation |
| :--- | :--- | :--- |
| **Next.js 16 (App Router)** | Framework, SSR & Metadata API | [nextjs.org](https://nextjs.org/) |
| **TypeScript** | Strict typings and interface models | [typescriptlang.org](https://www.typescriptlang.org/) |
| **GSAP & ScrollTrigger** | Pinning, timeline, and path-morph wipes | [greensock.com](https://gsap.com/) |
| **@gsap/react** | React integration wrapper and contextSafe triggers | [npm/@gsap/react](https://www.npmjs.com/package/@gsap/react) |
| **Framer Motion** | Physics-based profile hooks & page transition wraps | [framer.com/motion](https://www.framer.com/motion/) |
| **Lenis Scroll** | High-fidelity smooth scrolling | [github/lenis](https://github.com/darkroomengineering/lenis) |
| **Tailwind CSS v4** | Monochromatic styling & layout grids | [tailwindcss.com](https://tailwindcss.com/) |
| **Simple Icons & Devicons** | Standardized brand vector logos CDN | [simpleicons.org](https://simpleicons.org/) |

---

## 🛡️ Technical SEO Compliance
- **Canonical Alternate Map:** Every page header dynamically injects reciprocal hreflang links mapping to all 8 alternate language variations.
- **Dynamic XML Sitemap (`sitemap.ts`):** Automatically maps URL entry logs for home, community, and pricing routes with cross-language alternates, easing Google indexing processes.
- **Structured Data (JSON-LD Schemas):**
  - `/community` includes `DiscussionForumPosting` mapping forum structures.
  - `/pricing` includes `PriceSpecification` mapping estimate configurations.
  - Root pages include `Person` profiles mapping Zain's details.

---

## 🚀 Installation & Local Run

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- npm or yarn package manager

### Steps
1. **Clone the Repository:**
   ```bash
   git clone https://github.com/devmughal8/kintarowwwards.git
   cd kintarowwwards
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **Verify Production Bundle:**
   ```bash
   npm run build
   ```

The local development interface will be served at `http://localhost:3000`.

---

## 📄 License
This project is open-source software licensed under the **[MIT License](LICENSE)**.

---

<p align="center">
  <sub>❤️ Design Inspired by Awwwards Web Designs • Developed by Zain Ali Mughal</sub>
</p>