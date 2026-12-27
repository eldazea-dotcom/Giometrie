import { bindNrg } from './nrg-directory.js';
import { additional } from './nrg-homes.js';
import { flats } from './flat-data.js';
import { floorPlans } from './flat-plans.js';
import { photos as existingPhotos } from './flat-images.js';
import { bindPlanInfo, examples } from './bi-gallery.js';
const photos={...existingPhotos,...examples};

export const apartmentCopy = {
  line1:['Butun uy uçun','Мебель под ключ'],
  line2:['mebel','для квартиры'],
  intro:['Majmuangizni tanlang va xonadoningiz çizmasiga mos mebellarni köring. Biz ularni tayyorlaymiz va örnatamiz.','Выберите жилой комплекс и посмотрите мебель по плану вашей квартиры. Мы изготовим и установим весь комплект.'],
  title:['GIOMETRIE — Toşkentda butun xonadon uçun mebel','GIOMETRIE — мебель под ключ в Ташкенте'],
  apNav:['Xonadonlar','Квартиры'],
  apChoose:['Xonadonni tanlaş','Выбрать квартиру'],apHeroQuote:['Narxni biliş','Узнать цену'],
  apTitle:['Xonadoningizni tanlang','Выберите квартиру'],
  apBuilder:['Quruvçi kompaniya','Застройщик'],
  apSource:['Asl çizma','Исходный план'],
  apShare:['Havolani nusxalaş','Скопировать ссылку'],
  apHelp:['Mebelni köriş uçun çizmadagi belgini bosing.','Нажмите на значок на плане, чтобы увидеть мебель.'],
  apConcept:['Bu GIOMETRIE mustaqil tayyorlagan dizayn namunasi. Mebelning aniq ölçamlarini joyida tekşiramiz.','Схема и интерьеры — самостоятельная концепция GIOMETRIE по опубликованной планировке. Размеры уточним на замере.'],
  apChooseRoom:['Mebelni tanlang','Выберите зону'],
  apPrice:['Xonadon uçun narxni biliş','Рассчитать всю квартиру'],
  apRequest:['Mebel narxini biliş','Расчёт стоимости'],
  apFirst:['Ismingiz','Ваше имя'],apTel:['Telefon','Телефон'],
  apHome:['Turar joy majmuasi','Жилой комплекс'],
  apWant:['Qanday mebel kerak?','Какая мебель нужна?'],
  apNote:['Izoh','Комментарий'],
  apPlaceholder:['Masalan, texnika ölçami yoki qöşimça istaklar','Например, размеры техники или ваши пожелания'],
  apTelegram:['Ism va telefonni xohişingizga köra kiriting. Telegramda xabarni tekşirib, çizmangizni qöşib yuboring.','Имя и телефон можно не заполнять. Проверьте и отправьте сообщение в Telegram. Там же можно приложить свой план.'],
  apAll:['Butun xonadon','Вся квартира'],
  apFull:['Oşxona, yotoqxona, dahliz, TV zona va şkaflar','Кухня, спальня, прихожая, ТВ-зона и шкафы'],
  apAsk:['Mebel narxini hisoblab bering.','Рассчитайте, пожалуйста, стоимость мебели.'],
  apZone:['Şu mebel narxini biliş','Рассчитать эту мебель'],
  apShow:['Rasmni kattalaştiriş','Увеличить изображение'],
  apPhoneErr:['Telefon raqamini tekşiring.','Проверьте номер телефона.']
};
const roomNames=[['Oşxona','Кухня'],['Yotoqxona','Спальня'],['Dahliz','Прихожая'],['TV zona','ТВ-зона'],['Şkaflar','Шкафы']];
const icons=[
'M2 4h20v16H2zM2 10h20M2 14h20M9 4v6m6-6v6M7 14v6m10-6v6m-7-3h4',
'M2 19v-7h20v7M2 17h20M4 12V5h16v7M7 12V9h4v3m2 0V9h4v3',
'M5 21V3h14v18M3 21h18M9 21V6h7v15M13 14h.6',
'M2 4h20v12H2zM8 20h8M12 16v4',
'M4 3h16v17H4zM12 3v17M9 10v3m6-3v3M6 20v1m12-1v1'
].map(d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>');
const homes=[...flats,...additional];
const planCount=homes.filter(f=>!f.extra||f.svg&&!f.part).length;
const galleries=homes.filter(f=>!f.extra);
const builders=[...new Set(flats.map(a=>a.developer))];
const heroRooms={zamon:3,four:0,family:1,sohil:3,regnum:0,ramazon:1,boulevard:3};

export function createApartments({$, $$, local, t, showDialog, goToSection, signal, selectedDecor}) {
 const params = new URLSearchParams(location.search);
 if(location.hash==='#nrg-projects')params.delete('flat');
 let flat=homes.find(a=>a.id===params.get('flat'))||flats[0];
 let room=/^[0-4]$/.test(params.get('zone'))?Number(params.get('zone')):0;
 const unit=()=>local(['m²','м²']);
 const label=f=>f.rooms+local([' xonali','-комн.'])+' · '+f.area+' '+unit();
 const project=f=>f.project+(f.city?' · '+local(f.city):'');
 const title=f=>project(f)+(f.area?' · '+label(f):'');
 const name=(i,f=flat)=>i===1&&f.id==='nigorxonim'?local(['Divan','Диван']):local(roomNames[i]);
 const planInfo=bindPlanInfo({$,local,label,showDialog});
 const refreshNrg=bindNrg({$,local,choose:changeFlat,ask,homes,label,total:planCount,goToSection});
 const quote=$('#ap-quote'), viewer=$('#ap-zoom'), form=$('#ap-form');
 const diagram=$('.ap-drawing'), home=$('#ap-home'), what=$('#ap-what');
 const setText=(sel,str)=>{$(sel).textContent=str};
 const buttons=(parent,options,attribute,callback)=>{
   const target=$(parent);
   target.replaceChildren(...options.map((entry,i)=>{
     const b=document.createElement('button');
     b.type='button'; b.setAttribute(attribute,i);
     b.innerHTML=entry;
     b.onclick=()=>callback(i);
     return b;
   }));
 };
 const zoneOptions=f=>{
   const selected=what.value||'all';
   what.replaceChildren(new Option(t('apAll'),'all'),...roomNames.map((r,i)=>new Option(name(i,f),i)));
   what.value=selected;
 };
 home.onchange=()=>zoneOptions(homes.find(f=>f.id===home.value)||flat);
 const pressed=(selector,index)=> $$(selector).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 const address=(target=flat,zone=room)=>{
   const url=new URL(location.href);
   url.searchParams.set('flat',target.id);
   url.searchParams.set('zone',zone);
   url.hash='apartments';
   return url;
 };
 function syncURL() {
   const url=address();
   url.hash=['#apartments','#nrg-projects','#nrg-plan'].includes(location.hash)?'apartments':location.hash;
   history.replaceState(history.state,'',url);
 }
 function revealRoom(){
   const section=$('.ap-right');
   if(window.matchMedia('(max-width:800px)').matches){
     section.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   }
 }
 function selectRoom(n,scroll=false,update=true){
   if(flat.extra)return;
   room=(n+5)%5;
   if(update)syncURL();
   pressed('[data-zone]',room);
   $$('.ap-pin').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pin===room)));
   const size=flat.sizes[room], text=name(room)+(size?' · '+size+' '+unit():'');
   const caption=flat.project+' · '+text;
   const photo=photos[flat.photos[room]];
   const image=$('.ap-image img');
   image.src=photo;image.alt=caption;
   $('.ap-image').setAttribute('aria-label',t('apShow')+' · '+caption);
   setText('.ap-details h3', text);
   setText('.ap-details p',local(flat.ideas[room]));
   setText('#az-caption',caption);
   if(viewer.open){$('#ap-zoom img').src=photo;$('#ap-zoom img').alt=caption}
   if(scroll) revealRoom();
 }
 function changeFlat(f,update=true){
   flat=f;
   refreshNrg(f);
   showCover();
   pressed('[data-builder]',builders.indexOf(f.developer));
   const isBi=f.developer==='NRG-BI';
   const brand=isBi?f.developer+' / '+f.project:f.developer;
   const choices=homes.filter(p=>p.developer===f.developer&&(!isBi||p.project===f.project));
   const opts=$('.ap-options');
   if(opts.dataset.brand!==brand||opts.dataset.lang!==t('apNav')){
     buttons('.ap-options',(isBi&&choices.length<2?[]:choices).map(p=>'<strong>'+p.project+'</strong><span>'+label(p)+'</span>'),'data-flat',i=>changeFlat(choices[i]));
     opts.dataset.brand=brand;
     opts.dataset.lang=t('apNav');
   }
   pressed('[data-flat]',choices.indexOf(flat));
   if(f.extra){if(update)syncURL();return}
   $$('.ap-tabs button span').forEach((node,i)=>node.textContent=name(i));
   zoneOptions(f);
   const notice=local(['GIOMETRIE mebel joylashuvi namunasi. Tasvirlar dizayn g‘oyasini ko‘rsatadi. Aniq o‘lchamlarni joyida tekshiramiz.','Вариант расстановки мебели от GIOMETRIE. Интерьеры иллюстрируют идею. Точные размеры уточним на замере.']);
   const cityNote=f.city?local([' Andijonga yetkazish va o‘rnatish imkoniyatini oldindan kelishamiz.',' Доставку и сборку в Андижане согласуем отдельно.']):'';
   setText('.ap-below p',f.details?notice+cityNote:t('apConcept'));
   setText('.ap-name strong',project(f)+' · '+f.area+' '+unit());
   planInfo(f);
   diagram.innerHTML=f.svg||floorPlans[f.id];
   const drawing=$('svg',diagram);
   drawing.setAttribute('aria-hidden','true');
   const box=drawing.viewBox.baseVal;
   diagram.style.setProperty('--ar',box.width/box.height);
   $$('g[data-room]',drawing).sort((a,b)=>+a.dataset.room- +b.dataset.room).forEach(g=>{
     const {room:r,x,y}=g.dataset;
     const b=document.createElement('button');
     b.className='ap-pin';b.style.left=x+'%';b.style.top=y+'%';b.dataset.pin=r;
     b.innerHTML=icons[r];b.setAttribute('aria-label',f.project+' · '+name(+r));b.title=name(+r);
     g.onclick=b.onclick=()=>selectRoom(+r,true);
     diagram.append(b);
   });
   selectRoom(room,false,update);
 }
 function render(){
   buttons('.ap-devs',builders.map(d=>d==='NRG-BI'?'NRG-BI · BI Group':d),'data-builder',i=>changeFlat(flats.find(p=>p.developer===builders[i])));
   buttons('.ap-tabs',roomNames.map((r,i)=>icons[i]+'<span>'+local(r)+'</span>'),'data-zone',i=>selectRoom(i));
   home.replaceChildren(...homes.map(f=>new Option(f.developer+' · '+title(f),f.id)));
   zoneOptions(flat);
   changeFlat(flat,false);
 }
 function ask(f=flat, zone='all'){
   home.value=f.id; zoneOptions(f); what.value=zone;
   form.elements.tel.setCustomValidity('');
   showDialog(quote);
 }
 $('[data-general]').onclick=()=>ask();
 $('[data-package]').onclick=()=>ask(flat);
 $('[data-by-zone]').onclick=()=>ask(flat,room);
 $('.ap-image').onclick=()=>{
   const target=$('#ap-zoom img'),from=$('.ap-image img');
   target.src=from.src;target.alt=from.alt;showDialog(viewer)
 };
 $$('[data-ap-step]').forEach(b=>b.onclick=()=>selectRoom(room+Number(b.dataset.apStep)));
 viewer.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft')selectRoom(room+(e.key==='ArrowRight'?1:-1));
 });
 let reset;
 $('.ap-copy').onclick=async()=>{
   const url=address().href;
   try{
     await navigator.clipboard.writeText(url);
     setText('.ap-copy span',t('copied'));
     clearTimeout(reset);
     reset=setTimeout(()=>setText('.ap-copy span',t('apShare')),2200);
   }catch{window.prompt(t('apShare'),url)}
 };
 signal.addEventListener('abort',()=>clearTimeout(reset),{once:true});
 form.elements.tel.oninput=()=>form.elements.tel.setCustomValidity('');
 form.onsubmit=e=>{
   e.preventDefault();
   const byName=form.elements.namedItem('name').value.trim(), tel=form.elements.tel;
   const digits=tel.value.replace(/\D/g,'');
   if(tel.value.trim()&&(digits.length<7||digits.length>15)){
     tel.setCustomValidity(t('apPhoneErr'));tel.reportValidity();return;
   }
   const f=homes.find(p=>p.id===home.value);
   const all=what.value==='all', zone=all?(flat===f?room:0):Number(what.value);
   if(!f)return;
   const allZones=f.id==='nigorxonim'?local(['Butun xonadon · oshxona, mehmonxona, dahliz, TV zona va shkaflar','Вся квартира · кухня, гостиная, прихожая, ТВ-зона и шкафы']):t('apFull');
   const lines=[t('hello'),t('apAsk'),f.developer+' · '+title(f),all?allZones:name(zone,f)];
   const decor=selectedDecor();
   if(decor)lines.push(decor);
   if(byName)lines.push(byName);
   if(tel.value.trim())lines.push(tel.value.trim());
   if(form.elements.note.value.trim())lines.push(form.elements.note.value.trim());
   if(f){
     const ref=address(f,zone);
     ref.search='?flat='+f.id+'&zone='+zone+'&lang='+local(['uz','ru']);
     lines.push(ref.href);
   }
   window.open('https://t.me/giometrieuz?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener,noreferrer');
 };
 function showCover(){
   const f=flat.extra?flats[0]:flat, zone=f.hero??heroRooms[f.id], current=galleries.indexOf(f);
   const cover=$('.hero-scene img');
   const src=f.id==='zamon'?'/giometrie-zamon.webp':photos[f.photos[zone]];
   if(cover.getAttribute('src')!==src)cover.src=src;
   cover.classList.toggle('ap-detail-cover',f.id!=='zamon');
   setText('#now',String(current+1).padStart(2,'0'));
   setText('.position>span:last-child',String(galleries.length).padStart(2,'0'));
   $('.position i').style.width=(100/galleries.length)+'%';
   $('.position i').style.transform='translateX('+current*100+'%)';
   setText('#ap-current',f.developer+' · '+f.project);
   setText('#announce',name(zone,f)+' · '+f.area+' '+unit());
   $('.ap-scene').onclick=()=>{
     if(flat.extra)changeFlat(f,false);
     selectRoom(zone,false,false);
     history.pushState(history.state,'',address());
     goToSection(f.developer==='NRG-BI'?'#nrg-plan':'#apartments',true);
   };
 }
 function advance(delta){
   const next=galleries[(Math.max(0,galleries.indexOf(flat))+delta+galleries.length)%galleries.length];
   room=next.hero??heroRooms[next.id];
   changeFlat(next);
 }
 window.addEventListener('popstate',()=>{
   const query=new URLSearchParams(location.search);
   if(location.hash==='#nrg-projects')query.delete('flat');
   room=/^[0-4]$/.test(query.get('zone'))?Number(query.get('zone')):0;
   changeFlat(homes.find(f=>f.id===query.get('flat'))||flats[0],false)
 },{signal});
 return {render,advance,request:()=>ask(flat)};
}
