import {logos} from './developer-logos.js';
import { bindNrg, catalogue, builders, builderKey } from './nrg-directory.js';
import { photos as existingPhotos } from './flat-images.js';
import { bindPlanInfo, examples } from './bi-gallery.js';
const photos={...existingPhotos,...examples};

export const apartmentCopy = {
  line1:['Yangi uyingiz','Мебель для'],
  line2:['uçun mebel','новой квартиры'],
  intro:['Xonadoningizni tanlang va mebelni 3D da köring. Biz uni tayyorlab, örnatamiz.','Посмотрите мебель в своей квартире в 3D. Мы изготовим и установим её.'],
  title:['GIOMETRIE — Toşkentda butun xonadon uçun mebel','GIOMETRIE — мебель под ключ в Ташкенте'],
  apNav:['Yangi uylar','Новостройки'],
  apChoose:['Xonadonni topiş','Найти планировку'],apHeroQuote:['Narxni söraş','Запросить расчёт'],
  apTitle:['Majmuangizni tanlang','Выберите свой ЖК'],
  apBuilder:['Quruvçi kompaniya','Застройщик'],
  apShare:['Havolani nusxalaş','Скопировать ссылку'],
  apHelp:['Çizmadagi xona belgisini bosing.','Нажмите на комнату на плане.'],
  apConcept:['GIOMETRIE dizayn namunasi. Ölçamlarni joyida tekşiramiz.','Пример дизайна от GIOMETRIE. Размеры уточним на замере.'],
  apChooseRoom:['Mebelni tanlang','Выберите зону'],
  apPrice:['Mebel narxini söraş','Расчёт на всю квартиру'],
  apRequest:['Mebel narxini söraş','Запрос расчёта мебели'],
  apFirst:['Ismingiz','Ваше имя'],apTel:['Telefon','Телефон'],
  apHome:['Turar joy majmuasi','Жилой комплекс'],
  apWant:['Qanday mebel kerak?','Какая мебель нужна?'],
  apNote:['Izoh','Комментарий'],
  apPlaceholder:['Ölçamlar yoki istaklaringiz','Размеры или пожелания'],
  apTelegram:['Ism va telefon ixtiyoriy. Xabarni Telegramda yuboring. Çizma qöşişingiz mumkin.','Имя и телефон необязательны. Отправьте запрос в Telegram. Можно приложить план.'],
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
const homes=catalogue();

const galleries=homes.filter(f=>f.group.list[0]===f);
const firstHome=new Map(builders.map(d=>[d,homes.find(f=>f.developer===d)]));
const heroRooms={zamon:3,boulevard:3};

export function createApartments({$, $$, local, t, showDialog, goToSection, signal, selectedDecor, catalogMode=false, updateLinks}) {
 // Never turn a retired apartment link into an offer for some other apartment.
 let retired=false,ownPlan=null;
 function readSelection(){
   const url=new URL(location.href), params=url.searchParams, id=params.get('flat');
   const builder=builders.find(d=>id?(!firstHome.get(d)&&id.replace(/^project-/,'').startsWith(builderKey(d)+'-')):builderKey(d)===params.get('builder'));
   const target=homes.find(h=>h.id===id)||homes.find(h=>'project-'+h.group.code===id)||firstHome.get(builder);
   ownPlan=!target&&builder||null;
   retired=!!id&&!target&&!ownPlan;
   if(retired||(id&&ownPlan)){
     params.delete('flat');params.delete('zone');
     if(ownPlan)params.set('builder',builderKey(ownPlan));
     else params.delete('builder');
     if(!catalogMode)url.hash='nrg-projects';
     history.replaceState(history.state,'',url);
   }
   return {target,zone:target?params.get('zone'):null};
 }
 const {target:knownHome,zone:requested}=readSelection();
 let flat=knownHome||homes[0];
 const countZones=f=>5+(f?.extraPieces?.length||0);
 const parseZone=(f,v)=>v==='all'||v===null?-1:/^([0-9]|10)$/.test(v)&&Number(v)<countZones(f)?Number(v):0;
 let room=parseZone(flat,requested);
 const unit=()=>local(['m²','м²']);
 const label=f=>(f.studio&&f.rooms===1?local(['Studiya · ','Студия · ']):f.rooms?f.rooms+local([' xonali','-комн.'])+' · ':'')+(f.unmeasured?local(['Maydon körsatilmagan','Площадь не указана']):f.area+' '+unit())+(f.variant||'');
 const project=f=>f.project+(f.group.phase?' · '+local(f.group.phase):'')+(f.city?' · '+local(f.city):'');
 const title=f=>project(f)+(f.area?' · '+label(f):'');
 const name=(i,f=flat)=>i===-1?t('apAll'):i>=5?local(f.extraPieces[i-5][0]):i===1&&f.catalog&&f.rooms===1?local(['Uyqu joyi','Зона сна']):i===1&&f.id==='nigorxonim'?local(['Divan','Диван']):local(roomNames[i]);
 const planInfo=!catalogMode&&bindPlanInfo({$,local,label,showDialog});
 const directory=!catalogMode&&bindNrg({$,local,choose:changeFlat,chooseBuilder,ask,label,goToSection,showDialog,icons,selectRoom,signal});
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
 const more=document.createElement('div');
 more.className='sk-extra';more.hidden=true;
 if(!catalogMode)$('.ap-tabs').after(more);
 function moreButtons(f){
   more.hidden=!f.extraPieces?.length;
   more.replaceChildren(...(f.extraPieces||[]).map(([title],i)=>{
     const b=document.createElement('button');b.type='button';b.dataset.zone=5+i;
     const office=['Кабинет','Библиотека'].includes(title[1]);
     b.innerHTML=office?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M4 12v9m16-9v9M7 3h10v6H7zM12 9v3M15 17h5"/></svg>':icons[1];
     b.append(document.createTextNode(local(title)));b.onclick=()=>selectRoom(i+5,room===-1);
     return b;
   }));
 }
 const extraSpecs=(f,i)=>{const row=f.extraPieces[i-5][1],pairs=[];
   for(let k=0;k<row.length;k+=2)pairs.push(local(row[k])+' — '+row[k+1].join(' × ')+' '+local(['mm','мм']));
   return pairs.join(', ');
 };
 const zoneOptions=f=>{
   const selected=what.value||'all';
   what.replaceChildren(new Option(t('apAll'),'all'),...Array.from({length:countZones(f)},(_,i)=>new Option(name(i,f),i)));
   what.value=selected==='all'||Number(selected)<countZones(f)?selected:'all';
 };
 home.onchange=()=>zoneOptions(homes.find(f=>f.id===home.value)||flat);
 const pressed=(selector,index)=> $$(selector).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 const address=(target=flat,zone=room)=>{
   const url=new URL(location.href);
   url.pathname='/';
   url.searchParams.delete('builder');
   url.searchParams.set('flat',target.id);
   url.searchParams.set('zone',zone===-1?'all':zone);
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
   if(ownPlan||flat.extra)return;
   room=n===-1?-1:viewer.open?(n+5)%5:(n>=0&&n<countZones(flat)?n:0);
   if(update)syncURL();
   updateLinks();
   pressed('[data-zone]',room);
   $$('.ap-pin').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.pin===room)));
   const all=room===-1;
   $('.ap-interior').classList.toggle('ap-whole',all);
   $('[data-by-zone]').hidden=all;
   $('.ap-details h3').hidden=$('.ap-details p').hidden=all;
   if(all){
     directory.updateKit(flat,room,name);
     if(scroll)revealRoom();
     return;
   }
   const size=room>=5?flat.moreSizes?.[room-5]:flat.sizes[room];
   const shared=!!(flat.dims?.open&&size&&(room===3||room===0));
   const text=name(room)+(shared?local([' · Oşxona-mehmonxona',' · Кухня-гостиная']):'')+(size?' · '+size+' '+unit():'');
   setText('.ap-details h3',text);
   if(room>=5){
     setText('.ap-details p',extraSpecs(flat,room)+'.');
     directory.updateKit(flat,room,name);
     if(scroll)revealRoom();
     return;
   }
   const caption=flat.project+' · '+text;
   const photo=photos[flat.photos[room]];
   const image=$('.ap-image img');
   image.src=photo;image.alt=caption;
   $('.ap-image').setAttribute('aria-label',t('apShow')+' · '+caption);
   setText('.ap-details p',local(flat.ideas[room]));
   directory.updateKit(flat,room,name);
   setText('#az-caption',caption);
   if(viewer.open){$('#ap-zoom img').src=photo;$('#ap-zoom img').alt=caption}
   if(scroll) revealRoom();
 }
 function showOwnPlan(d,update){
   retired=false;ownPlan=d;room=-1;
   $('#ap-unavailable').hidden=true;
   if(update){
     const url=new URL(location.href);
     url.searchParams.delete('flat');url.searchParams.delete('zone');
     url.searchParams.set('builder',builderKey(d));
     url.hash='nrg-projects';
     history.replaceState(history.state,'',url);
   }
   pressed('[data-builder]',builders.indexOf(d));
   directory.refresh(null,d);
   showCover();
   updateLinks();
 }
 function chooseBuilder(d){
   const first=firstHome.get(d);
   if(first)changeFlat(first);
   else showOwnPlan(d,true);
   goToSection('#nrg-projects',false);
 }
 function changeFlat(f,update=true){
   if(!update&&ownPlan){showOwnPlan(ownPlan,false);return}
   if(update){retired=false;ownPlan=null}
   $('#ap-unavailable').hidden=!retired;
   $('#nrg-plan').hidden=retired;

   if(update&&flat!==f)room=-1;
   flat=f;
   moreButtons(f);
   directory.refresh(f);
   showCover();
   pressed('[data-builder]',builders.indexOf(f.developer));
   if(retired){
     $('.ap-interior').hidden=$('.ap-below').hidden=true;
     $$('.pr-grid button').forEach(b=>b.setAttribute('aria-pressed','false'));
     updateLinks();
     return;
   }
   $$('.ap-tabs button span').forEach((node,i)=>node.textContent=name(i));
   zoneOptions(f);
   const notice=local(['GIOMETRIE mebel joylaşuvi namunasi. Ölçamlarni joyida tekşiramiz.','Пример расстановки от GIOMETRIE. Размеры уточним на замере.']);
   const cityNote=f.city?local([' Andijonga yetkazish va o‘rnatish imkoniyatini oldindan kelishamiz.',' Доставку и сборку в Андижане согласуем отдельно.']):'';
   setText('.ap-below p',f.suite?local(['Rasmlar uslubni körsatadi. Buyurtmadan oldin modullar enini joyida aniqlaymiz.','Пример оформления. Размеры модулей проверим на месте до заказа.']):f.catalog||f.sketch?local(['Xonadon maydoniga mos namuna. Ölçamlarni joyida tekşiramiz.','Пример по площади квартиры. Размеры уточним на замере.']):f.details?notice+cityNote:t('apConcept'));
   setText('.ap-name strong',project(f)+' · '+(f.catalog?label(f):f.area+' '+unit()));
   planInfo(f);
   if(f.catalog||f.sketch){directory.draw(f);selectRoom(room,false,update);return}
   setText('.ap-help',t('apHelp'));
   diagram.innerHTML=f.svg;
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
   buttons('.ap-devs',builders.map(d=>d==='NRG-BI'?'NRG-BI · BI Group':d),'data-builder',i=>chooseBuilder(builders[i]));
   $$('.ap-devs button').forEach((b,i)=>{
     const src=logos[builders[i]];
     if(!src)return;
     const mark=document.createElement('img'),label=document.createElement('span');
     mark.src=src;mark.alt='';mark.decoding='async';mark.draggable=false;
     label.textContent=b.textContent;
     b.replaceChildren(mark,label);
   });
   buttons('.ap-tabs',roomNames.map((r,i)=>icons[i]+'<span>'+local(r)+'</span>'),'data-zone',i=>selectRoom(i,room===-1));

   zoneOptions(flat);
   changeFlat(flat,false);
 }
 function ask(f=flat, zone='all'){
   if(retired&&!catalogMode){goToSection('#nrg-projects',true);return}
   if(ownPlan)f=null;
   setText('#apq-label',ownPlan||t('apRequest'));
   form.elements.note.placeholder=ownPlan?local(['Majmua nomi, blok raqami va istaklaringiz','Название ЖК, номер блока и ваши пожелания']):t('apPlaceholder');
   home.closest('label').hidden=!f;
   home.replaceChildren(...(f?f.group.list:[]).map(p=>new Option(p.developer+' · '+title(p),p.id)));
   if(f)home.value=f.id;
   zoneOptions(f||{});what.value=zone===-1?'all':zone;
   form.elements.tel.setCustomValidity('');
   showDialog(quote);
 }
 form.elements.tel.oninput=()=>form.elements.tel.setCustomValidity('');
 form.onsubmit=e=>{
   e.preventDefault();
   const byName=form.elements.namedItem('name').value.trim(), tel=form.elements.tel;
   const digits=tel.value.replace(/\D/g,'');
   if(tel.value.trim()&&(digits.length<7||digits.length>15)){
     tel.setCustomValidity(t('apPhoneErr'));tel.reportValidity();return;
   }
   const f=ownPlan?null:homes.find(p=>p.id===home.value);
   const all=what.value==='all', zone=all?'all':Number(what.value);
   if(!f&&!catalogMode&&!ownPlan)return;
   const allZones=!f||f.catalog||f.empty||f.extraPieces?t('apAll'):f.id==='nigorxonim'?local(['Butun xonadon · oshxona, mehmonxona, dahliz, TV zona va shkaflar','Вся квартира · кухня, гостиная, прихожая, ТВ-зона и шкафы']):t('apFull');
   const lines=[t('hello'),t('apAsk')];
   if(ownPlan)lines.push(ownPlan+' · '+local(['Öz çizmam böyiça','По моему плану']));
   if(f)lines.push(f.developer+' · '+title(f)+(f.planCode?' · '+f.planCode:''));
   lines.push(all?allZones:name(zone,f||{}));
   if(f?.span&&!all&&zone>=5)lines.push(extraSpecs(f,zone));
   if(f?.span&&(all||zone<5)){
     const parts=all?f.span.map((v,i)=>name(i,f)+' '+v.join('+')):[f.span[zone].join('+')];
     lines.push(local(['Modullar (taxminiy, mm) ','Модули (ориентировочно, мм) '])+parts.join(', '));
   }
   if(f?.span&&(all||zone===0)){
     const plan=f.suite||f.overhead;
     const layout={line:['Bir qator','Прямая'],corner:['Burçakli','Угловая'],parallel:['Ikki qator','Двухрядная'],island:['Orol','Остров'],peninsula:['Yarim orol','Полуостров']};
     const table=plan[7];
     lines.push(local(layout[f.kitchenShape])+' · '+(f.roundTable?'Ø '+table:table+' × '+(table>=1600?900:800))+local([' mm · ',' мм · '])+plan[8]+local([' kişi',' чел.']));
   }
   if(all&&f?.extraPieces){
     for(const [title,parts] of f.extraPieces){
       const extra=[];
       for(let i=0;i<parts.length;i+=2)extra.push(local(parts[i])+' — '+parts[i+1].join('×'));
       lines.push(local(title)+' · '+extra.join(', ')+' '+local(['mm','мм']));
     }
   }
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
 if(catalogMode){
   const zone=knownHome&&requested!==null&&String(room)===requested?room:'all';
   return {request:()=>ask(knownHome||null,zone)};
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
   const link=address();link.search='?flat='+flat.id+'&zone='+(room===-1?'all':room)+'&lang='+local(['uz','ru']);
   link.hash='furniture-sketches';const url=link.href;
   try{
     await navigator.clipboard.writeText(url);
     setText('.ap-copy span',t('copied'));
     clearTimeout(reset);
     reset=setTimeout(()=>setText('.ap-copy span',t('apShare')),2200);
   }catch{window.prompt(t('apShare'),url)}
 };
 signal.addEventListener('abort',()=>clearTimeout(reset),{once:true});
 function showCover(){
   const f=flat;
   const zone=f.hero??heroRooms[f.id]??0, current=galleries.findIndex(p=>p.group===f.group);
   const cover=$('.hero-scene img');
   const src=f.id==='zamon'?'/giometrie-zamon.webp':photos[f.photos[zone]];
   if(cover.getAttribute('src')!==src)cover.src=src;
   cover.classList.toggle('ap-detail-cover',f.id!=='zamon');
   setText('#now',String(current+1).padStart(2,'0'));
   setText('.position>span:last-child',String(galleries.length).padStart(2,'0'));
   $('.position i').style.width=(100/galleries.length)+'%';
   $('.position i').style.transform='translateX('+current*100+'%)';
   setText('#ap-current',f.developer+' · '+project(f));
   setText('#announce',name(zone,f)+' · '+f.area+' '+unit());
   $('.ap-scene').onclick=()=>{
     if(ownPlan||retired||f!==flat)changeFlat(f);
     selectRoom(zone,false,false);
     history.pushState(history.state,'',address());
     updateLinks();
     goToSection('#nrg-plan',true);
   };
 }
 function advance(delta){
   const next=galleries[(Math.max(0,galleries.findIndex(p=>p.group===flat.group))+delta+galleries.length)%galleries.length];
   room=-1;
   changeFlat(next);
 }
 window.addEventListener('popstate',()=>{
   const selection=readSelection();
   flat=selection.target||homes[0];room=parseZone(flat,selection.zone);
   changeFlat(flat,false)
 },{signal});
 return {render,advance,request:()=>ask(flat)};
}
