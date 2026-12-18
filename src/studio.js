import { finishes, contractInfo, designs } from './studio-collections.js';

// All markup is a bundled, static template. User input is only used as text or encoded form values.
export function mountStudio(scope, initialLanguage, syncLanguage, totalItems) {
const lifecycle = new AbortController();
const { signal } = lifecycle;

const $ = (selector, root=scope) => root.querySelector(selector);
const $$ = (selector, root=scope) => Array.from(root.querySelectorAll(selector));
const icon = key => '<svg aria-hidden="true"><use href="#'+key+'"/></svg>';
const copy = {
  catalogLink:['Katalog','Каталог'], basket:['Savat','Корзина'],
  catalogSearch:['Katalogdan qidirish','Поиск по каталогу'],
  factoryLink:['Fabrika haqida','О фабрике'],visitLink:['Manzil','Как нас найти'],faqLink:['Savol-javob','Вопросы и ответы'],
  navWork:['Loyihalar','Проекты'],navMaterial:['Materiallar','Материалы'],navUs:['Biz haqimizda','О нас'],navContact:['Aloqa','Контакты'],
  kicker:['Toshkent · Mebel fabrikasi','Ташкент · Мебельная фабрика'],
  line1:['Buyurtma','Мебель'],line2:['asosida mebel','на заказ'],
  intro:['Oshxona, shkaf va ofis mebellarini xonangizga moslab tayyorlaymiz va o‘rnatamiz.','Изготавливаем и устанавливаем кухни, шкафы и офисную мебель по вашим размерам.'],
  ask:['Narxni bilish','Узнать стоимость'],watch:['Videoni ko‘rish','Смотреть видео'],ourfilm:['Yoritilgan javonli ofis','Кабинет с подсветкой'],
  menu:['Menyu','Меню'],close:['Yopish','Закрыть'],next:['Keyingi loyiha','Следующий проект'],previous:['Oldingi loyiha','Предыдущий проект'],
  projects:['Tanlangan loyihalar','Наши проекты'],filter:['Mebel turi bo‘yicha saralash','Фильтр по типу мебели'],
  all:['Barchasi','Все'],kitchen:['Oshxona','Кухня'],closet:['Shkaf','Шкаф'],sleep:['Yotoqxona','Спальня'],office:['Ofis','Офис'],other:['Boshqa','Другое'],
  saved:['Saqlangan','Сохранённые'],save:['Saqlash','Сохранить'],remove:['Saqlanganlardan olib tashlash','Убрать из сохранённых'],
  empty:['Yoqtirgan loyihangizni saqlash uchun yurak belgisini bosing.','Нажмите на сердечко у понравившегося проекта, чтобы сохранить его здесь.'],
  full:['To‘liq katalogni ochish','Открыть полный каталог'],see:['Batafsil','Подробнее'],real:['Tayyor ish','Готовая работа'],visual:['Vizualizatsiya','Визуализация'],
  front:['Materiallar','Материалы'],choose:['Fasad rangini tanlang','Выберите цвет фасадов'],
  chooseText:['Bir oshxonada uch xil rang qanday ko‘rinishini solishtiring.','Сравните три оттенка фасадов в одной и той же кухне.'],
  colorQuote:['Shu rangda narxini so‘rash','Узнать цену в этом цвете'],pdf:['113 ta rang katalogi','Каталог из 113 оттенков'],
  process:['O‘lchovdan o‘rnatishgacha','От замера до установки'],
  company:['GIOMETRIE — Toshkentdagi mebel fabrikasi. Shkaf ichidagi tokchalar balandligidan oshxonadagi texnika joyigacha har bir detalni siz bilan kelishamiz.','GIOMETRIE — мебельная фабрика в Ташкенте. Вместе с вами продумываем детали, от высоты полок в шкафу до расположения техники на кухне.'],
  hardware:['Furnitura va materiallar','Фурнитура и материалы'],contact:['Loyihangizni muhokama qilamizmi?','Обсудим ваш проект?'],
  city:['Toshkent, Chilonzor tumani','Ташкент, Чиланзарский район'],call:['Qo‘ng‘iroq','Позвонить'],similar:['Shunday mebel narxini so‘rash','Рассчитать похожий проект'],
  request:['Narxini so‘rash','Запросить расчёт'],info:['Mebel turini tanlang. Taxminiy o‘lchamlarini bilsangiz, yozib qo‘ying.','Выберите вид мебели. Если знаете примерные размеры, укажите их ниже.'],
  category:['Mebel turi','Вид мебели'],clear:['Tanlovni bekor qilish','Убрать выбор'],measure:['Taxminiy o‘lchamlar','Примерные размеры'],
  sizeph:['Masalan, eni 3 m, balandligi 2,7 m','Например, ширина 3 м, высота 2,7 м'],notes:['Qo‘shimcha istaklar','Пожелания'],
  noteph:['Rangi, materiali yoki boshqa tafsilotlar','Цвет, материалы или другие детали'],build:['Xabarni tayyorlash','Подготовить сообщение'],
  sendIntro:['Xabarni tekshiring. Telegram ochilgach, xona suratini qo‘shib, xabarni yuborishingiz mumkin.','Проверьте текст. В Telegram можно приложить фото комнаты перед отправкой.'],
  message:['Xabar matni','Текст сообщения'],send:['Telegramni ochish','Открыть Telegram'],edit:['O‘zgartirish','Изменить'],copy:['Nusxa olish','Скопировать'],
  copied:['Nusxa olindi','Скопировано'],select:['Matnni nusxalang','Скопируйте текст'],project:['Namuna','Пример'],tone:['Fasad rangi','Цвет фасадов'],
  hello:['Assalomu alaykum, GIOMETRIE! Mebelning taxminiy narxini bilmoqchiman.','Здравствуйте, GIOMETRIE! Хочу узнать примерную стоимость мебели.'],
  title:['GIOMETRIE — Toshkentda buyurtma asosida mebel','GIOMETRIE — мебель на заказ в Ташкенте']
};
Object.assign(copy,{
 navWork:['Ishlarimiz','Работы'],projects:['Tayyor ishlarimiz','Готовые работы'],
 navDesign:['Dizayn','Дизайн'],navContract:['Shartnoma','Договор'],ideas:['Dizayn namunalari','Примеры дизайна'],
 moreIdeas:['Yana ko‘rsatish','Показать ещё'],fewerIdeas:['Yig‘ish','Свернуть'],expand:['Rasmni kattalashtirish','Увеличить изображение'],
 child:['Bolalar xonasi','Детская'],samples:['Material namunalari','Образцы материалов'],
 pdf:['113 ta dekor · PDF','113 декоров · PDF'],classes:['Dekor toifasi','Категория декора'],search:['Dekor nomi bo‘yicha qidirish','Поиск по названию декора'],
 boardIntro:['Korpus va fasadlar uchun laminatlangan DSP (LDSP) va MDF (LMDF) variantlarini taklif qilamiz. Dekorni tanlang, biz uning qaysi materialda mavjudligini aniqlaymiz.','Для корпуса и фасадов предлагаем ламинированные ДСП и МДФ. Выберите декор, и мы уточним, на каком материале он доступен.'],
 confirmColor:['Ekranda rang farq qilishi mumkin. Yakuniy tanlovni asl namuna bilan solishtiring.','Цвет на экране может отличаться. Перед заказом сверьте оттенок с образцом материала.'],
 allDecor:['Barcha dekorlarni ko‘rish','Все декоры'],before:['Oldingi namunalar','Предыдущие образцы'],after:['Keyingi namunalar','Следующие образцы'],
 noResults:['Bu nomdagi dekor topilmadi.','Декор с таким названием не найден.'],reset:['Barcha namunalarni ko‘rsatish','Показать все образцы'],
 sheet:['List o‘lchami','Формат листа'],finishAsk:['Shu dekor bilan narxini so‘rash','Рассчитать с этим декором'],
 optional:['Dekor (ixtiyoriy)','Декор (по желанию)'],later:['Keyinroq tanlayman','Выберу позже'],finish:['Dekor','Декор'],
 brief:['Mijoz uchun eslatma','Памятка заказчика'],contractTitle:['Shartnoma shartlari','Условия договора'],
 termsIntro:['Har bir buyurtma uchun yozma shartnoma tuzamiz. Unda narx, muddat va ish hajmini loyihangizga moslab belgilaymiz.','На каждый заказ оформляем письменный договор. Согласуем с вами цену, сроки и объём работ по проекту.'],
 short:['Eslatmani yuklab olish · PDF','Скачать памятку · PDF'],requestCopy:['Shartnoma namunasini so‘rash','Запросить образец договора'],
 agreementText:['Assalomu alaykum, GIOMETRIE! Buyurtma asosida mebel tayyorlash bo‘yicha shartnoma namunasini yubora olasizmi?','Здравствуйте, GIOMETRIE! Пришлите, пожалуйста, образец договора на изготовление мебели на заказ.'],
 termsNote:['Buyurtmangizning to‘liq shartlari imzolangan shartnomada va uning ilovalarida ko‘rsatiladi.','Полные условия вашего заказа указаны в подписанном договоре и приложениях к нему.'],
 annexes:['Shartnomaga ilovalar','Приложения к договору'],
 annexList:['Spetsifikatsiya va narx, texnik kelishuv varag‘i, topshirish-qabul qilish dalolatnomasi, kafolat taloni va foydalanish qoidalari.','Спецификация и цена, лист технического согласования, акт приёма-передачи, гарантийный талон и правила эксплуатации.']
});
const projects = [
  {key:'island',type:'kitchen',title:['Orolli oshxona','Кухня с островом'],detail:['Orolcha bir tomondan ish yuzasi, ikkinchi tomondan nonushta uchun stol vazifasini bajaradi. Deraza yonidagi ochiq joy oshxonaga tabiiy yorug‘lik kiritadi.','Остров служит рабочей поверхностью со стороны кухни и столом для завтраков со стороны комнаты. Верхние шкафы оставляют окно открытым для дневного света.']},
  {key:'walnut',type:'closet',wide:true,title:['Bronza oynali shkaf','Шкаф с бронзовым стеклом'],detail:['Yong‘oq tusli fasadlar orasida bronza rangli shisha eshiklar bor. Ichki yoritish kiyimlarni tanlashni osonlashtiradi. Pastda tortmalar, yuqorida esa qutilar uchun tokcha joylashgan.','Между фасадами под орех расположены дверцы из тонированного стекла. Тёплая подсветка освещает одежду и выдвижные ящики. На верхней полке есть место для коробок.']},
  {key:'vanity',type:'closet',wide:true,images:['vanity','vanity-inside'],views:[['Fasad','Фасад'],['Ichki ko‘rinish','Внутри']],title:['Pardoz stolli shkaf','Шкаф с туалетным столиком'],detail:['Ko‘zgu va yoritilgan tokchalar uchun shkafning chap tomonida joy ajratilgan. Eshiklar ortida ikki qator ilgich, tortmalar va ochiq javonlar bor.','Слева от шкафа встроен столик с зеркалом и подсветкой. За дверцами расположены штанги для одежды, ящики и открытые полки.']},
  {key:'bedroom',type:'sleep',title:['Ko‘zguli yotoqxona','Спальня с туалетным столиком'],detail:['Dumaloq ko‘zgu va yoritilgan tokchalar shkafdagi ochiq qismga joylangan. Pastki tortmalar pardoz buyumlarini qo‘l ostida saqlashga yordam beradi.','Круглое зеркало и полки с подсветкой встроены в нишу между шкафами. Под столешницей остаётся место для косметики и мелочей.']},
  {key:'office',type:'office',real:true,images:['office','office-detail'],title:['Yoritilgan javonli ofis','Кабинет с подсветкой'],detail:['Ochiq javonlar ish stolining orqasidagi devorni to‘liq egallaydi. Tokchalarga o‘rnatilgan chiroqlar kitoblar va buyumlarni yoritadi.','За рабочим столом разместили стеллаж во всю стену. Свет под полками выделяет книги и предметы на фоне древесного рисунка.']},
  {key:'wall',type:'kitchen',title:['Bir qatorli oshxona','Линейная кухня'],detail:['Yuqori va pastki shkaflar orasidagi yog‘och tusli bo‘shliq ish yuzasini ajratib turadi. Baland shkaflar texnika bilan bir qatorda joylashgan.','Древесная ниша выделяет столешницу между светлыми фасадами. Высокие секции для техники завершают линию шкафов.']},
  {key:'niche',type:'closet',real:true,title:['Ochiq tokchali shkaf','Шкаф с открытой нишей'],detail:['Burchakdagi ochiq tokchaga tez-tez ishlatiladigan buyumlarni qo‘yish qulay. Uning ostida uchta tortma bor.','В углу оставили открытую полку для вещей, которыми часто пользуются. Под ней расположили три выдвижных ящика.']},
  {key:'kitchen',type:'kitchen',title:['Yog‘och tusli oshxona','Кухня в тёплых тонах'],tag:['Oshxona orolchasi','Кухонный остров'],tip:['Och rangli stol usti va yog‘och tusli bo‘rtma fasad.','Светлая столешница и рельефный фасад под дерево.'],detail:['Orolchaning bo‘rtma chiziqlari silliq fasadlardan ajralib turadi. Duxovka baland shkafga, idish yuvish joyi esa asosiy ish yuzasiga o‘rnatilgan.','У острова рельефная отделка под дерево, а у верхних шкафов гладкие светлые фасады. Духовой шкаф встроен в высокую секцию рядом с рабочей зоной.']},
  {key:'hallway',type:'closet',title:['Dahliz uchun shkaf','Шкаф в прихожую'],detail:['Yumshoq o‘rindiq yonidagi ochiq joy ustki kiyimlarni osish uchun mo‘ljallangan. Oyoq kiyimlar uchun pastda joy ajratilgan.','Открытая секция возле сиденья подходит для верхней одежды. Под скамьёй оставлено место для обуви.']}
];
projects.push(...designs.map(([key,type,title,detail])=>({key,type,title,detail})));
const byKey=key=>projects.find(p=>p.key===key);
Object.assign(copy,{
 wardrobeKind:['Shkaf · Vizualizatsiya','Шкаф · Визуализация'],
 wardrobeTitle:byKey('walnut').title,
 walnut:['Yong‘oq','Орех'],olive:['Zaytun','Оливковый'],graphite:['Grafit','Графит'],
 openDoors:['Eshiklarni ochish','Открыть дверцы'],closeDoors:['Eshiklarni yopish','Закрыть дверцы'],
 doorsClosed:['O‘rtadagi shisha eshiklar yopiq','Стеклянные дверцы в центре закрыты'],
 doorsOpen:['Shisha eshiklar ochiq. Ichkarida kiyim ilgich, tokcha va tortmalar bor.','Стеклянные дверцы открыты. Внутри видны штанга для одежды, полка и ящики.'],
 wardrobeLoadError:['Rasm yuklanmadi. Qayta urinib ko‘ring.','Не удалось загрузить изображение. Попробуйте ещё раз.']
});
const featured=['walnut','beige','vanity','concept-office','kids','walkin'];
const galleryItems=[...featured.map(byKey),...projects.filter(p=>!p.real&&!featured.includes(p.key))];
const scenes=[
  {key:'kitchen',x:78,y:73},
  {key:'bedroom',x:67,y:51,tag:['Pardoz stoli','Туалетный столик'],tip:['Shkaf orasidagi ko‘zgu va yoritilgan tokchalar.','Зеркало и полки с подсветкой в нише шкафа.']},
  {key:'walnut',x:70,y:47,tag:['Bronza oynali shkaf','Шкаф с бронзовым стеклом'],tip:['Yong‘oq tusli fasad, bronza rangli shisha va iliq ichki yoritish.','Фасады под орех, тонированное стекло и тёплая подсветка.']}
];
const shades=[
  {key:'cream',color:'#dfd2bd',name:['Qaymoqrang','Сливочный'],note:['Och fasadlar yorug‘likni qaytarib, oshxonani kengroq ko‘rsatadi.','Светлые фасады отражают дневной свет и зрительно расширяют кухню.']},
  {key:'olive',color:'#858568',name:['Zaytun','Оливковый'],note:['Zaytun rangi yog‘ochning iliq tuslari bilan uyg‘unlashadi.','Мягкий оливковый оттенок сочетается с тёплым рисунком дерева.']},
  {key:'graphite',color:'#484947',name:['Grafit','Графитовый'],note:['To‘q fasadlar och rangli stol usti va yog‘och bezakni ajratib ko‘rsatadi.','Тёмные фасады подчёркивают светлую столешницу и текстуру дерева.']}
];
const steps=[
 [['Narxini qanday bilsam bo‘ladi?','Как узнать стоимость?'],['Telegram orqali xona surati, taxminiy o‘lchamlar va sizga yoqqan namunani yuboring. Shu ma’lumotlar asosida dastlabki narxni hisoblaymiz.','Пришлите в Telegram фото комнаты, примерные размеры и понравившийся образец. По ним подготовим предварительный расчёт.']],
 [['O‘lchov va loyiha qanday tayyorlanadi?','Как проходят замер и проектирование?'],['O‘lchov vaqtini kelishamiz. Xonani o‘lchab, eshiklar, rozetkalar va texnika joyini hisobga olamiz. Materiallar, furnitura va ichki bo‘limlarni birga tanlaymiz.','Договоримся о времени замера. Учтём дверные проёмы, розетки и технику. Вместе подберём материалы, фурнитуру и внутреннее наполнение.']],
 [['Mebel qachon tayyor bo‘ladi?','Когда мебель будет готова?'],['Muddat loyiha hajmi va tanlangan materiallarga bog‘liq. Ishni boshlashdan oldin narx va muddatni tasdiqlaymiz. Tayyor mebelni yetkazib, o‘rnatamiz.','Срок зависит от объёма работ и выбранных материалов. До запуска в производство согласуем итоговую стоимость и сроки. Готовую мебель доставим и установим.']]
];
const stored=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
const remember=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let language=(new URLSearchParams(location.search).get('lang')||initialLanguage || stored('furniture-language','uz'))==='ru'?'ru':'uz';
const local=pair=>pair[language==='uz'?0:1], t=key=>local(copy[key]);
let favorites=new Set();
try{favorites=new Set(JSON.parse(stored('giometrie-favorites','[]')).filter(key=>byKey(key)))}catch{}
const roomFilters=['all','kitchen','closet','sleep','child','office','saved'];
const requestedRoom=new URLSearchParams(location.search).get('room');
let current=0,filter=roomFilters.includes(requestedRoom)?requestedRoom:'all',shade=0,activeProject,choice=null;
const mobile=matchMedia('(max-width:740px)');
const htmlText=(selector,value)=>{$(selector).textContent=value};
const unpop=()=>{$('.hotspot').setAttribute('aria-expanded','false');$('#info').hidden=true};
function positionHotspot(){
  const scene=scenes[current];
  if(mobile.matches){
    const start=$('.hero-copy .eyebrow').getBoundingClientRect().top-$('.hero').getBoundingClientRect().top;
    $('.hero').style.setProperty('--copy-start',start+'px');
  }
  $('.point').style.left=mobile.matches?'':scene.x+'%';
  $('.point').style.top=mobile.matches?'':scene.y+'%';
  $('.point').classList.toggle('kitchen-point',current===0);
}
function showSlide(index){
  current=(index+scenes.length)%scenes.length;
  $$('.scene').forEach((item,i)=>item.classList.toggle('current',current===i));
  $$('[data-scene]').forEach((item,i)=>{
    item.setAttribute('aria-pressed',i===current);
    $('img',item).alt=local(byKey(scenes[i].key).title);
  });
  htmlText('#now','0'+(current+1));
  $('.position i').style.transform='translateX('+current*100+'%)';
  unpop();positionHotspot();
  const s=scenes[current],p=byKey(s.key);
  htmlText('#info strong',local(s.tag||p.tag));htmlText('#info span',local(s.tip||p.tip));
  $('.hotspot').setAttribute('aria-label',local(s.tag||p.tag));
  const closet=s.key==='walnut';
  htmlText('#info button',t(closet?'choose':'see'));
  const mainAction=$('.hero-actions [data-quote]');
  mainAction.textContent=t(closet?'choose':'ask');
  mainAction.onclick=()=>closet?visitWardrobe():ask();
  htmlText('#announce',local(p.title));
}
$$('[data-slide]').forEach(b=>b.onclick=()=>showSlide(current+Number(b.dataset.slide)));
$$('[data-scene]').forEach(b=>b.onclick=()=>showSlide(Number(b.dataset.scene)));
$('.hotspot').onclick=()=>{const expanded=$('#info').hidden;$('#info').hidden=!expanded;$('.hotspot').setAttribute('aria-expanded',expanded)};
$('#info button').onclick=()=>{unpop();showProject(scenes[current].key)};
mobile.addEventListener('change',positionHotspot,{signal});
if('ResizeObserver' in window){
 const ro=new ResizeObserver(positionHotspot);
 ro.observe($('.hero'));ro.observe($('.hero-copy'));
 signal.addEventListener('abort',()=>ro.disconnect(),{once:true});
}
let gesture;
$('.hero').addEventListener('touchstart',e=>{gesture=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null},{passive:true});
$('.hero').addEventListener('touchend',e=>{
 if(!gesture)return;
 const dx=e.changedTouches[0].clientX-gesture.clientX,dy=e.changedTouches[0].clientY-gesture.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.7) showSlide(current+(dx<0?1:-1));
 gesture=null;
},{passive:true});
function menu(on){$('header').classList.toggle('open',on);$('.hamb').setAttribute('aria-expanded',on);$('.hamb').innerHTML=icon(on?'close':'menu');$('.hamb').setAttribute('aria-label',t(on?'close':'menu'))}
$('.hamb').onclick=e=>{
 const opening=!$('header').classList.contains('open');menu(opening);
 if(opening&&e.detail===0)$('nav a').focus({preventScroll:true});
};
scope.addEventListener('click',e=>{if(!e.target.closest('.point'))unpop();if(!e.target.closest('.hamb'))menu(false)});
scope.addEventListener('keydown',e=>{
 if($('dialog[open]'))return;
 if(e.key==='Escape'){unpop();if($('header').classList.contains('open'))$('.hamb').focus();menu(false)}
 if(e.target.closest('.hero')&&['ArrowLeft','ArrowRight'].includes(e.key))showSlide(current+(e.key==='ArrowLeft'?-1:1));
});
let shown=6;
const wardrobe=$('#wardrobe'), wardrobeViewer=$('#closet-viewer');
const wardrobeQuery=new URLSearchParams(location.search);
const palette=['walnut','olive','graphite'];
let facade=palette.includes(wardrobeQuery.get('facade'))?wardrobeQuery.get('facade'):'walnut';
let doorsOpen=wardrobeQuery.get('doors')==='open';
function revealWardrobe(){
 if(!['all','closet'].includes(filter)&&!(filter==='saved'&&favorites.has('walnut'))){
  filter='closet';shown=6;
  const url=new URL(location.href);url.searchParams.set('room','closet');
  history.replaceState(history.state,'',url);renderGallery();
 }
}
function visitWardrobe(){
 revealWardrobe();
 if(location.hash!=='#wardrobe')location.hash='wardrobe';
 wardrobe.focus({preventScroll:true});wardrobe.scrollIntoView({block:'start'});
}
// The studio lives in a shadow root, so resolve its section anchors locally.
function goToSection(hash, smooth) {
 const dest=scope.getElementById(hash.slice(1));
 if(!dest)return;
 if(dest===wardrobe)revealWardrobe();
 if(!dest.hasAttribute('tabindex'))dest.tabIndex=-1;
 dest.focus({preventScroll:true});
 dest.scrollIntoView({block:'start',behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});
}
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
 e.preventDefault();
 const hash=a.getAttribute('href');
 if(location.hash!==hash)history.pushState(history.state,'',hash);
 goToSection(hash,true);
});
window.addEventListener('hashchange',()=>goToSection(location.hash||'#top',false),{signal});
const wardrobePath=(finish,open)=>'/giometrie-wardrobe/'+(finish==='walnut'?'':'closet-')+finish+(open?'-open':'')+'.webp';
const wardrobeCache=new Map();
function warmWardrobe(finish,open){
 const path=wardrobePath(finish,open);
 if(!wardrobeCache.has(path)){
  const im=new Image();im.decoding='async';im.fetchPriority='low';im.src=path;
  im.onerror=()=>wardrobeCache.delete(path);
  wardrobeCache.set(path,im);
 }
 return wardrobeCache.get(path)
}
function prepareWardrobe(){
 for(const finish of palette)for(const open of [false,true])warmWardrobe(finish,open);
}
const viewerStage=$('.closet-stage',wardrobeViewer);
viewerStage.append($('.closet-scene',wardrobe).cloneNode(true));
wardrobeViewer.append($('.closet-controls',wardrobe).cloneNode(true));
let requestedImage=0;
function renderWardrobe(animate=false){
 const action=t(doorsOpen?'closeDoors':'openDoors');
 const label=[t('wardrobeTitle'),t(facade),t(doorsOpen?'doorsOpen':'doorsClosed')].join(' · ');
 const path=wardrobePath(facade,doorsOpen);
 $$('[data-facade]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.facade===facade));
 $$('.closet-scene').forEach(b=>{
  b.setAttribute('aria-label',action+' · '+label);
  const im=$('img',b);
  if(im.getAttribute('src')!==path){
   const prior=im.cloneNode();
   prior.alt='';prior.className='closet-fade';prior.setAttribute('aria-hidden','true');
   $('.closet-fade',b)?.remove();
   im.src=path;
   if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    b.append(prior);setTimeout(()=>prior.remove(),360)
   }
  }
  im.alt=label;
 });
 $$('.door-button').forEach(b=>{
  b.innerHTML=icon(doorsOpen?'door-closed':'door-open')+'<span>'+action+'</span>';
 });
 $$('.closet-status').forEach(el=>{el.classList.add('sr');el.textContent=label});
}
let desiredFacade=facade,desiredDoors=doorsOpen;
async function configureWardrobe(next,open){
 desiredFacade=next;desiredDoors=open;
 const request=++requestedImage;
 const im=warmWardrobe(next,open);
 const stage=wardrobeViewer.open?wardrobeViewer:wardrobe;
 stage.setAttribute('aria-busy','true');$('#ask-wardrobe').disabled=true;
 try{
  await im.decode();
  if(signal.aborted||request!==requestedImage)return;
  facade=next;doorsOpen=open;
  renderWardrobe(true);
  const url=new URL(location.href);
  url.hash='wardrobe';url.searchParams.set('facade',facade);
  if(doorsOpen)url.searchParams.set('doors','open');else url.searchParams.delete('doors');
  history.replaceState(history.state,'',url);
 }catch{
  if(request!==requestedImage)return;
  desiredFacade=facade;desiredDoors=doorsOpen;
  wardrobeCache.delete(wardrobePath(next,open));
  $$('.closet-status').forEach(el=>{el.textContent=t('wardrobeLoadError');el.classList.remove('sr')});
 }finally{
  if(request===requestedImage){$('#ask-wardrobe').disabled=false;for(const area of [wardrobe,wardrobeViewer])area.removeAttribute('aria-busy')}
 }
}
$$('[data-facade]').forEach(b=>b.onclick=()=>configureWardrobe(b.dataset.facade,desiredDoors));
$$('[data-door-switch]').forEach(b=>b.onclick=()=>configureWardrobe(desiredFacade,!desiredDoors));
$('.closet-expand').onclick=()=>showDialog(wardrobeViewer);
function askWardrobe(){
 if($('#ask-wardrobe').disabled)return;
 ask('closet',{key:'project-walnut',label:'project',value:t('wardrobeTitle')+' · '+t('tone').toLocaleLowerCase(language)+' — '+t(facade)});
}
$('#ask-wardrobe').onclick=askWardrobe;
if('IntersectionObserver' in window){
 const loadWardrobe=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)){prepareWardrobe();loadWardrobe.disconnect()}
 },{rootMargin:'300px'});
 loadWardrobe.observe(wardrobe);signal.addEventListener('abort',()=>loadWardrobe.disconnect(),{once:true});
}else prepareWardrobe();

