import { decorateNewYear } from './new-year.js';
import { apartmentCopy, createApartments } from './apartments.js';
import { studioSearch } from './studioSearch.ts';
import { finishes } from './studio-collections.js';

// All markup is a bundled, static template. User input is only used as text or encoded form values.
export function mountStudio(scope, initialLanguage, syncLanguage, catalogMode=false) {
const lifecycle = new AbortController();
const { signal } = lifecycle;

const $ = (selector, root=scope) => root.querySelector(selector);
const $$ = (selector, root=scope) => Array.from(root.querySelectorAll(selector));
const icon = key => '<svg aria-hidden="true"><use href="#'+key+'"/></svg>';
// Only mount the active view. Inactive images and controls stay out of the document.
for(const view of $$('template[data-view]')){
 if(view.dataset.view===(catalogMode?'catalog':'home'))view.replaceWith(view.content);
 else view.remove();
}
const mast=$('#top');
mast.className=catalogMode?'palette-head':'hero';
if(!catalogMode)mast.setAttribute('aria-labelledby','main-title');
const copy = {
 ...apartmentCopy,
 navContact:['Aloqa','Контакты'],
 kicker:['Toşkent · Mebel fabrikasi','Ташкент · Мебельная фабрика'],
 ask:['Narxni biliş','Узнать стоимость'],
 menu:['Menyu','Меню'],close:['Yopiş','Закрыть'],
 next:['Keyingi loyiha','Следующий проект'],previous:['Oldingi loyiha','Предыдущий проект'],
 all:['Barçasi','Все'],contact:['Xonadoningizga mebel tanlaymizmi?','Подберём мебель для вашей квартиры?'],
 city:['Shourum · Toshkent, Olmazor tumani, Yangi Olmazor ko‘chasi, 47','Шоурум · Ташкент, Алмазарский район, улица Янги Олмазор, 47'],call:['Qönğiroq','Позвонить'],
 copied:['Nusxa olindi','Скопировано'],hello:['Assalomu alaykum, GIOMETRIE!','Здравствуйте, GIOMETRIE!'],
 send:['Telegramni oçiş','Открыть Telegram'],terms:['Şartnoma · PDF','Договор · PDF'],
 samples:['Ranglar katalogi','Каталог цветов'],
 paletteTitle:['Ranglar katalogi — GIOMETRIE','Каталог цветов — GIOMETRIE'],
 apBack:['Xonadonlarga qaytiş','К планировкам'],
 apCount:['Turar joy majmualari','Жилые комплексы'],
 pdf:['113 ta dekor · PDF','113 декоров · PDF'],classes:['Dekor toifasi','Категория декора'],search:['Dekor nomi böyiça qidiriş','Поиск по названию декора'],
 boardIntro:['Korpus va fasadlar uçun laminatlangan DSP (LDSP) va MDF (LMDF) variantlarini taklif qilamiz. Dekorni tanlang, biz uning qaysi materialda mavjudligini aniqlaymiz.','Для корпуса и фасадов предлагаем ламинированные ДСП и МДФ. Выберите декор, и мы уточним, на каком материале он доступен.'],
 confirmColor:['Ekranda rang farq qilişi mumkin. Yakuniy tanlovni asl namuna bilan soliştiring.','Цвет на экране может отличаться. Перед заказом сверьте оттенок с образцом материала.'],
 allDecor:['Barça dekorlarni köriş','Все декоры'],before:['Oldingi namunalar','Предыдущие образцы'],after:['Keyingi namunalar','Следующие образцы'],
 noResults:['Bu nomdagi dekor topilmadi.','Декор с таким названием не найден.'],reset:['Barça namunalarni körsatiş','Показать все образцы'],
 sheet:['List ölçami','Формат листа'],finishAsk:['Şu dekor bilan narxini söraş','Рассчитать с этим декором'],
 optional:['Dekor (ixtiyoriy)','Декор (по желанию)'],later:['Keyinroq tanlayman','Выберу позже'],finish:['Dekor','Декор'],
};
const stored=(key,fallback)=>{try{return localStorage.getItem(key)||fallback}catch{return fallback}};
const remember=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let language=(new URLSearchParams(location.search).get('lang')||initialLanguage || stored('furniture-language','uz'))==='ru'?'ru':'uz';
const local=pair=>pair[language==='uz'?0:1], t=key=>local(copy[key]);
const mobile=matchMedia('(max-width:740px)');
const htmlText=(selector,value)=>{$(selector).textContent=value};
// Cross-page links reflect the latest selection, even if opened in a new tab.
const catalogLinks=$$('[data-catalog]');
const homeLinks=catalogMode?$$('a[href="#apartments"]'):[];
const logos=catalogMode?$$('a.brand'):[];
const languageLinks=$$('[data-language]');
function updateLinks(){
 for(const link of languageLinks){
  const destination=new URL(location.href);
  destination.searchParams.set('lang',link.dataset.language);
  link.href=destination.href;
  link.setAttribute('aria-current',String(language===link.dataset.language));
 }
 const url=new URL(location.href);
 url.searchParams.set('lang',language);
 if(catalogMode){
  url.pathname='/';url.hash='apartments';
  homeLinks.forEach(a=>a.href=url.href);
  url.hash='';
  logos.forEach(a=>a.href=url.href);
  catalogLinks.forEach(a=>{a.href='#top';a.setAttribute('aria-current','page')});
 }else{
  url.pathname='/catalog';url.hash='';
  catalogLinks.forEach(a=>a.href=url.href);
 }
}
updateLinks();
const apartments=createApartments({$, $$, local, t, showDialog, goToSection, signal, selectedDecor, catalogMode, updateLinks});
function showSlide(delta){ apartments.advance(delta) }
if(!catalogMode){
$$('[data-slide]').forEach(b=>b.onclick=()=>showSlide(Number(b.dataset.slide)));
let gesture;
$('.hero').addEventListener('touchstart',e=>{gesture=e.touches.length===1&&!e.target.closest('button,a')?e.touches[0]:null},{passive:true});
$('.hero').addEventListener('touchend',e=>{
 if(!gesture)return;
 const dx=e.changedTouches[0].clientX-gesture.clientX,dy=e.changedTouches[0].clientY-gesture.clientY;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.7) showSlide((dx<0?1:-1));
 gesture=null;
},{passive:true});
}
function menu(on){$('header').classList.toggle('open',on);$('.hamb').setAttribute('aria-expanded',on);$('.hamb').innerHTML=icon(on?'close':'menu');$('.hamb').setAttribute('aria-label',t(on?'close':'menu'))}
$('.hamb').onclick=e=>{
 const opening=!$('header').classList.contains('open');menu(opening);
 if(opening&&e.detail===0)$('nav a').focus({preventScroll:true});
};
// The menu button replaces its own SVG when toggled. Keep the original click path.
scope.addEventListener('click',e=>{
 if($('header').classList.contains('open')&&!e.composedPath().includes($('.hamb')))menu(false);
},{signal});
scope.addEventListener('keydown',e=>{
 if($('dialog[open]'))return;
 if(e.key==='Escape'){if($('header').classList.contains('open'))$('.hamb').focus();menu(false)}
 if(e.target.closest('.hero')&&['ArrowLeft','ArrowRight'].includes(e.key))showSlide((e.key==='ArrowLeft'?-1:1));
});
// The studio lives in a shadow root, so resolve its section anchors locally.
function goToSection(hash, smooth) {
 const legacy={'#wardrobe':'apartments','#projects':'apartments','#designs':'apartments','#contract':'contact','#about':'contact','#color-demo':'materials'};
 const dest=scope.getElementById(legacy[hash]||hash.slice(1));
 if(!dest)return;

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
window.addEventListener('hashchange',()=>{
 if(!catalogMode&&['#materials','#color-demo'].includes(location.hash)){
   location.replace(catalogLinks[0].href);return;
 }
 goToSection(location.hash||'#top',false);
},{signal});
const tiers=['Ekonom','Premium','Platinum'];
const pick=$('#material-pick'),search=$('#lookup');
const decorName=s=>language==='uz'?s.uz:s.name;
const nativeName=s=>language==='uz'?s.uz+' ('+s.name+')':s.name;
const surfaceByFile=new Map(finishes.map(s=>[s.file,s]));
const countPerPage=12;
let tier='all',offset=0,activeFinish=null;
function normal(value){
 // Match both Uzbek alphabets and searches typed without apostrophes.
 return value.normalize('NFKC').toLowerCase()
  .replace(/ö/g,'o').replace(/ğ/g,'g').replace(/ş/g,'sh').replace(/ç/g,'ch')
  .replace(/ё/g,'е').replace(/[\s‘’ʻʼ'`-]+/g,'');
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
 if(!catalogMode)return;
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
if(catalogMode){
$('#before').onclick=()=>pageTurn(-1);$('#after').onclick=()=>pageTurn(1);
$('#classes').onclick=e=>{
 const btn=e.target.closest('[data-tier]');
 if(!btn)return;
 tier=btn.dataset.tier;offset=0;drawFinishes();
};
search.oninput=()=>{offset=0;drawFinishes()};
}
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
function selectedDecor(){
 const s=surfaceByFile.get(pick.value);
 return s ? t('finish')+' · '+nativeName(s)+' · '+s.brand+' · '+s.category : '';
}
if(catalogMode)$('#sample-ask').onclick=()=>{
 $('#sample-details').close();
 pick.value=activeFinish.file;
 selectDecor();
 apartments.request();
};
function showDialog(d){
 menu(false);
 d.showModal();d.scrollTop=0;document.documentElement.classList.add('studio-modal');
}
$$('dialog').forEach(d=>{
 $('[data-close]',d).onclick=()=>d.close();
 d.addEventListener('close',()=>{if(!$('dialog[open]'))document.documentElement.classList.remove('studio-modal')});
 d.addEventListener('click',e=>{if(e.target===d){const b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)d.close()}})
});
const serviceCards=$$('.service-list article').map(card=>{
 const name=document.createElement('h3');
 const description=document.createElement('p');
 const ask=document.createElement('a');
 ask.className='text-link';
 ask.target='_blank';ask.rel='noopener noreferrer';
 card.append(name,description,ask);
 return {name,description,ask,image:card.querySelector('img')};
});
function render(){
 const search=studioSearch[language];
 scope.host.lang=language;document.documentElement.lang=language;
 document.title=search[catalogMode?'catalog':'home'].title;
 if(!catalogMode){
  htmlText('#services-title',search.heading);
  const alt=local([['Yog‘och rangidagi oshxona mebeli','Ochiq tokchali garderob','Dahliz uchun o‘rnatilgan shkaf'],['Кухня с фасадами под дерево','Гардеробная с открытыми полками','Встроенный шкаф в прихожей']]);
  serviceCards.forEach(({name,description,ask,image},i)=>{
   const [title,body]=search.services[i];
   name.textContent=title;description.textContent=body;image.alt=alt[i];
   ask.textContent=local(['Telegramda narxini so‘rash','Узнать цену в Telegram']);
   ask.setAttribute('aria-label',title+' · '+ask.textContent);
   ask.href='https://t.me/giometrieuz?text='+encodeURIComponent(t('hello')+' '+title+'. '+t('apAsk'));
  });
 }
 $$('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));
 $$('[data-aria]').forEach(n=>n.setAttribute('aria-label',t(n.dataset.aria)));
 $$('[data-ph]').forEach(n=>n.placeholder=t(n.dataset.ph));
 $('#terms-pdf').href='/studio/Giometrie-'+(language==='uz'?'Shartnoma':'Dogovor')+'.pdf';
 updateLinks();
 if(!catalogMode)apartments.render();
 materialText();
}
languageLinks.forEach(btn=>btn.onclick=event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
 event.preventDefault();
 language=btn.dataset.language;syncLanguage(language);
 const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);
 render();
});
const showBar=()=>{$('.mobile-bar').hidden=!mobile.matches||mast.getBoundingClientRect().bottom>0||$('footer').getBoundingClientRect().top<window.innerHeight};
window.addEventListener('scroll',showBar,{passive:true,signal});window.addEventListener('resize',showBar,{signal});
decorateNewYear({ mast, footer: $('footer'), copy, t, signal });
render();
if(language!==initialLanguage)syncLanguage(language);
if(location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>{
 if(signal.aborted)return;
 // Campaign links land directly on the requested flat. The general link shows the whole directory.
 const direct=!catalogMode&&location.hash==='#apartments'&&new URLSearchParams(location.search).has('flat')&&!$('#nrg-projects').hidden;
 goToSection(direct?'#nrg-plan':location.hash,false);
}));
$$('[data-quote]').forEach(b=>b.onclick=()=>apartments.request());
showBar();
return () => {
 lifecycle.abort();
 document.documentElement.classList.remove('studio-modal');
 scope.replaceChildren();
};
}
