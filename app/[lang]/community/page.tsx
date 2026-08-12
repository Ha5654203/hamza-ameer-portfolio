import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { CommunityClient } from "@/components/sections/community-client";

const METADATA_LOCALES: Record<string, { title: string; description: string; name: string }> = {
  en: {
    title: "Muhammad Hamza Ameer — Energy Engineering Research & Projects",
    description: "Connect with Muhammad Hamza Ameer. Explore waste-to-energy research, biogas systems, energy audits, and clean technology.",
    name: "Muhammad Hamza Ameer Research"
  },
  tr: {
    title: "Muhammad Hamza Ameer — Enerji Mühendisliği Araştırmaları",
    description: "Muhammad Hamza Ameer ile iletişime geçin. Atıktan enerjiye araştırma, biyogaz sistemleri ve temiz teknoloji projeleri.",
    name: "Muhammad Hamza Ameer Araştırma"
  },
  ja: {
    title: "Muhammad Hamza Ameer — エネルギー工学研究とプロジェクト",
    description: "Muhammad Hamza Ameerとの連絡。廃棄物エネルギー変換研究、バイオガスシステム、クリーンテクノロジー。",
    name: "Muhammad Hamza Ameer 研究"
  },
  id: {
    title: "Muhammad Hamza Ameer — Penelitian & Proyek Teknik Energi",
    description: "Terhubung dengan Muhammad Hamza Ameer. Penelitian limbah-ke-energi, sistem biogas, audit energi, dan teknologi bersih.",
    name: "Penelitian Muhammad Hamza Ameer"
  },
  "zh-CN": {
    title: "Muhammad Hamza Ameer — 能源工程研究与项目",
    description: "与 Muhammad Hamza Ameer 取得联系。探索废物转能源研究、沼气系统、能源审计和清洁技术。",
    name: "Muhammad Hamza Ameer 研究"
  },
  ur: {
    title: "محمد حمزہ امیر — توانائی انجینئرنگ تحقیق اور پروجیکٹس",
    description: "محمد حمزہ امیر کے ساتھ رابطہ کریں۔ پائیدار فضلہ سے توانائی کی تحقیق، بائیوگیس سسٹمز اور کلین ٹیکنالوجی۔",
    name: "محمد حمزہ امیر ریسرچ"
  }
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const rawLang = (lang === "en-US" || lang === "en-GB") ? "en" : lang;
  const data = METADATA_LOCALES[rawLang] || METADATA_LOCALES.en;

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: `https://mughal.dev/${lang}/community`,
      languages: {
        "en-US": "https://mughal.dev/en-US/community",
        "en-GB": "https://mughal.dev/en-GB/community",
        "tr": "https://mughal.dev/tr/community",
        "ja": "https://mughal.dev/ja/community",
        "id": "https://mughal.dev/id/community",
        "zh-CN": "https://mughal.dev/zh-CN/community",
        "ur": "https://mughal.dev/ur/community",
        "en": "https://mughal.dev/en/community",
        "x-default": "https://mughal.dev/en-US/community"
      }
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://mughal.dev/${lang}/community`,
      siteName: "Mughal.dev AI Community",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
    }
  };
}

export default async function CommunityPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const rawLang = (lang === "en-US" || lang === "en-GB") ? "en" : lang;
  const data = METADATA_LOCALES[rawLang] || METADATA_LOCALES.en;

  const schema = {
    "@context": "https://schema.org",
    "@type": "DiscussionForumPosting",
    "headline": data.title,
    "description": data.description,
    "url": `https://mughal.dev/${lang}/community`,
    "author": {
      "@type": "Person",
      "name": "Muhammad Hamza Ameer",
      "url": `https://zain-mughal-brown.vercel.app/${lang}`
    },
    "publisher": {
      "@type": "Person",
      "name": "Muhammad Hamza Ameer",
      "logo": {
        "@type": "ImageObject",
        "url": "https://zain-mughal-brown.vercel.app/logo.png"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CommunityClient />
    </>
  );
}
