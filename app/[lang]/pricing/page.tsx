import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { PricingClient } from "@/components/pricing/pricing-client";

const METADATA_LOCALES: Record<string, { title: string; description: string }> = {
  en: {
    title: "Pricing — Zain Ali Mughal | Full-Stack Web Developer",
    description: "Transparent pricing for websites, full-stack apps, e-commerce, portfolios, and custom tools. Configure your build and get an instant price estimate.",
  },
  "en-US": {
    title: "Pricing — Zain Ali Mughal | Full-Stack Web Developer",
    description: "Transparent pricing for websites, full-stack apps, e-commerce, portfolios, and custom tools. Configure your build and get an instant price estimate.",
  },
  "en-GB": {
    title: "Pricing — Zain Ali Mughal | Full-Stack Web Developer",
    description: "Transparent pricing for websites, full-stack apps, e-commerce, portfolios, and custom tools. Configure your build and get an instant price estimate.",
  },
  tr: {
    title: "Fiyatlandırma — Zain Ali Mughal | Full-Stack Web Geliştirici",
    description: "Web siteleri, tam yığın uygulamalar, e-ticaret, portföyler ve özel araçlar için şeffaf fiyatlandırma.",
  },
  ja: {
    title: "料金プラン — Zain Ali Mughal | フルスタックWeb開発者",
    description: "Webサイト、フルスタックアプリ、ECサイト、ポートフォリオ、カスタムツールの透明な料金体系。",
  },
  id: {
    title: "Harga — Zain Ali Mughal | Pengembang Web Full-Stack",
    description: "Harga transparan untuk situs web, aplikasi full-stack, e-commerce, portofolio, dan alat khusus.",
  },
  "zh-CN": {
    title: "定价 — Zain Ali Mughal | 全栈 Web 开发者",
    description: "网站、全栈应用、电子商务、作品集和自定义工具的透明定价体系。",
  },
  ur: {
    title: "قیمتیں — Zain Ali Mughal | فل اسٹیک ویب ڈویلپر",
    description: "ویب سائٹس، فل اسٹیک ایپس، ای کامرس، پورٹ فولیو اور کسٹم ٹولز کے لیے شفاف قیمتیں۔",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const data = METADATA_LOCALES[lang] || METADATA_LOCALES["en-US"];

  return {
    title: data.title,
    description: data.description,
    alternates: {
      canonical: `https://mughal.dev/${lang}/pricing`,
      languages: {
        "en-US": "https://mughal.dev/en-US/pricing",
        "en-GB": "https://mughal.dev/en-GB/pricing",
        tr: "https://mughal.dev/tr/pricing",
        ja: "https://mughal.dev/ja/pricing",
        id: "https://mughal.dev/id/pricing",
        "zh-CN": "https://mughal.dev/zh-CN/pricing",
        ur: "https://mughal.dev/ur/pricing",
        en: "https://mughal.dev/en/pricing",
        "x-default": "https://mughal.dev/en-US/pricing",
      },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://mughal.dev/${lang}/pricing`,
      siteName: "Mughal.dev — Zain Ali Mughal",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
    },
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    name: "Zain Ali Mughal — Web Development Pricing",
    description: "Transparent pricing for web development services including landing pages, full-stack apps, e-commerce, and custom tools.",
    url: `https://mughal.dev/${lang}/pricing`,
    seller: {
      "@type": "Person",
      name: "Zain Ali Mughal",
      url: `https://mughal.dev/${lang}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PricingClient />
    </>
  );
}
