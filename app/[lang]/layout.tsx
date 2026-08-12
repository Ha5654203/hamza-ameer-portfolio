import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import "../globals.css";
import SmoothScroll from "@/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { LanguageProvider } from "@/providers/language-provider";
import { Preloader } from "@/components/layout/preloader";
import { CustomCursor } from "@/components/layout/custom-cursor";
import Navbar from "@/components/layout/navbar";
import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getDictionary, getContents, getSharedData } from "@/lib/loaders";

import { TransitionProvider } from "@/providers/transition-provider";

const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const META_DATA: Record<string, { title: string; description: string; ogLocale: string }> = {
  en: {
    title: "Muhammad Hamza Ameer — Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
    ogLocale: "en_US"
  },
  "en-US": {
    title: "Muhammad Hamza Ameer — Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
    ogLocale: "en_US"
  },
  "en-GB": {
    title: "Muhammad Hamza Ameer — Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
    ogLocale: "en_GB"
  },
  tr: {
    title: "Muhammad Hamza Ameer — Enerji Mühendisliği Araştırmacısı",
    description: "Sürdürülebilir atıktan enerjiye sistemler, biyogaz teknolojisi ve enerji verimliliği çözümleri alanında uzmanlaşmış lisans Enerji Mühendisi. UET Peşaver.",
    ogLocale: "tr_TR"
  },
  ja: {
    title: "Muhammad Hamza Ameer — エネルギー工学研究者",
    description: "持続可能な廃棄物エネルギー変換システム、バイオガス技術、エネルギー効率ソリューションを専門とする学部生エネルギーエンジニア。UETペシャワール。",
    ogLocale: "ja_JP"
  },
  id: {
    title: "Muhammad Hamza Ameer — Peneliti Teknik Energi",
    description: "Insinyur Energi sarjana yang berspesialisasi dalam sistem limbah-ke-energi berkelanjutan, teknologi biogas, dan solusi efisiensi energi. UET Peshawar.",
    ogLocale: "id_ID"
  },
  "zh-CN": {
    title: "Muhammad Hamza Ameer — 能源工程研究员",
    description: "专注于可持续废物转能源系统、沼气技术和能源效率解决方案的本科能源工程师。UET白沙瓦。",
    ogLocale: "zh_CN"
  },
  ur: {
    title: "محمد حمزہ امیر — توانائی انجینئرنگ محقق",
    description: "پائیدار فضلہ سے توانائی کے نظام، بائیوگیس ٹیکنالوجی اور توانائی کی کارکردگی کے حل میں مہارت رکھنے والے انڈرگریجویٹ توانائی انجینئر۔ یو ای ٹی پشاور۔",
    ogLocale: "ur_PK"
  }
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = META_DATA[lang] || META_DATA.en;

  return {
    title: data.title,
    description: data.description,
    verification: {
      google: "WrI6UfG9LEqJ2IEnWhMYjTFau80Wk61wrzo6EkQoM2c",
    },
    alternates: {
      canonical: `https://zain-mughal-brown.vercel.app/${lang}`,
      languages: {
        "en-US": "https://zain-mughal-brown.vercel.app/en-US",
        "en-GB": "https://zain-mughal-brown.vercel.app/en-GB",
        "ja": "https://zain-mughal-brown.vercel.app/ja",
        "id": "https://zain-mughal-brown.vercel.app/id",
        "zh-CN": "https://zain-mughal-brown.vercel.app/zh-CN",
        "ur": "https://zain-mughal-brown.vercel.app/ur",
        "tr": "https://zain-mughal-brown.vercel.app/tr",
        "en": "https://zain-mughal-brown.vercel.app/en",
        "x-default": "https://zain-mughal-brown.vercel.app/en-US"
      }
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://zain-mughal-brown.vercel.app/${lang}`,
      siteName: "Muhammad Hamza Ameer Portfolio",
      locale: data.ogLocale,
      type: "website",
      images: [
        {
          url: `https://zain-mughal-brown.vercel.app/image.png`,
          width: 1200,
          height: 630,
          alt: "Muhammad Hamza Ameer Portfolio Preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [`https://zain-mughal-brown.vercel.app/image.png`],
    }
  };
}

export function generateStaticParams() {
  return [
    { lang: 'en' },
    { lang: 'tr' },
    { lang: 'en-US' },
    { lang: 'en-GB' },
    { lang: 'ja' },
    { lang: 'id' },
    { lang: 'zh-CN' },
    { lang: 'ur' }
  ];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const [dictionary, contents, shared] = await Promise.all([
    getDictionary(lang),
    getContents(lang),
    getSharedData(),
  ]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Muhammad Hamza Ameer",
    "jobTitle": "Energy Engineering Researcher",
    "url": `https://zain-mughal-brown.vercel.app/${lang}`,
    "sameAs": [
      "https://www.linkedin.com/in/hamza-ameer-519318381?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "https://wa.me/923012411381"
    ],
    "knowsAbout": [
      "Energy Audit",
      "Load Calculation",
      "Biogas Technology",
      "Waste-to-Energy Systems",
      "Energy Conservation",
      "Energy Efficiency",
      "Solidworks",
      "AutoCAD",
      "MATLAB",
      "Sustainable Engineering"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chashma Barrage, Mianwali",
      "addressRegion": "Punjab",
      "addressCountry": "Pakistan"
    }
  };

  return (
    <html lang={lang} suppressHydrationWarning>
      <body suppressHydrationWarning className={`${inter.variable} ${syne.variable} font-sans bg-background text-foreground antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <LanguageProvider lang={lang} dictionary={dictionary} contents={contents} shared={shared}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
          >
            <TransitionProvider>
              <CustomCursor />
              <Preloader />
              <SmoothScroll>
                <Navbar />
                {children}
              </SmoothScroll>
            </TransitionProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
