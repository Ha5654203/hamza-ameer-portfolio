import React from "react";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { PricingClient } from "@/components/pricing/pricing-client";

const METADATA_LOCALES: Record<string, { title: string; description: string }> = {
  en: {
    title: "Muhammad Hamza Ameer | Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
  },
  "en-US": {
    title: "Muhammad Hamza Ameer | Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
  },
  "en-GB": {
    title: "Muhammad Hamza Ameer | Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in sustainable waste-to-energy systems, biogas technology, and energy efficiency solutions. UET Peshawar.",
  },
  tr: {
    title: "Muhammad Hamza Ameer | Enerji Mühendisliği Araştırmacısı",
    description: "Sürdürülebilir atıktan enerjiye sistemler, biyogaz teknolojisi ve enerji verimliliği alanında uzmanlaşmış lisans Enerji Mühendisi.",
  },
  ja: {
    title: "Muhammad Hamza Ameer | エネルギー工学研究者",
    description: "持続可能な廃棄物エネルギー変換システム、バイオガス技術、エネルギー効率ソリューションを専門とする学部生エネルギーエンジニア。",
  },
  id: {
    title: "Muhammad Hamza Ameer | Peneliti Teknik Energi",
    description: "Mahasiswa Teknik Energi yang mengkhususkan diri dalam sistem limbah-ke-energi berkelanjutan, teknologi biogas, dan solusi efisiensi energi.",
  },
  "zh-CN": {
    title: "Muhammad Hamza Ameer | 能源工程研究员",
    description: "专注于可持续废物转能源系统、沼气技术和能源效率解决方案的本科能源工程师。",
  },
  ur: {
    title: "محمد حمزہ امیر | توانائی انجینئرنگ محقق",
    description: "پائیدار فضلہ سے توانائی، بائیوگیس ٹیکنالوجی اور توانائی کی کارکردگی میں مہارت رکھنے والے انڈرگریجویٹ توانائی انجینئر۔",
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
      canonical: `https://zain-mughal-brown.vercel.app/${lang}/pricing`,
      languages: {
        "en-US": "https://zain-mughal-brown.vercel.app/en-US/pricing",
        "en-GB": "https://zain-mughal-brown.vercel.app/en-GB/pricing",
        tr: "https://zain-mughal-brown.vercel.app/tr/pricing",
        ja: "https://zain-mughal-brown.vercel.app/ja/pricing",
        id: "https://zain-mughal-brown.vercel.app/id/pricing",
        "zh-CN": "https://zain-mughal-brown.vercel.app/zh-CN/pricing",
        ur: "https://zain-mughal-brown.vercel.app/ur/pricing",
        en: "https://zain-mughal-brown.vercel.app/en/pricing",
        "x-default": "https://zain-mughal-brown.vercel.app/en-US/pricing",
      },
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: `https://zain-mughal-brown.vercel.app/${lang}/pricing`,
      siteName: "Muhammad Hamza Ameer Portfolio",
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
    name: "Muhammad Hamza Ameer — Energy Engineering Researcher",
    description: "Undergraduate Energy Engineer specializing in waste-to-energy systems, biogas technology, and energy efficiency solutions.",
    url: `https://zain-mughal-brown.vercel.app/${lang}/pricing`,
    seller: {
      "@type": "Person",
      name: "Muhammad Hamza Ameer",
      url: `https://zain-mughal-brown.vercel.app/${lang}`,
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
