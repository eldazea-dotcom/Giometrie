// Loosened from 'uz' | 'ru' to string: catalog content can have any number of
// admin-added languages (see shared/translate.ts), but this UI-chrome string
// dictionary below is only translated for uz/ru — useLanguage.tsx falls back
// to uz for any other code so the ~350 call sites reading `t.*` never crash.
export type Language = string;

export const translations = {
  uz: {
    // Navigation
    nav: {
      home: "Boş sahifa",
      catalog: "Katalog",
      about: "Biz haqimizda",
      contact: "Aloqa",
      faq: "FAQ",
      cart: "Tanlanganlar",
      admin: "Admin",
    },
    // Hero
    hero: {
      title: "Uyingiz uçun mustahkam kiyim suşilkasi",
      subtitle: "Bukiladigan, keng siğimli va uzoq xizmat qiladigan kiyim quritiş stendlari.",
      cta: "Katalogni köriş",
      consultation: "Bepul konsultatsiya",
    },
    // Benefits
    benefits: {
      title: "Nega bizni tanlaşadi",
      custom: "Turli modellar",
      customDesc: "Har xil ölçam va dizayndagi suşilkalar",
      delivery: "Tez yetkazib beriş",
      deliveryDesc: "Toşkent böylab 1-2 kun içida",
      warranty: "1 yil kafolat",
      warrantyDesc: "Barça mahsulotlarimizga kafolat",
      quality: "Mustahkam materiallar",
      qualityDesc: "Pölat va yuqori sifatli plastik materiallar",
      consultation: "Bepul konsultatsiya",
      consultationDesc: "Mutaxassislarimiz sizga yordam beradi",
    },
    // Products
    products: {
      featured: "Maşhur mahsulotlar",
      viewAll: "Barçasini köriş",
      addToCart: "Savatga qöşiş",
      orderWhatsApp: "WhatsApp orqali buyurtma",
      requestConsultation: "Konsultatsiya oliş",
      from: "dan",
      currency: "söm",
      inStock: "Mavjud",
      outOfStock: "Mavjud emas",
      materials: "Materiallar",
      sizes: "Ölçamlar",
      colors: "Ranglar",
      description: "Tavsif",
      details: "Batafsil",
      relatedProducts: "Öxşaş mahsulotlar",
    },
    // Categories
    categories: {
      title: "Toifalar",
      kitchen: "Oşxona uçun",
      bedroom: "Yotoqxona uçun",
      living: "Yaşaş xonasi uçun",
      office: "Balkon uçun",
      dining: "Hammom uçun",
      kids: "Polga qöyiladigan",
      bathroom: "Devorga osiladigan",
      outdoor: "Bukiladigan",
    },
    // Promo
    promo: {
      title: "Maxsus taklif!",
      subtitle: "Barça suşilkalarga 20% çegirma",
      description: "Faqat şu oy davomida. Şoşiling!",
      cta: "Batafsil",
    },
    // Reviews
    reviews: {
      title: "Mijozlar fikrlari",
    },
    // Footer
    footer: {
      description: "Sifatli va mustahkam kiyim quritiş suşilkalari. Uy va balkon uçun qulay, bukiladigan va uzoq xizmat qiladigan mahsulotlar.",
      quickLinks: "Tez havolalar",
      contact: "Aloqa",
      workingHours: "Iş vaqti",
      weekdays: "Du-Ju: 9:00 - 18:00",
      saturday: "Şa: 10:00 - 16:00",
      sunday: "Ya: Dam oliş",
      rights: "Barça huquqlar himoyalangan.",
    },
    // Catalog
    catalog: {
      title: "Mahsulotlar katalogi",
      search: "Qidiriş...",
      filters: "Filtrlar",
      category: "Toifa",
      priceRange: "Narx oraliği",
      material: "Material",
      allCategories: "Barça toifalar",
      allMaterials: "Barça materiallar",
      clearFilters: "Filtrlarni tozalaş",
      noProducts: "Mahsulotlar topilmadi",
      showing: "Körsatilmoqda",
      of: "dan",
      products: "mahsulot",
    },
    // About
    about: {
      title: "Biz haqimizda",
      story: "Bizning tarix",
      storyText: "Giometrie — mebelga individual yondaşuvga asoslangan kompaniya. Tayyor andoza mahsulotlar emas, balki har bir mijozning xonasi ölçami, didi va ehtiyojiga mos mebelni buyurtma asosida (na zakaz) loyihalab, işlab çiqaramiz.",
      mission: "Missiyamiz",
      missionText: "Har bir mijozga öziga xos, aynan uning xonasiga mos keladigan mebelni yaratib beriş. Biz har bir buyurtmani alohida loyihadek, ölçamdan tortib dizaynigaça individual yondaşuv bilan bajaramiz.",
      values: "Qadriyatlarimiz",
      valuesText: "Individual yondaşuv, sifat va mijoz mamnuniyati - bu bizning asosiy qadriyatlarimiz.",
      stats: {
        years: "Yillik tajriba",
        products: "Bajarilgan buyurtmalar",
        customers: "Mamnun mijozlar",
        cities: "Xizmat körsatadigan şaharlar",
      },
    },
    // Contact
    contact: {
      title: "Biz bilan boğlaning",
      subtitle: "Savollaringiz bormi? Biz yordam berişga tayyormiz!",
      form: {
        name: "Ismingiz",
        phone: "Telefon raqamingiz",
        email: "Email",
        message: "Xabaringiz",
        submit: "Yuboriş",
        success: "Xabaringiz yuborildi!",
      },
      info: {
        address: "Manzil",
        addressValue: "Toşkent ş., Çilonzor tumani, Bunyodkor köçasi, 15-uy",
        phone: "Telefon",
        email: "Email",
        workingHours: "Iş vaqti",
      },
    },
    // FAQ
    faq: {
      title: "Köp söraladigan savollar",
      subtitle: "Eng köp beriladigan savollarga javoblar",
      categories: {
        ordering: "Buyurtma beriş",
        delivery: "Yetkazib beriş",
        warranty: "Kafolat",
        custom: "Buyurtma asosida",
        payment: "Tölov",
      },
    },
    // Cart
    cart: {
      title: "Tanlangan namunalar",
      empty: "Hali namuna tanlanmagan",
      emptyDesc: "Hisob-kitob uçun katalogdan sizga mos namunalarni tanlang",
      continueShopping: "Namunalarni köriş",
      total: "Jami",
      sendWhatsApp: "WhatsApp orqali yuboriş",
      quantity: "Miqdor",
      remove: "Öçiriş",
    },
    // Common
    common: {
      loading: "Yuklanmoqda...",
      error: "Xatolik yuz berdi",
      retry: "Qayta uriniş",
      back: "Orqaga",
      close: "Yopiş",
      save: "Saqlaş",
      cancel: "Bekor qiliş",
      delete: "Öçiriş",
      edit: "Tahrirlaş",
      add: "Qöşiş",
      search: "Qidiriş",
    },
  },
  ru: {
    // Navigation
    nav: {
      home: "Главная",
      catalog: "Каталог",
      about: "О нас",
      contact: "Контакты",
      faq: "FAQ",
      cart: "Выбранное",
      admin: "Админ",
    },
    // Hero
    hero: {
      title: "Надёжная сушилка для белья для вашего дома",
      subtitle: "Складные, вместительные и долговечные стенды для сушки белья.",
      cta: "Смотреть каталог",
      consultation: "Бесплатная консультация",
    },
    // Benefits
    benefits: {
      title: "Почему выбирают нас",
      custom: "Разные модели",
      customDesc: "Сушилки разных размеров и дизайнов",
      delivery: "Быстрая доставка",
      deliveryDesc: "По Ташкенту за 1-2 дня",
      warranty: "Гарантия 1 год",
      warrantyDesc: "Гарантия на всю продукцию",
      quality: "Прочные материалы",
      qualityDesc: "Сталь и высококачественный пластик",
      consultation: "Бесплатная консультация",
      consultationDesc: "Наши специалисты помогут вам",
    },
    // Products
    products: {
      featured: "Популярные товары",
      viewAll: "Смотреть все",
      addToCart: "В корзину",
      orderWhatsApp: "Заказать через WhatsApp",
      requestConsultation: "Получить консультацию",
      from: "от",
      currency: "сум",
      inStock: "В наличии",
      outOfStock: "Нет в наличии",
      materials: "Материалы",
      sizes: "Размеры",
      colors: "Цвета",
      description: "Описание",
      details: "Подробнее",
      relatedProducts: "Похожие товары",
    },
    // Categories
    categories: {
      title: "Категории",
      kitchen: "Для кухни",
      bedroom: "Для спальни",
      living: "Для гостиной",
      office: "Для балкона",
      dining: "Для ванной",
      kids: "Напольные",
      bathroom: "Настенные",
      outdoor: "Складные",
    },
    // Promo
    promo: {
      title: "Специальное предложение!",
      subtitle: "Скидка 20% на все сушилки",
      description: "Только в этом месяце. Спешите!",
      cta: "Подробнее",
    },
    // Reviews
    reviews: {
      title: "Отзывы клиентов",
    },
    // Footer
    footer: {
      description: "Качественные и прочные сушилки для белья. Удобные складные модели для дома и балкона.",
      quickLinks: "Быстрые ссылки",
      contact: "Контакты",
      workingHours: "Время работы",
      weekdays: "Пн-Пт: 9:00 - 18:00",
      saturday: "Сб: 10:00 - 16:00",
      sunday: "Вс: Выходной",
      rights: "Все права защищены.",
    },
    // Catalog
    catalog: {
      title: "Каталог товаров",
      search: "Поиск...",
      filters: "Фильтры",
      category: "Категория",
      priceRange: "Диапазон цен",
      material: "Материал",
      allCategories: "Все категории",
      allMaterials: "Все материалы",
      clearFilters: "Сбросить фильтры",
      noProducts: "Товары не найдены",
      showing: "Показано",
      of: "из",
      products: "товаров",
    },
    // About
    about: {
      title: "О нас",
      story: "Наша история",
      storyText: "Giometrie — компания с индивидуальным подходом к мебели. Мы не продаём типовые готовые изделия, а проектируем и изготавливаем мебель на заказ — под размеры комнаты, вкус и потребности каждого клиента.",
      mission: "Наша миссия",
      missionText: "Создать для каждого клиента мебель, которая подходит именно его пространству. Каждый заказ мы выполняем как отдельный проект — с индивидуальным подходом к размерам и дизайну.",
      values: "Наши ценности",
      valuesText: "Индивидуальный подход, качество и удовлетворённость клиентов — наши основные ценности.",
      stats: {
        years: "Лет опыта",
        products: "Выполненных заказов",
        customers: "Довольных клиентов",
        cities: "Городов обслуживания",
      },
    },
    // Contact
    contact: {
      title: "Свяжитесь с нами",
      subtitle: "Есть вопросы? Мы готовы помочь!",
      form: {
        name: "Ваше имя",
        phone: "Номер телефона",
        email: "Email",
        message: "Сообщение",
        submit: "Отправить",
        success: "Сообщение отправлено!",
      },
      info: {
        address: "Адрес",
        addressValue: "г. Ташкент, Чиланзарский район, ул. Бунёдкор, дом 15",
        phone: "Телефон",
        email: "Email",
        workingHours: "Время работы",
      },
    },
    // FAQ
    faq: {
      title: "Часто задаваемые вопросы",
      subtitle: "Ответы на самые популярные вопросы",
      categories: {
        ordering: "Оформление заказа",
        delivery: "Доставка",
        warranty: "Гарантия",
        custom: "На заказ",
        payment: "Оплата",
      },
    },
    // Cart
    cart: {
      title: "Выбранные образцы",
      empty: "Образцы пока не выбраны",
      emptyDesc: "Выберите подходящие образцы в каталоге для расчёта",
      continueShopping: "Смотреть образцы",
      total: "Итого",
      sendWhatsApp: "Отправить через WhatsApp",
      quantity: "Количество",
      remove: "Удалить",
    },
    // Common
    common: {
      loading: "Загрузка...",
      error: "Произошла ошибка",
      retry: "Повторить",
      back: "Назад",
      close: "Закрыть",
      save: "Сохранить",
      cancel: "Отмена",
      delete: "Удалить",
      edit: "Редактировать",
      add: "Добавить",
      search: "Поиск",
    },
  },
};
