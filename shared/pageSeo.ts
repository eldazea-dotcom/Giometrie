// Per-page SEO metadata (title/description) in both languages.
// Single source of truth used by both the client (useSEO hook) and the
// server's bot-prerender routes, so a crawler and a real visitor always see
// the same title/description for a given page.

export type Lang = 'uz' | 'ru';

export type PageSeo = {
  title: string;
  description: string;
};

export type PageKey = 'home' | 'catalog' | 'materials' | 'about' | 'contact' | 'faq';

const SEO: Record<PageKey, Record<Lang, PageSeo>> = {
  home: {
    uz: {
      title:
        "Giometrie — Toşkentda premium mebel dökoni | Divan, stol, kreslo va töliq interyer yeçimlari",
      description:
        "Giometrie — Toşkentdagi zamonaviy va minimalist premium mebel dökoni: divanlar, stollar, kreslolar va töliq xona dizayni. Toşkent va butun Özbekiston böylab yetkazib beriş.",
    },
    ru: {
      title:
        'Giometrie — магазин премиальной мебели в Ташкенте | Диваны, столы, кресла и комплексные решения для интерьера',
      description:
        'Giometrie — современный магазин премиальной мебели в Ташкенте: диваны, столы, кресла и комплексный дизайн интерьера. Доставка по Ташкенту и всему Узбекистану.',
    },
  },
  catalog: {
    uz: {
      title: 'Katalog — Giometrie mebel va interyer',
      description:
        "Giometrie katalogi: divanlar, kreslolar, stollar, şkaflar va boşqa premium mebel mahsulotlari. Narxlar, ölçamlar va foto bilan tanlang.",
    },
    ru: {
      title: 'Каталог — мебель и интерьер Giometrie',
      description:
        'Каталог Giometrie: диваны, кресла, столы, шкафы и другая премиальная мебель. Выбирайте по цене, размеру и фото.',
    },
  },
  materials: {
    uz: {
      title: 'Furnitura va materiallar — Giometrie',
      description:
        "Giometrie furniturasi va qoplama materiallari: tortma mexanizmlari, teleskopik relslar, mebel ruçkalari, laminat, parket va boşqa interyer materiallari.",
    },
    ru: {
      title: 'Фурнитура и материалы — Giometrie',
      description:
        'Фурнитура и отделочные материалы Giometrie: механизмы для ящиков, телескопические рельсы, мебельные ручки, ламинат, паркет и другие материалы для интерьера.',
    },
  },
  about: {
    uz: {
      title: 'Biz haqimizda — Giometrie',
      description:
        "Giometrie haqida: 10+ yillik tajriba, 5000+ mahsulot va 3000+ mamnun mijoz. Bizning qadriyatlarimiz, jamoamiz va Özbekistondagi filiallarimiz.",
    },
    ru: {
      title: 'О нас — Giometrie',
      description:
        'О компании Giometrie: 10+ лет опыта, 5000+ товаров и 3000+ довольных клиентов. Наши ценности, команда и филиалы по Узбекистану.',
    },
  },
  contact: {
    uz: {
      title: 'Aloqa — Giometrie filiallari va manzillari',
      description:
        "Giometrie filiallari, manzillari va telefon raqamlari. Xaritada joylaşuvni köring, savolingizni yozing yoki bevosita boğlaning.",
    },
    ru: {
      title: 'Контакты — филиалы и адреса Giometrie',
      description:
        'Филиалы, адреса и телефоны Giometrie. Посмотрите расположение на карте, напишите нам или свяжитесь напрямую.',
    },
  },
  faq: {
    uz: {
      title: 'Savol-javob — Giometrie',
      description:
        "Giometrie böyiça eng köp beriladigan savollar: buyurtma, yetkazib beriş, tölov, kafolat va individual buyurtmalar haqida javoblar.",
    },
    ru: {
      title: 'Вопросы и ответы — Giometrie',
      description:
        'Самые частые вопросы об Giometrie: оформление заказа, доставка, оплата, гарантия и индивидуальные заказы.',
    },
  },
};

export function getPageSeo(page: PageKey, language: string): PageSeo {
  return SEO[page][language === 'ru' ? 'ru' : 'uz'];
}
