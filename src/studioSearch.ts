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
