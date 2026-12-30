import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useSystemSettings } from '@/hooks/useSystemSettings';
import { useSEO } from '@/hooks/useSEO';
import { site, studioSearch } from './studioSearch';
import { mountStudio } from './studio.js';
import template from './studio.html?raw';
import css from './studio.css?raw';

export default function StudioHome({ catalog = false }: { catalog?: boolean }) {
  const { language, setLanguage } = useLanguage();
  const lang = language === 'ru' ? 'ru' : 'uz';
  const head = studioSearch[lang][catalog ? 'catalog' : 'home'];
  const base = site + (catalog ? '/catalog' : '/');
  const canonical = base + (lang === 'ru' ? '?lang=ru' : '');
  useSEO({ ...head, canonical, ogTitle: head.title, ogDescription: head.description,
    ogImage: site + '/giometrie-zamon.webp' });

  // Keep the studio metadata aligned with the language and page, even when
  // the settings provider resolves after the studio or the page carries UTM tags.
  const { settings, loading } = useSystemSettings();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.title = head.title;
      document.documentElement.lang = lang;
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
      document.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]').forEach(link => {
        link.href = base + (link.hreflang === 'ru' ? '?lang=ru' : '');
      });
      for (const [selector, content] of [
        ['meta[property="og:url"]', canonical],
        ['meta[property="og:title"],meta[name="twitter:title"]', head.title],
        ['meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', head.description],
      ]) {
        document.querySelectorAll(selector).forEach(tag => tag.setAttribute('content', content));
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [base, canonical, head, lang, settings, loading]);

  const host = useRef<HTMLDivElement>(null);
  const initial = useRef({ language, setLanguage });

  // Keep the studio isolated from the shop theme and utility classes.
  useLayoutEffect(() => {
    const el = host.current!;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + css + '</style>' + template;
    const props = initial.current;
    return mountStudio(root, props.language, props.setLanguage, catalog);
  }, [catalog]);

  return <div ref={host} id="giometrie-studio" />;
}
