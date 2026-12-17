import { createElement } from 'react';
import './wardrobe-element.js';

export function WardrobePreview({ language }: { language: string }) {
  return createElement(
    'div',
    { id: 'wardrobe', className: 'container mx-auto px-4 lg:px-8 mt-10 lg:mt-16 scroll-mt-24' },
    createElement('giometrie-wardrobe', { lang: language === 'ru' ? 'ru' : 'uz' }),
  );
}
