export type Locale = 'en' | 'tr' | 'en-US' | 'en-GB' | 'ja' | 'id' | 'zh-CN' | 'ur';

const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'tr', 'en-US', 'en-GB', 'ja', 'id', 'zh-CN', 'ur'] as const;
export const DEFAULT_LOCALE: Locale = 'en';

export function isValidLocale(locale: string): locale is Locale {
    return (SUPPORTED_LOCALES as readonly string[]).includes(locale);
}
