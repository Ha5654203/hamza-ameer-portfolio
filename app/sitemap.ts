import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['en', 'tr', 'en-US', 'en-GB', 'ja', 'id', 'zh-CN', 'ur'];
  
  const languages: Record<string, string> = {};
  const communityLanguages: Record<string, string> = {};
  const pricingLanguages: Record<string, string> = {};
  
  locales.forEach((l) => {
    languages[l] = `https://zain-mughal-brown.vercel.app/${l}`;
    communityLanguages[l] = `https://zain-mughal-brown.vercel.app/${l}/community`;
    pricingLanguages[l] = `https://zain-mughal-brown.vercel.app/${l}/pricing`;
  });

  const baseUrls = locales.map((locale) => ({
    url: `https://zain-mughal-brown.vercel.app/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: locale === 'en-US' || locale === 'en' ? 1.0 : 0.8,
    alternates: {
      languages,
    },
  }));

  const communityUrls = locales.map((locale) => ({
    url: `https://zain-mughal-brown.vercel.app/${locale}/community`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: locale === 'en-US' || locale === 'en' ? 0.9 : 0.7,
    alternates: {
      languages: communityLanguages,
    },
  }));

  const pricingUrls = locales.map((locale) => ({
    url: `https://zain-mughal-brown.vercel.app/${locale}/pricing`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: locale === 'en-US' || locale === 'en' ? 0.95 : 0.75,
    alternates: {
      languages: pricingLanguages,
    },
  }));

  return [...baseUrls, ...communityUrls, ...pricingUrls];
}
