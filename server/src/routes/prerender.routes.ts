import { Router } from 'express';
import { prisma } from '../db';
import { asyncHandler } from '../middleware/errorHandler';

export const prerenderRouter = Router();

// Mirrors src/studioSearch.ts in the separately deployed API.
const site = 'https://giometrie.uz';

const studioSearch = {
  uz: {
    home: {
      title: 'Toshkentda buyurtma asosida mebel — oshxona va shkaflar | GIOMETRIE',
      description: 'Toshkentda oshxona mebeli, shkaf va butun xonadon uchun mebel tayyorlaymiz. Xonadoningizni 3D ko‘rinishda ko‘ring, rang tanlang va narxini so‘rang.',
    },
    catalog: {
      title: 'Mebel ranglari katalogi — 113 ta Timber Zone dekori | GIOMETRIE',
      description: 'Oshxona va shkaf uchun 113 ta Timber Zone dekorini solishtiring. LDSP va LMDF rangini tanlang, katalogni PDF shaklida yuklab oling va narxini so‘rang.',
    },
    heading: 'Toshkentda buyurtma asosida mebel',
    services: [
      ['Oshxona mebeli', 'Devor uzunligi, shift balandligi va texnika o‘lchamlarini yuboring. Muzlatkich, plita va rakovina joyini hisobga olib, shkaf va tortmalarni rejalashtiramiz.'],
      ['Shkaf va garderob', 'Shkafning eni, bo‘yi va chuqurligini yozing. Kiyimlar uchun ilgich, tokcha va tortmalarni sizga qulay balandlikda joylashtiramiz.'],
      ['Butun xonadon uchun', 'Xonadoningiz rejasini tanlang yoki chizmangizni yuboring. Oshxona, yotoqxona, dahliz va TV zonasi uchun bir-biriga mos mebel loyihalaymiz va o‘rnatamiz.'],
    ],
  },
  ru: {
    home: {
      title: 'Мебель на заказ в Ташкенте — кухни и шкафы | GIOMETRIE',
      description: 'Изготавливаем кухни, шкафы и мебель под ключ для квартир в Ташкенте. Посмотрите свою планировку в 3D, выберите цвет и узнайте стоимость по вашим размерам.',
    },
    catalog: {
      title: 'Каталог цветов мебели — 113 декоров Timber Zone | GIOMETRIE',
      description: 'Сравните 113 декоров Timber Zone для кухни и шкафа. Подберите цвет ЛДСП или ЛМДФ, скачайте каталог в PDF и запросите расчёт по своим размерам.',
    },
    heading: 'Мебель на заказ в Ташкенте',
    services: [
      ['Кухни на заказ', 'Пришлите длину стен, высоту потолка и размеры техники. Мы учтём расположение мойки, плиты и холодильника и предложим, где разместить шкафы и ящики.'],
      ['Шкафы и гардеробные', 'Укажите ширину, высоту и глубину шкафа. Расскажите, что удобнее хранить на вешалках, а что на полках. Подберём высоту штанг и количество ящиков.'],
      ['Мебель для всей квартиры', 'Выберите планировку или пришлите свой чертёж. Спроектируем в одном стиле кухню, спальню, прихожую и ТВ-зону, изготовим и установим мебель.'],
    ],
  },
} as const;

type Language = keyof typeof studioSearch;
type View = 'home' | 'catalog';

const image = site + '/giometrie-zamon.webp';
const phone = '+998920248636';
const serviceIds = ['kitchens', 'wardrobes', 'turnkey'];

// Nginx sends these crawler requests through /prerender, including images
// used by link previews. Serve only the exact public files referenced here.
const assets = new Set([
  '/robots.txt', '/llms.txt', '/favicon.ico', '/favicon.png', '/studio/logo.png',
  '/giometrie-zamon.webp', '/studio/Giometrie-Dekor.pdf',
  '/studio/Giometrie-Shartnoma.pdf', '/studio/Giometrie-Dogovor.pdf',
]);

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function url(view: View, lang: Language): string {
  return site + (view === 'home' ? '/' : '/catalog') + (lang === 'ru' ? '?lang=ru' : '');
}