function cards(items){
 return items.map(p=>{
  const liked=favorites.has(p.key);
  return '<article><button class="card" data-open="'+p.key+'"><figure><img loading="lazy" decoding="async" src="/studio/'+p.key+'-sm.webp" alt=""></figure><span class="meta">'+t(p.type)+'<span></span>'+t(p.real?'real':'visual')+'</span><h3>'+local(p.title)+'</h3></button><button class="circle like" aria-pressed="'+liked+'" data-save="'+p.key+'" aria-label="'+t(liked?'remove':'save')+' · '+local(p.title)+'">'+icon('heart')+'</button></article>';
 }).join('');
}
function renderGallery(){
 const keys=roomFilters;
 $('#installed').innerHTML=cards(projects.filter(p=>p.real));
 $('#designs .filters').innerHTML=keys.map(key=>'<button data-filter="'+key+'" aria-pressed="'+(filter===key)+'">'+(key==='saved'?icon('heart')+' ':'')+t(key)+(key==='saved'&&favorites.size?' ('+favorites.size+')':'')+'</button>').join('');
 const results=filter==='saved'?projects.filter(p=>favorites.has(p.key)):galleryItems.filter(p=>filter==='all'||p.type===filter);
 const list=results.filter(p=>p.key!=='walnut');
 wardrobe.hidden=results.length===list.length;
 const pin=$('#wardrobe [data-save]'),liked=favorites.has('walnut');
 pin.setAttribute('aria-pressed',liked);
 pin.setAttribute('aria-label',t(liked?'remove':'save')+' · '+t('wardrobeTitle'));
 $('#ideas').hidden=!wardrobe.hidden&&!list.length;
 $('#ideas').innerHTML=results.length?cards(list.slice(0,shown)):'<div class="empty"><p>'+t('empty')+'</p><button data-filter="all" class="text-link">'+t('all')+'</button></div>';
 $('#more-ideas').hidden=list.length<=6;
 $('#more-ideas').dataset.collapse=String(shown>=list.length);
 htmlText('#more-ideas',shown>=list.length?t('fewerIdeas'):t('moreIdeas')+' ('+(list.length-shown)+')');
}
function save(key){
 if(favorites.has(key))favorites.delete(key);else favorites.add(key);
 remember('giometrie-favorites',JSON.stringify([...favorites]));
 renderGallery();
}
function cardAction(e){
 const node=e.target.closest('button');if(!node)return;
 const {open,save:key,filter:next}=node.dataset;
 if(open)showProject(open);
 if(next){
  filter=next;shown=6;
  const url=new URL(location.href);
  if(filter==='all'||filter==='saved')url.searchParams.delete('room');
  else url.searchParams.set('room',filter);
  url.hash='designs';history.replaceState(history.state,'',url);
  renderGallery();$('[data-filter="'+filter+'"]').focus({preventScroll:true});
 }
 if(key){
  const area=e.currentTarget;save(key);
  const trigger=$('[data-save="'+key+'"]',area);
  (trigger&&!trigger.closest('[hidden]')?trigger:$('[data-filter="saved"]')).focus({preventScroll:true});
 }
}
$('#projects').addEventListener('click',cardAction);
$('#designs').addEventListener('click',cardAction);
$('#more-ideas').onclick=()=>{
 const collapse=$('#more-ideas').dataset.collapse==='true';
 const next=shown;
 shown=collapse?6:shown+6;
 renderGallery();
 if(collapse)$('#designs').scrollIntoView();
 else $('#ideas').children[next]?.querySelector('button').focus({preventScroll:true});
};
$('.enlarge').onclick=()=>{
 $('#zoom img').src=$('#photo').src;
 $('#zoom img').alt=$('#photo').alt;
 showDialog($('#zoom'));
};
$('#zoom img').onclick=()=>$('#zoom').close();
const tiers=['Ekonom','Premium','Platinum'];
const pick=$('#material-pick'),search=$('#lookup');
const decorName=s=>language==='uz'?s.uz:s.name;
const nativeName=s=>language==='uz'?s.uz+' ('+s.name+')':s.name;
const surfaceByFile=new Map(finishes.map(s=>[s.file,s]));
const countPerPage=12;
let tier='all',offset=0,activeFinish=null;
function normal(value){
 return value.toLowerCase().normalize('NFKC').replace(/ё/g,'е').replace(/[\s\u2018\u2019\u02BB\u02BC'\-’`]+/g,'');
}
function selectDecor(){
 const s=surfaceByFile.get(pick.value),preview=$('#picked-swatch');
 preview.hidden=!s;
 if(s)preview.src='/studio/small-'+s.file;
}
pick.onchange=selectDecor;
function materialText(){
 const current=pick.value;
 pick.replaceChildren(new Option(t('later'),''));
 for(const cat of tiers){
  const group=document.createElement('optgroup');
  group.label=cat;
  for(const s of finishes.filter(s=>s.category===cat).sort((a,b)=>decorName(a).localeCompare(decorName(b),language))){
   group.append(new Option(decorName(s),s.file))
  }
  pick.append(group);
 }
 pick.value=current;selectDecor();
 $('#classes').innerHTML=['all',...tiers].map(key=>'<button data-tier="'+key+'">'+(key==='all'?t('all'):key)+' <span>'+ (key==='all'?finishes.length:finishes.filter(s=>s.category===key).length)+'</span></button>').join('');
 drawFinishes();
}
function drawFinishes(){
 const needle=normal(search.value);
 const list=finishes.filter(s=>(tier==='all'||s.category===tier)&&(!needle||normal(s.uz).includes(needle)||normal(s.name).includes(needle)));
 $$('[data-tier]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.tier===tier));
 const grid=$('#swatches');grid.replaceChildren();
 for(const s of list.slice(offset,offset+countPerPage)){
  const b=document.createElement('button');
  b.className='swatch';b.type='button';
  const im=new Image();im.src='/studio/small-'+s.file;im.alt='';im.loading='lazy';im.width=240;im.height=240;
  const label=document.createElement('strong'),group=document.createElement('span');
  label.textContent=decorName(s);group.textContent=s.category;
  b.append(im,label,group);grid.append(b);b.onclick=()=>finishDetail(s);
 }
 $('#before').disabled=!offset;$('#after').disabled=offset+countPerPage>=list.length;
 $('.pager').hidden=list.length===0;
 htmlText('#range',list.length?(offset+1)+'–'+Math.min(list.length,offset+countPerPage)+' / '+list.length:'');
 if(!list.length){
  grid.innerHTML='<div class="empty" role="status"><p>'+t('noResults')+'</p><button class="text-link">'+t('reset')+'</button></div>';
  $('button',grid).onclick=()=>{tier='all';offset=0;search.value='';drawFinishes();search.focus({preventScroll:true})};
 }
}
function pageTurn(delta){
 offset+=delta*countPerPage;drawFinishes();
 if($('.decks').getBoundingClientRect().top<0) $('.decks').scrollIntoView({block:'start'});
 $('#swatches button')?.focus({preventScroll:true});
}
$('#before').onclick=()=>pageTurn(-1);$('#after').onclick=()=>pageTurn(1);
$('#classes').onclick=e=>{
 const btn=e.target.closest('[data-tier]');
 if(!btn)return;
 tier=btn.dataset.tier;offset=0;drawFinishes();
};
search.oninput=()=>{offset=0;drawFinishes()};
function finishDetail(s){
 activeFinish=s;
 $('#sample-close').src='/studio/sample-'+s.file;
 $('#sample-close').alt=decorName(s);
 htmlText('#finish-class',s.brand+' · '+s.category);
 htmlText('#finish-name',decorName(s));
 htmlText('#finish-original',language==='uz'?s.name:s.uz);
 htmlText('#finish-size',t('sheet')+' · '+s.size);
 showDialog($('#sample-details'));
}
$('#sample-ask').onclick=()=>{
 $('#sample-details').close();
 ask('kitchen',null,activeFinish.file);
};
function renderAgreement(){
 const sections=[...contractInfo,[copy.annexes,copy.annexList]];
 $('#terms').innerHTML=sections.map(([head,body],i)=>'<details '+(!i?'open':'')+'><summary>'+local(head)+icon('plus')+'</summary><p>'+local(body)+'</p></details>').join('');
 $('#terms-pdf').href='/studio/Giometrie-'+(language==='uz'?'Shartnoma':'Dogovor')+'.pdf';
 $('#get-agreement').href='https://t.me/giometrieuz?text='+encodeURIComponent(t('agreementText'));
}
function showDialog(d){
 unpop();menu(false);
 d.showModal();d.scrollTop=0;document.documentElement.classList.add('studio-modal');
}
$$('dialog').forEach(d=>{
 $('[data-close]',d).onclick=()=>d.close();
 d.addEventListener('close',()=>{if(!$('dialog[open]'))document.documentElement.classList.remove('studio-modal')});
 d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)d.close()}})
});
const film=$('#film video');
$$('[data-watch]').forEach(b=>b.onclick=()=>{showDialog($('#film'));film.play().catch(()=>{})});
$('#film').onclose=()=>{film.pause();film.currentTime=0};
function refreshSave(){
 const isSaved=favorites.has(activeProject.key);
 $('.save-text').setAttribute('aria-pressed',isSaved);htmlText('.save-text span',t(isSaved?'remove':'save'));
}
$('.save-text').onclick=()=>{save(activeProject.key);refreshSave()};
function showProject(key){
 if(key==='walnut'){visitWardrobe();return}
 const p=activeProject=byKey(key),images=p.images||[key];
 $('#photo').classList.toggle('panorama',key==='kitchen');
 $('#project').classList.toggle('wide-view',p.wide||designs.some(d=>d[0]===key)||key==='kitchen');
 htmlText('#project-title',local(p.title));htmlText('#project-description',local(p.detail));
 htmlText('#kind',t(p.type)+' · '+t(p.real?'real':'visual'));
 const views=$('.view-options');
 views.hidden=!p.views;
 views.replaceChildren();
 const showImage=i=>{
   const label=p.views?local(p.views[i]):String(i+1);
   $('#photo').src='/studio/'+images[i]+'.webp';$('#photo').alt=local(p.title)+' · '+label;
   $$('.filmstrip button, .view-options button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 };
 if(p.views){
   p.views.forEach((view,i)=>{
     const button=document.createElement('button');
     button.type='button';button.textContent=local(view);button.onclick=()=>showImage(i);
     views.append(button);
   })
 }
 $('.filmstrip').innerHTML=images.length>1&&!p.views?images.map((img,i)=>'<button aria-label="'+local(p.title)+' · '+(i+1)+'"><img alt="" src="/studio/'+img+'.webp"></button>').join(''):'';
 $$('.filmstrip button').forEach((b,i)=>b.onclick=()=>showImage(i));
 showImage(0);refreshSave();showDialog($('#project'));
}
function selectTone(i){
 shade=i;const s=shades[shade];
 $('#sample').src='/studio/'+s.key+'.webp';$('#sample').alt=t('kitchen')+' · '+local(s.name);
 $$('.colors button').forEach((b,j)=>b.setAttribute('aria-pressed',shade===j));htmlText('.color-note',local(s.note));
}
function materials(){
 $('.colors').innerHTML=shades.map(s=>'<button><i style="--swatch:'+s.color+'">'+icon('tick')+'</i>'+local(s.name)+'</button>').join('');
 $$('.colors button').forEach((b,i)=>b.onclick=()=>selectTone(i));
 selectTone(shade);
}
const form=$('#brief'),quote=$('#quote');
// Keep drafts only while the tab is open. A different product never inherits measurements.
const drafts = new Map();
let draftKey = '';
function storeDraft(){
 if(draftKey) drafts.set(draftKey,[$('#size').value,$('#note').value]);
}
function switchDraft(next){
 storeDraft();
 draftKey=next;
 const [size,note]=drafts.get(draftKey)||['',''];
 $('#size').value=size;
 $('#note').value=note;
}
function resetChoice(){choice=null;$('.chosen').hidden=true}
function review(on){
 form.hidden=on;$('#form-intro').hidden=on;$('#review').hidden=!on;quote.scrollTop=0;
 htmlText('#copy span',t('copy'));htmlText('#status','');
}
function ask(type='kitchen',picked=null,selected=''){
 pick.value=selected;selectDecor();
 review(false);resetChoice();switchDraft(picked?.key||type);
 $('#types input[value="'+type+'"]').checked=true;
 if(picked){
  choice=picked;htmlText('.chosen span',t(choice.label)+' · '+choice.value);$('.chosen').hidden=false;
 }
 showDialog(quote);
}
$('#types').onchange=()=>{resetChoice();switchDraft($('#types input:checked').value)};
$('.chosen button').onclick=()=>{resetChoice();switchDraft($('#types input:checked').value)};
$$('[data-quote]').forEach(b=>b.onclick=()=>ask());
$('#ask-project').onclick=()=>{$('#project').close();ask(activeProject.type,{key:'project-'+activeProject.key,label:'project',value:local(activeProject.title)})};
$('#ask-color').onclick=()=>ask('kitchen',{key:'sample-'+shades[shade].key,label:'tone',value:local(shades[shade].name)});
const msg=$('#message');
function updateLink(){
 const value=msg.value.trim();
 $('#send').href='https://t.me/giometrieuz'+(value?'?text='+encodeURIComponent(value):'');
 htmlText('#copy span',t('copy'))
}
form.onsubmit=e=>{
 e.preventDefault();
 const kind=$('#types input:checked').value;
 const lines=[t('hello'),t('category')+': '+t(kind)];
 if(choice)lines.push(t(choice.label)+': '+choice.value);
 const finish=surfaceByFile.get(pick.value);
 if(finish)lines.push(t('finish')+': '+nativeName(finish)+' · '+finish.brand+' · '+finish.category);
 if($('#size').value.trim())lines.push(t('measure')+': '+$('#size').value.trim());
 if($('#note').value.trim())lines.push(t('notes')+': '+$('#note').value.trim());
 msg.value=lines.join('\n');updateLink();review(true);$('#send').focus({preventScroll:true})
};
msg.oninput=updateLink;
$('#back').onclick=()=>{review(false);$('#types input:checked').focus({preventScroll:true})};
$('#copy').onclick=async()=>{
 let result;
 try{await navigator.clipboard.writeText(msg.value);result=t('copied')}
 catch{msg.focus();msg.select();result=t('select')}
 htmlText('#copy span',result);htmlText('#status',result);
};
function render(){
 scope.host.lang=language;document.documentElement.lang=language;document.title=t('title');
 $$('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));
 $$('[data-aria]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.aria)));
 $$('[data-ph]').forEach(n=>n.placeholder=t(n.dataset.ph));
 $$('[data-language]').forEach(n=>n.setAttribute('aria-pressed',language===n.dataset.language));
 $('#types').innerHTML=['kitchen','closet','sleep','child','office','other'].map(key=>'<label><input type="radio" name="type" value="'+key+'"><span>'+t(key)+'</span></label>').join('');
 $('#steps').innerHTML=steps.map(([label,a],i)=>'<details '+(i?'':'open')+'><summary>'+local(label)+icon('plus')+'</summary><p>'+local(a)+'</p></details>').join('');
 showSlide(current);renderGallery();renderWardrobe();materials();materialText();renderAgreement();
}
$$('[data-language]').forEach(btn=>btn.onclick=()=>{
 language=btn.dataset.language;syncLanguage(language);
 const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);
 render();
});
const showBar=()=>{$('.mobile-bar').hidden=!mobile.matches||$('.hero').getBoundingClientRect().bottom>0||$('footer').getBoundingClientRect().top<window.innerHeight};
window.addEventListener('scroll',showBar,{passive:true,signal});window.addEventListener('resize',showBar,{signal});
render();
if(language!==initialLanguage)syncLanguage(language);
if(location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(!signal.aborted)goToSection(location.hash,false);
}));
$('.mobile-bar [data-quote]').onclick=()=>{
 const rect=wardrobe.getBoundingClientRect();
 if(!wardrobe.hidden&&rect.top<innerHeight*.5&&rect.bottom>innerHeight*.5)askWardrobe();
 else ask()
};
showBar();

const bag=$('.bag span');
bag.hidden=!totalItems;bag.textContent=String(totalItems||0);
return () => {
 lifecycle.abort();
 requestedImage++;
 film.pause();
 document.documentElement.classList.remove('studio-modal');
 scope.replaceChildren();
};
}
