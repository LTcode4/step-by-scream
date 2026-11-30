import { computed, ref } from 'vue';
import zh from './zh';
import en from './en';

export type Locale = 'zh' | 'en';

const MESSAGES = { zh, en };
const HTML_LANG: Record<Locale, string> = { zh: 'zh-Hant-TW', en: 'en' };

export const locale = ref<Locale>('zh');
export const messages = computed(() => MESSAGES[locale.value]);

export function localeFromParam(param: unknown): Locale {
  return param === 'en' ? 'en' : 'zh';
}

export function setLocale(next: Locale) {
  locale.value = next;
  const m = MESSAGES[next];
  document.documentElement.lang = HTML_LANG[next];
  document.title = m.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', m.meta.description);
}

export function useI18n() {
  return { t: messages, locale };
}