function structuredData(data: object): string {
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

function snapshot(view: View, lang: Language): string {
  const ru = lang === 'ru';
  const copy = studioSearch[lang];
  const { title, description } = copy[view];
  const canonical = url(view, lang);
  const home = url('home', lang);
  const catalog = url('catalog', lang);
  const addressLocality = ru ? 'Ташкент' : 'Toshkent';
  const hasMap = 'https://www.google.com/maps/search/?api=1&query=Yangi%20Olmazor%20Street%2047%2C%20Olmazor%20tumani%2C%20Toshkent%2C%20Uzbekistan';
  const streetAddress = ru ? 'Алмазарский район, улица Янги Олмазор, 47' : 'Olmazor tumani, Yangi Olmazor ko‘chasi, 47';
  const catalogTitle = ru ? 'Каталог цветов' : 'Ranglar katalogi';
  const apartments = ru ? 'Выберите квартиру' : 'Xonadoningizni tanlang';
  const services = copy.services.map(([name, text], index) => ({
    name, text, id: serviceIds[index],
  }));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FurnitureStore', '@id': site + '/#showroom', name: 'GIOMETRIE', url: site + '/',
        logo: site + '/studio/logo.png', image, telephone: phone, hasMap,
        address: { '@type': 'PostalAddress', streetAddress, addressLocality, addressCountry: 'UZ' },
        sameAs: ['https://www.instagram.com/giometrieuz/', 'https://t.me/giometrieuz'],
      },
      {
        '@type': 'WebSite', '@id': site + '/#website', name: 'GIOMETRIE', url: site + '/',
        inLanguage: ['uz', 'ru'], publisher: { '@id': site + '/#showroom' },
      },
      {
        '@type': view === 'catalog' ? 'CollectionPage' : 'WebPage', url: canonical,
        name: title, description, inLanguage: lang, isPartOf: { '@id': site + '/#website' },
      },
    ],
  };

  const main = view === 'home' ? `
<h1>${copy.heading}</h1>
<p>${description}</p>
<section id="apartments">
  <h2>${apartments}</h2>
  <p>${ru ? 'Схема и интерьеры — самостоятельная концепция GIOMETRIE по опубликованной планировке. Размеры уточним на замере.' : 'Bu GIOMETRIE mustaqil tayyorlagan dizayn namunasi. Mebelning aniq o‘lchamlarini joyida tekshiramiz.'}</p>
  <img src="${image}" alt="${ru ? 'Мебель для квартиры в ЖК Zamon' : 'Zamon turar joy majmuasidagi xonadon uchun mebel'}">
</section>
<section id="services">
  ${services.map(({ id, name, text }) => `<article id="${id}"><h2>${name}</h2><p>${text}</p></article>`).join('\n  ')}
</section>` : `
<section id="materials">
  <h1>${catalogTitle}</h1>
  <p>${description}</p>
  <p>${ru ? 'Для корпуса и фасадов предлагаем ламинированные ДСП и МДФ. Выберите декор, и мы уточним, на каком материале он доступен.' : 'Korpus va fasadlar uchun laminatlangan DSP (LDSP) va MDF (LMDF) variantlarini taklif qilamiz. Dekorni tanlang, biz uning qaysi materialda mavjudligini aniqlaymiz.'}</p>
  <a href="${site}/studio/Giometrie-Dekor.pdf">${ru ? '113 декоров' : '113 ta dekor'} · PDF</a>
  <p>${ru ? 'Цвет на экране может отличаться. Перед заказом сверьте оттенок с образцом материала.' : 'Ekranda rang farq qilishi mumkin. Yakuniy tanlovni asl namuna bilan solishtiring.'}</p>
</section>`;

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
${view === 'home' ? '<meta name="google-site-verification" content="1UNhyY2l9GvhbOpTJSyDmOfJLyUHxcaU1BIS_lD9NYo" />' : ''}
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="uz" href="${url(view, 'uz')}">
<link rel="alternate" hreflang="ru" href="${url(view, 'ru')}">
<link rel="alternate" hreflang="x-default" href="${url(view, 'uz')}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="GIOMETRIE">
<meta property="og:locale" content="${ru ? 'ru_UZ' : 'uz_UZ'}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(title)}">
<meta name="twitter:description" content="${escapeHtml(description)}">
<meta name="twitter:image" content="${image}">
${structuredData(schema)}
</head>
<body>
<header>
  <a href="${home}"><img src="${site}/studio/logo.png" alt="GIOMETRIE" width="630" height="106"></a>
  <nav>
    <a href="${home}#apartments">${apartments}</a>
    ${services.map(({ id, name }) => `<a href="${home}#${id}">${name}</a>`).join('\n    ')}
    <a href="${catalog}">${catalogTitle}</a>
    <a href="#contact">${ru ? 'Контакты' : 'Aloqa'}</a>
    <a href="${url(view, 'uz')}" lang="uz">O‘zbekcha</a>
    <a href="${url(view, 'ru')}" lang="ru">Русский</a>
  </nav>
