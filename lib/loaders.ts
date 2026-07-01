import 'server-only';
import type { Locale } from './i18n';
import type enDict from '@/dictionaries/en.json';
import type enContent from '@/contents/en.json';
import type sharedContent from '@/contents/shared.json';

export type DictionaryType = typeof enDict;
export type ContentLanguageType = typeof enContent;
export type SharedDataType = typeof sharedContent;

type Loader<T> = () => Promise<T>;

const dictionaries: Record<Locale, Loader<DictionaryType>> = {
    en: () => import('@/dictionaries/en.json').then((m) => m.default),
    tr: () => import('@/dictionaries/tr.json').then((m) => m.default),
    "en-US": () => import('@/dictionaries/en-US.json').then((m) => m.default),
    "en-GB": () => import('@/dictionaries/en-GB.json').then((m) => m.default),
    ja: () => import('@/dictionaries/ja.json').then((m) => m.default),
    id: () => import('@/dictionaries/id.json').then((m) => m.default),
    "zh-CN": () => import('@/dictionaries/zh-CN.json').then((m) => m.default),
    ur: () => import('@/dictionaries/ur.json').then((m) => m.default),
};

const contents: Record<Locale, Loader<ContentLanguageType>> = {
    en: () => import('@/contents/en.json').then((m) => m.default),
    tr: () => import('@/contents/tr.json').then((m) => m.default),
    "en-US": () => import('@/contents/en-US.json').then((m) => m.default),
    "en-GB": () => import('@/contents/en-GB.json').then((m) => m.default),
    ja: () => import('@/contents/ja.json').then((m) => m.default),
    id: () => import('@/contents/id.json').then((m) => m.default),
    "zh-CN": () => import('@/contents/zh-CN.json').then((m) => m.default),
    ur: () => import('@/contents/ur.json').then((m) => m.default),
};

export const getDictionary = (locale: Locale): Promise<DictionaryType> => dictionaries[locale]();
export const getContents = (locale: Locale): Promise<ContentLanguageType> => contents[locale]();
export const getSharedData = (): Promise<SharedDataType> => import('@/contents/shared.json').then((m) => m.default);
