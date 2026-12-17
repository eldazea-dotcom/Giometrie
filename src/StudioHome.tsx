import { useLayoutEffect, useRef } from 'react';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/hooks/useLanguage';
import { useSEO } from '@/hooks/useSEO';
import { getPageSeo } from '@/lib/pageSeo';
import { mountStudio } from './studio.js';
import template from './studio.html?raw';
import css from './studio.css?raw';

export default function StudioHome() {
  const { language, setLanguage } = useLanguage();
  const { totalItems } = useCart();
  const head = getPageSeo('home', language);
  useSEO({ title: head.title, description: head.description, ogTitle: head.title,
    ogDescription: head.description, ogImage: 'https://www.giometrie.uz/studio/kitchen.webp' });

  const host = useRef<HTMLDivElement>(null);
  const initial = useRef({ language, setLanguage, totalItems });

  // Keep the studio isolated from the shop theme and utility classes.
  useLayoutEffect(() => {
    const el = host.current!;
    const root = el.shadowRoot ?? el.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + css + '</style>' + template;
    const props = initial.current;
    return mountStudio(root, props.language, props.setLanguage, props.totalItems);
  }, []);

  return <div ref={host} id="giometrie-studio" />;
}