</header>
<main>${main}</main>
<footer id="contact">
  <h2>${ru ? 'Шоурум GIOMETRIE' : 'GIOMETRIE shourumi'}</h2>
  <address><a href="${escapeHtml(hasMap)}">${addressLocality}, ${streetAddress}</a> · <a href="tel:${phone}">+998 92 024 86 36</a></address>
  <a href="https://t.me/giometrieuz">Telegram</a>
  <a href="https://www.instagram.com/giometrieuz/">Instagram</a>
  <a href="${site}/studio/Giometrie-${ru ? 'Dogovor' : 'Shartnoma'}.pdf">${ru ? 'Договор' : 'Shartnoma'} · PDF</a>
</footer>
</body>
</html>`;
}

function retired(lang: Language, sampleName?: string): string {
  const ru = lang === 'ru';
  const heading = sampleName || (ru ? 'Страница не найдена' : 'Sahifa topilmadi');
  const quote = ru ? 'Стоимость определяется после расчёта' : 'Narx hisob-kitobdan söng aniqlanadi';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="robots" content="noindex, follow">
<title>${escapeHtml(heading)} — GIOMETRIE</title>
${sampleName ? structuredData({ '@context': 'https://schema.org', '@type': 'WebPage', name: heading, inLanguage: lang }) : ''}
</head>
<body>
<h1>${escapeHtml(heading)}</h1>
${sampleName ? `<p>${quote}</p>` : ''}
<a href="${url('home', lang)}#apartments">${studioSearch[lang].heading}</a>
<a href="${url('catalog', lang)}">${ru ? 'Каталог цветов' : 'Ranglar katalogi'}</a>
</body>
</html>`;
}

prerenderRouter.get(
  '/prerender/*',
  asyncHandler(async (req, res) => {
    const path = '/' + (req.params[0] || '');
    if (assets.has(path)) {
      // PM2 starts the API in server/ next to the deployed frontend dist/.
      res.sendFile(path.slice(1), { root: process.cwd() + '/../dist', dotfiles: 'deny' }, (error) => {
        if (error && !res.headersSent) res.sendStatus(404);
      });
      return;
    }

    const lang = req.query?.lang === 'ru' ? 'ru' : 'uz';
    const home = url('home', lang);
    const catalog = url('catalog', lang);
    const route = path.toLowerCase().replace(/\/+$/, '') || '/';
    if (route === '/materials' || (route === '/catalog' && req.query?.category !== undefined)) {
      res.redirect(301, catalog);
      return;
    }
    if (['/about', '/faq', '/contact'].includes(route)) {
      res.redirect(301, home + '#contact');
      return;
    }
    if (route === '/index.html' || route === '/catalog' && path !== '/catalog') {
      res.redirect(301, route === '/catalog' ? catalog : home);
      return;
    }

    res.type('html');
    if (path === '/' || path === '/catalog') {
      res.send(snapshot(path === '/' ? 'home' : 'catalog', lang));
      return;
    }

    // Old shop links can still reference a custom-order sample. Keep them
    // out of the index and never advertise a stock item or a fixed price.
    const match = path.match(/^\/product\/([^/]{1,200})\/?$/);
    if (match) {
      const key = match[1]; // Express has decoded the path parameter already.
      const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(key);
      const sample = await prisma.product.findUnique({
        where: uuid ? { id: key } : { slug: key },
        select: { isActive: true, nameUz: true, nameRu: true },
      });
      if (sample?.isActive) {
        res.send(retired(lang, lang === 'ru' ? sample.nameRu || sample.nameUz : sample.nameUz || sample.nameRu));
        return;
      }
    }
    res.status(404).send(retired(lang));
  })
);
