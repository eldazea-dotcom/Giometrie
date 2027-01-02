// Search and social previews follow the active view, independent of campaign and flat parameters.
export const site = 'https://giometrie.uz';

export const studioSearch = {
  uz: {
    home: {
      title: 'Toshkentda buyurtma asosida mebel — oshxona va shkaflar | GIOMETRIE',
      description: 'Toshkentda oshxona mebeli, shkaf va butun xonadon uchun mebel tayyorlaymiz. Xonadoningizni 3D ko‘rinishda ko‘ring, rang tanlang va narxini so‘rang.',
    },
    catalog: {
      title: 'Mebel ranglari katalogi — 113 ta Timber Zone dekori | GIOMETRIE',
      description: 'Oshxona va shkaf uchun 113 ta Timber Zone dekorini solishtiring. LDSP va LMDF rangini tanlang, katalogni PDF shaklida yuklab oling va narxini so‘rang.',
    },
    heading: 'Buyurtma asosida mebel',
    services: [
      ['Oşxona', 'Devor uzunligi, şift balandligi va texnika ölçamlarini yuboring.'],
      ['Şkaf va garderob', 'Şkafning eni, böyi va çuqurligini yozing.'],
      ['Butun xonadon', 'Rejangizni katalogdan tanlang yoki öz çizmangizni yuboring.'],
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
    heading: 'Мебель на заказ',
    services: [
      ['Кухни', 'Пришлите длину стен, высоту потолка и размеры техники.'],
      ['Шкафы и гардеробные', 'Укажите ширину, высоту и глубину шкафа.'],
      ['Мебель для всей квартиры', 'Выберите планировку из каталога или пришлите свою.'],
    ],
  },
} as const;
