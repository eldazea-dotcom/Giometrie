// Furniture concepts. Areas refer to the source plan, never to furniture surface area.
const fourU = 'https://s3.bi.group/biclick/content-manager/4_U_Tashkent_ce5f7baa01.pdf#page=';
export const flats = [
  {
    id:'zamon', developer:'NRG-BI', project:'Zamon', area:'64,40', rooms:2,
    source:'https://s3.bi.group/biclick/content-manager/Buklet_Zamon_6092f7162f.pdf#page=27',
    sizes:['≈ 12,5','15,52','2,66','17,25',''],
    photos:['zamon-k','zamon-b','zamon-h','cover','zamon-w'],
    ideas:[
      ['Moykani içki devorga, plitani öng tomonga joylaymiz. Burçakli garnitur yonida tört kişilik dumaloq stol uçun joy qoladi, lodjiyaga yöl oçiq böladi.','Мойка у внутренней стены, варочная панель справа. Угловая кухня оставляет место для круглого стола на четверых и свободный проход на лоджию.'],
      ['Karavot boşidagi yonğoq tusli panelga ikkita osma tumba biriktiramiz. Kötariladigan karavot tagida körpa-töşak saqlanadi.','Две подвесные тумбы крепятся к панели под орех за изголовьем. Под подъёмным основанием кровати есть место для постельного белья.'],
      ['Eşikning çap tomoniga oyoq kiyimlar uçun tortmali örindiq, ilgaklar va böy baravar közgu joylaymiz.','Слева от входа разместим мягкую скамью с выдвижными ящиками для обуви, крючки и зеркало в полный рост.'],
      ['Oşxona bilan umumiy devorga yonğoq tusli panel va uzun osma tumba örnatamiz. Simlarni panel ortiga yaşiramiz.','На общей с кухней стене разместим панель под орех и длинную подвесную тумбу напротив дивана. Проводку скроем за панелью.'],
      ['Yotoqxonada hammomga tutaş devorni şkaf uçun ajratamiz. Bir tomonda uzun kiyimlar, ikkinçisida tokçalar va uçta tortma böladi.','В спальне шкаф займёт простенок у ванной. В одной секции расположим штангу для длинной одежды, в другой — полки и три ящика.']
    ]
  },
  {
    id:'four', developer:'NRG-BI', project:'4U Tashkent', area:'49,78', rooms:2, source:fourU+'41',
    sizes:['11,31','11,45','5,01','13,79',''],
    photos:['four-k','four-b','four-h','oak-tv','four-w'],
    ideas:[
      ['Burçakli oşxonaning bir tomoniga texnika uçun baland şkaf, ikkinçisiga keng iş stoli qöyamiz. Mehmonxonaga ötiş joyi oçiq qoladi.','В торце углового гарнитура соберём технику в высокий пенал. На соседней стороне останется длинная рабочая поверхность, проход в гостиную свободен.'],
      ['Kötarma mexanizmli karavot va ikkita ixçam osma tumba tanlaymiz. Alohida komodga ehtiyoj qolmaydi.','Для небольшой спальни предлагаем кровать с подъёмным основанием и две компактные подвесные тумбы. Вещи поместятся под матрасом без отдельного комода.'],
      ['Dahlizga ustki kiyimlar uçun yopiq şkaf, yoniga poyabzal tortmalari va közguli örindiq joylaymiz.','У входа предусмотрим закрытый шкаф для верхней одежды и скамью с ящиками для обуви. Рядом повесим зеркало.'],
      ['Yotoqxonaga tutaş devorga osma tumba va yoritilgan tokça örnatamiz. Balkonga ötiş yöli böş qoladi.','Подвесная тумба и полки с подсветкой вдоль перегородки спальни оставят свободным путь на балкон.'],
      ['Yotoqxona eşigi yonidagi devorga şiftgaça şkaf qilamiz. Yuqoriga mavsumiy kiyimlar, pastga kundalik buyumlar uçun tortmalar joylaşadi.','Вдоль внутренней стены спальни установим шкаф до потолка. Верхние полки оставим для сезонных вещей, нижние ящики — для повседневных.']
    ]
  },
  {
    id:'family', developer:'NRG-BI', project:'4U Tashkent', area:'70,55', rooms:3, source:fourU+'49',
    sizes:['6,15','15,03','3,26','15,03','2,85'],
    photos:['family-k','family-b','family-h','cover','family-w'],
    ideas:[
      ['Oşxona uçun ajratilgan joyga bir qatorli garnitur siğdiramiz. Texnika va şiftgaça javonlar bir devorda, ötiş joyi esa oçiq qoladi.','В кухонной нише выстроим технику и шкафы до потолка вдоль одной стены. Так между гостиной и коридором останется свободный проход.'],
      ['Asosiy yotoqxonada karavot yoniga ikkita ensiz tumba qöyamiz. Lodjiya eşigi oldini böş qoldiramiz. Ikkinçi xonaga iş stoli taklif qilamiz.','В основной спальне поставим кровать с узкими тумбами, оставив выход на лоджию свободным. Для второй спальни предлагаем рабочий стол у окна.'],
      ['Garderob yonida faqat yupqa poyabzal javoni, kalitlar uçun tortma va uzun közgu kifoya.','Рядом с отдельной гардеробной достаточно неглубокой обувницы, ящика для ключей и вертикального зеркала.'],
      ['Mehmonxonadagi osma tumba va yopiq bölimlar texnika hamda simlarni berkitadi. Oşxona tomonda baland şkaf qöymaymiz.','Подвесная консоль с закрытыми секциями спрячет приставку и провода. Со стороны кухонной ниши оставим открытый проход без высокого пенала.'],
      ['Alohida garderobga ikki qator kiyim ilgiç, tortmalar va yuqoriga çamadon tokçasini joylaymiz.','В отдельной гардеробной разместим две штанги друг над другом, блок ящиков и верхнюю полку для чемоданов.']
    ]
  },
  {
    id:'sohil', developer:'Golden House', project:'Assalom Sohil', area:'49,16', rooms:2,
    source:'https://gh.uz/wp-content/uploads/katalog-golden-house.pdf#page=25',
    sizes:['7,03','11,67','5,68','17,37',''],
    photos:['sohil-k','sohil-b','oak-h','sohil-tv','sohil-w'],
    ideas:[
      ['Öng devor böylab bir qatorli garnitur qilamiz. Kirişda baland şkaf, keyin moyka va plita. Çap tomondan balkonga bemalol ötiladi.','Вдоль правой стены поставим пенал у входа, далее мойку и варочную панель. Левую сторону оставим свободной для выхода на балкон.'],
      ['Karavot boşini öng devorga qaratib, ikki yoniga kiçik osma tumbalar örnatamiz. Deraza oldi oçiq qoladi.','Изголовье расположим у правой стены, по бокам закрепим небольшие подвесные тумбы. Подход к окну останется открытым.'],
      ['Mehmonxona eşigidan çapda yumşoq örindiq va poyabzal tortmalari qilamiz. Ustiga uzun közgu ilamiz.','Слева от прохода в гостиную устроим мягкое сиденье с ящиками для обуви и высоким зеркалом над ним.'],
      ['Çap devordagi past tumba ikki ensiz vitrina orasida turadi. Mehmonxonaning ikkala derazasidan ham yoruğlik tuşadi.','На левой стене между узкими витринами разместим низкую тумбу. Оба окна гостиной останутся открытыми для дневного света.'],
      ['Yotoqxonaga kirişda surilma eşikli şkaf örnatamiz. Közguli fasad karavot yonida qöşimça joy talab qilmaydi.','У входа в спальню установим шкаф с раздвижными фасадами. Зеркальная створка сдвигается в сторону и не задевает кровать.']
    ]
  },
  {
    id:'regnum', developer:'Murad Buildings', project:'Regnum Plaza', area:'59,34', rooms:2,
    source:'https://domtut.uz/resources/uploads/property/regnum-plaza/plan_5.jpg?r=1744975703',
    sizes:['11,59','11,38','11,83','16,27','2,56'],
    photos:['regnum-k','regnum-b','zamon-h','regnum-tv','regnum-w'],
    ideas:[
      ['Garniturni öng devorga, ovqatlaniş stolini çapga joylaymiz. Moyka kommunikatsiyalarga yaqin, lodjiyaga çiqiş oçiq qoladi.','Кухню соберём по правой стене, обеденный стол поставим слева. Мойку оставим у коммуникаций, а путь на лоджию — открытым.'],
      ['Çap devorga yumşoq panel, ikki yoniga osma tumbalar taklif qilamiz. Kiriş eşigidan derazagaça ötiş qulay böladi.','Мягкая панель на левой стене объединит изголовье и две подвесные тумбы. От двери до окна останется удобный проход.'],
      ['Kirişdan çapda örindiq, poyabzal uçun tortmalar va katta közgu qilamiz. Markazdagi ikki tabaqali eşik bemalol oçiladi.','Слева от входа поместятся скамья с ящиками для обуви и большое зеркало. Центр прихожей останется свободным для двойных дверей гостиной.'],
      ['Oşxonaga tutaş devorda uzun osma tumba, kabel kanali va yoğoç tusli panel divan qarşisida joylaşadi.','Напротив дивана на стене со стороны кухни закрепим длинную подвесную тумбу и деревянную панель с каналом для проводов.'],
      ['Alohida garderobda ikki qator kiyim ilgiç va tortmalar joylaşadi. Texnik qismga bemalol yetiş uçun yon tokçani yeçiladigan qilamiz.','В гардеробной предусмотрим два уровня штанг и выдвижные ящики. Боковую полку сделаем съёмной для доступа к коммуникациям.']
    ]
  },
  {
    id:'ramazon', developer:'Xon Saroy', project:'Ramazon Residence', area:'51,4', rooms:2,
    source:'https://xonsaroy.uz/kvartiry/plan/8/',
    sizes:['6,7','13,2','7,6','17,2',''],
    photos:['ramazon-k','ramazon-b','ramazon-h','oak-tv','ramazon-w'],
    ideas:[
      ['Burçakli garnitur çap va içki devor böylab joylaşadi. Moyka quvurlarga yaqin, deraza yonida kiçik nonuşta stoli uçun joy qoladi.','Проведём угловой гарнитур вдоль левой и внутренней стен, оставим мойку у стояка. У окна поместится небольшой стол для завтрака.'],
      ['Çap devor böylab eman tusli panel va ikkita ixçam tumba qilamiz. Karavotdan şkafgaça ötiş joyini saqlaymiz.','Панель под дуб на левой стене объединит изголовье и две компактные тумбы. Проход от кровати к шкафу останется свободным.'],
      ['Kiriş eşigidan öngda közgu, ilgaklar va yupqa poyabzal javonini birga joylaymiz. Burçakda ötişga joy qoladi.','Справа от входной двери соберём зеркало, крючки и узкую обувницу в единый модуль. Поворот коридора останется свободным.'],
      ['Televizorni yotoqxona bilan umumiy devorga ilamiz. Uning ostidagi sayoz tumba ayvonga çiqişga xalal bermaydi.','Телевизор разместим на общей со спальней стене, напротив дивана. Неглубокая тумба не перекроет выход на террасу.'],
      ['Yotoqxonada eşikdan çapga surilma fasadli şkaf qilamiz. Içida kiyimlar uçun ikki bölim va çoyşab tortmalari böladi.','Слева от двери спальни установим шкаф с раздвижными фасадами. Внутри предусмотрим две секции для одежды и ящики для белья.']
    ]
  },
  {
    id:'boulevard', developer:'Dream City', project:'Boulevard', area:'69', rooms:2,
    source:'https://uznews.uz/ru/news/16341',
    sizes:['> 8','10','','30',''],
    photos:['boulevard-k','boulevard-b','oak-h','boulevard-tv','boulevard-w'],
    ideas:[
      ['Yotoqxonaga tutaş devorga bir qatorli garnitur qilamiz. Röparasiga ixçam nonuşta stoli qöyib, balkonga çiqiş joyini saqlaymiz.','Кухня займёт одну стену со стороны спальни. Напротив поместится небольшой стол для завтрака, а путь к балкону останется свободным.'],
      ['Karavot tagiga saqlaş qutisi, yon devorga esa yupqa pardoz stoli örnatamiz. Xonaga alohida komod qöyiş şart bölmaydi.','Для компактной спальни предлагаем кровать с бельевым коробом и подвесной туалетный столик у перегородки ванной. Они заменят отдельный комод.'],
      ['Eşik yoniga yumşoq örindiq, tor konsol va közgu örnatamiz. Poyabzal örindiq ostidagi tortmaga siğadi.','Возле двери поставим мягкую скамью, узкую консоль и зеркало. Обувь уберём в ящик под сиденьем.'],
      ['Keng mehmonxonada uzun osma tumba, toş tusli panel va yoritilgan yon tokça taklif qilamiz. Ovqatlaniş qismi alohida qoladi.','Для просторной гостиной подойдут длинная парящая тумба, панель под камень и боковая витрина с подсветкой. Обеденная зона остаётся отдельно.'],
      ['Dahlizdagi şiftgaça közguli şkafga ustki kiyimlar, sumkalar va mavsumiy buyumlar joylaşadi. Yotoqxonada joy tejaymiz.','В прихожей разместим зеркальный шкаф до потолка с отделениями для пальто, сумок и сезонных вещей. Так освободим место в спальне.']
    ]
  }
];
