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
    title: "Zain Ali Mughal — Experienced Full-Stack Web Developer",
    description: "Full-Stack Web Developer with 5 years of experience building production-ready websites, web applications, and developer tools. Founder of mughal.dev.",
    ogLocale: "en_US"
  },
  "en-US": {
    title: "Zain Ali Mughal — Experienced Full-Stack Web Developer",
    description: "Full-Stack Web Developer with 5 years of experience building production-ready websites, web applications, and developer tools. Founder of mughal.dev.",
    ogLocale: "en_US"
  },
  "en-GB": {
    title: "Zain Ali Mughal — Experienced Full-Stack Web Developer",
    description: "Full-Stack Web Developer with 5 years of experience building production-ready websites, web applications, and developer tools. Founder of mughal.dev.",
    ogLocale: "en_GB"
  },
  tr: {
    title: "Zain Ali Mughal — Deneyimli Full-Stack Web Geliştirici",
    description: "Üretim kullanıma hazır web siteleri, uygulamalar ve geliştirici araçları inşa eden 5 yıllık deneyime sahip Full-Stack Web Geliştirici. mughal.dev'in kurucusu.",
    ogLocale: "tr_TR"
  },
  ja: {
    title: "Zain Ali Mughal — 実務5年目の経験豊富なフルスタックWeb開発者",
    description: "本番環境に対応したWebサイト、アプリケーション、開発者ツールを構築する5年間の実務経験を持つフルスタックWeb開発者。mughal.devの創設者兼リードエンジニア。",
    ogLocale: "ja_JP"
  },
  id: {
    title: "Zain Ali Mughal — Developer Web Full-Stack Berpengalaman",
    description: "Full-Stack Web Developer dengan 5 tahun pengalaman membangun situs web, aplikasi web, dan alat pengembang siap produksi. Pendiri mughal.dev.",
    ogLocale: "id_ID"
  },
  "zh-CN": {
    title: "Zain Ali Mughal — 资深全栈 Web 软件开发工程师",
    description: "拥有5年端到端构建生产就绪网站、Web应用程序和开发者工具实操经验的高性能全栈Web软件开发工程师，mughal.dev社区创始人。",
    ogLocale: "zh_CN"
  },
  ur: {
    title: "زین علی مغل — تجربہ کار فل اسٹیک ویب سافٹ ویئر ڈیولپر",
    description: "پروڈکشن کے لیے تیار ویب سائٹس، ویب ایپلی کیشنز، اور ڈیولپر ٹولز بنانے کا 5 سالہ عملی تجربہ رکھنے والے فل اسٹیک ویب سافٹ ویئر ڈیولپر اور mughal.dev کے بانی۔",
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
      siteName: "Zain Ali Mughal Portfolio",
      locale: data.ogLocale,
      type: "website",
      images: [
        {
          url: `https://zain-mughal-brown.vercel.app/image.png`,
          width: 1200,
          height: 630,
          alt: "Zain Ali Mughal Portfolio Preview",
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
    "name": "Zain Ali Mughal",
    "jobTitle": "Full-Stack Web Developer",
    "url": `https://zain-mughal-brown.vercel.app/${lang}`,
    "sameAs": [
      "https://github.com/usernamezain",
      "https://linkedin.com/in/zainali-mughal",
      "https://www.skool.com/@zain-ali-2909"
    ],
    "knowsAbout": [
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TailwindCSS",
      "GSAP",
      "Three.js",
      "Electron",
      "Chrome Extensions",
      "Prompt Engineering"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gujrat",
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
