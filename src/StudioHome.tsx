import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { useSystemSettings } from '@/hooks/useSystemSettings';
import { useSEO } from '@/hooks/useSEO';
import { mountStudio } from './studio.js';
import template from './studio.html?raw';
import css from './studio.css?raw';

export default function StudioHome() {
  const { language, setLanguage } = useLanguage();
  const head = language === 'ru' ? {
    title: 'GIOMETRIE — мебель под ключ в Ташкенте',
    description: 'Мебель для квартир NRG-BI, Golden House, Murad Buildings, Xon Saroy и Dream City. Выберите планировку, посмотрите проекты по комнатам и запросите расчёт.'
  } : {
    title: 'GIOMETRIE — Toşkentda butun xonadon uçun mebel',
    description: 'NRG-BI, Golden House, Murad Buildings, Xon Saroy va Dream City xonadonlari uçun mebel. Çizmangizni tanlang, dizayn va ranglarni köring, narxini sörang.'
  };
  useSEO({ title: head.title, description: head.description, ogTitle: head.title,
    ogDescription: head.description, ogImage: new URL('/giometrie-zamon.webp', window.location.origin).href });

  // The settings provider sets a generic title when it finishes loading.
  // Keep the localized project title after the provider's effects run.
  const { settings, loading } = useSystemSettings();
  useEffect(() => {
    if (loading) return;
    const frame = requestAnimationFrame(() => { document.title = head.title; });
    return () => cancelAnimationFrame(frame);
  }, [settings, loading, head.title]);

  const host = useRef<HTMLDivElement>(null);
  const initial = useRef({ language, setLanguage });

  // Keep the studio isolated from the shop theme and utility classes.
  useLayoutEffect(() => {
    const el = host.current!;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + css + '</style>' + template;
    const props = initial.current;
    return mountStudio(root, props.language, props.setLanguage, 0);
  }, []);

  return <div ref={host} id="giometrie-studio" />;
}
