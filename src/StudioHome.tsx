import { useLayoutEffect, useRef } from 'react';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/hooks/useLanguage';
import { useSEO } from '@/hooks/useSEO';
import cover from './flat-cover.webp';
import { mountStudio } from './studio.js';
import template from './studio.html?raw';
import css from './studio.css?raw';

export default function StudioHome() {
  const { language, setLanguage } = useLanguage();
  const { totalItems } = useCart();
  const head = language === 'ru' ? {
    title: 'GIOMETRIE — мебель под ключ в Ташкенте',
    description: 'Выберите планировку квартиры в Ташкенте. Кухня, спальня, прихожая, ТВ-зона и шкафы от замера до установки.'
  } : {
    title: 'GIOMETRIE — Toşkentda butun uy uçun mebel',
    description: 'Xonadoningizni tanlang. Oşxona, yotoqxona, dahliz, TV zona va şkaflarni loyihalaymiz, tayyorlaymiz va örnatamiz.'
  };
  useSEO({ title: head.title, description: head.description, ogTitle: head.title,
    ogDescription: head.description, ogImage: new URL(cover, window.location.origin).href });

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
