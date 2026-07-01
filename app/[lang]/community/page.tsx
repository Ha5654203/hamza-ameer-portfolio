import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { CommunityClient } from "@/components/sections/community-client";

const METADATA_LOCALES: Record<string, { title: string; description: string; name: string }> = {
  en: {
    title: "Mughal.dev AI Community — Learn Prompt & Vibe Coding",
    description: "Join Zain Ali Mughal's AI Orchestration community. Master prompt engineering, Vibe Coding, solution building, and Chrome extensions.",
    name: "MUGHAL.DEV AI Community"
  },
  tr: {
    title: "Mughal.dev Yapay Zeka Topluluğu — Vibe Coding & Prompt",
    description: "Zain Ali Mughal'in Yapay Zeka Orkestrasyon topluluğuna katılın. İstem mühendisliği, Vibe Coding ve Chrome uzantılarını öğrenin.",
    name: "MUGHAL.DEV Yapay Zeka Topluluğu"
  },
  ja: {
    title: "Mughal.dev AIコミュニティ — プロンプト設計と自動化の学習",
    description: "AIオーケストレーションコミュニティ。プロンプトエンジニアリング、Vibe Coding、ソリューション構築、Chrome拡張機能を習得。",
    name: "MUGHAL.DEV AIコミュニティ"
  },
  id: {
    title: "Komunitas AI Mughal.dev — Belajar Prompt & Vibe Coding",
    description: "Bergabunglah dengan komunitas Orkestrasi AI. Kuasai rekayasa prompt, Vibe Coding, pembangunan solusi, dan ekstensi Chrome.",
    name: "Komunitas AI MUGHAL.DEV"
  },
  "zh-CN": {
    title: "Mughal.dev AI 协同开发社区 — 提示词与 Vibe Coding",
    description: "加入 Zain Ali Mughal 的 AI 协同开发社区。掌握提示词工程、氛围编码、解决方案构建和 Chrome 浏览器插件开发。",
    name: "MUGHAL.DEV AI 协同开发社区"
  },
  ur: {
    title: "Mughal.dev اے آئی کمیونٹی — پرامپٹ ڈیزائن اور وائب کوڈنگ",
    description: "اے آئی اورکیسٹریشن کمیونٹی میں شامل ہوں۔ پرامپٹ انجینئرنگ، وائب کوڈنگ، سلوشن بلڈنگ، اور کروم ایکسٹینشنز سیکھیں۔",
    name: "MUGHAL.DEV اے آئی کمیونٹی"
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
      "name": "Zain Ali Mughal",
      "url": `https://mughal.dev/${lang}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "MUGHAL.DEV",
      "logo": {
        "@type": "ImageObject",
        "url": "https://mughal.dev/logo.png"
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
