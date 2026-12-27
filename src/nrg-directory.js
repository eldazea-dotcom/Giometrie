// NRG-BI: the full interiors keep their original gallery. New concepts have
// their own view so they never inherit photos or room sizes from another home.
const styles = `
.bi-link{display:inline-flex;gap:.6rem;min-height:44px;font-size:1rem;font-weight:700;color:#fff;margin-top:.8rem;text-shadow:0 1px 6px #241608}
.bi-link span{border-bottom:1px solid #ffffff98}
.bi-link:hover span{border-color:white}
.bi-link svg{width:1.05rem;height:1.05rem;stroke-width:1.8}
#nrg-projects{scroll-margin-top:1rem;margin:1.35rem 0 0}
.nrg-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:.52rem}
.nrg-grid button{display:flex;justify-content:center;align-items:center;flex-direction:column;gap:.15rem;background:#fffefa;color:#332e29;border:1px solid #d8d4cd;min-width:0;line-height:1.27;text-align:center;padding:.68rem .3rem;min-height:66px;border-radius:4px;overflow-wrap:anywhere}
.nrg-grid strong{font-weight:700;font-size:1rem}
.nrg-grid span{font-size:.875rem;color:#696157}
.nrg-grid button:hover{border-color:#86603b;background:#f3ece2}
.nrg-grid button[aria-pressed=true]{color:#fffdf9;background:#332d27;border-color:#332d27}
.nrg-grid button[aria-pressed=true] span{color:#f3dfc5}
.nrg-grid button:focus-visible,.nrg-back:focus-visible{outline:2px solid #a8723d;outline-offset:2px}
#nrg-plan{scroll-margin-top:1rem}
#nrg-plan.bi-mode{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin:1.05rem 0 1rem}
#nrg-plan .nrg-back,#nrg-plan.bi-mode .ap-copy{align-self:center;display:inline-flex;min-height:44px;font-size:.94rem;gap:.45rem;line-height:1.3}
#nrg-plan .nrg-back{color:#79512f;font-weight:700}
.nrg-back svg{width:1.05rem;height:1.05rem}
#nrg-plan .nrg-back:hover{text-decoration:underline}
#nrg-plan.bi-mode .ap-options{display:flex;flex-wrap:wrap}
#nrg-plan.bi-mode .ap-options button{align-items:center;flex-direction:row;min-height:44px}
#nrg-plan.bi-mode .ap-options strong{display:none}
#nrg-plan.bi-mode .ap-options button span{max-width:none;font-size:.95rem}
#nrg-plan.bi-mode .ap-options:empty{display:none}
@media(max-width:1279px){.nrg-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(max-width:980px){.nrg-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:800px){
 .nrg-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem}
 #nrg-projects{margin-top:.95rem;scroll-margin-top:.6rem}
 #nrg-plan.bi-mode{flex-direction:row;gap:.35rem .6rem;margin:.62rem 0 .82rem}
 #nrg-plan.bi-mode .ap-options{order:3;flex:0 0 100%;flex-wrap:nowrap}
 #nrg-plan.bi-mode .ap-options button{flex:1;min-width:0}
 #nrg-plan.bi-mode .ap-options button span{font-size:.88rem}
 .nrg-grid button{padding:.48rem .25rem;min-height:58px}
 .nrg-grid strong{font-size:.94rem}
 .nrg-grid span{font-size:.86rem}
 #nrg-plan .nrg-back,#nrg-plan.bi-mode .ap-copy{font-size:.875rem}
 .bi-link{margin-top:.6rem;font-size:.95rem}
 .hero-copy:has(.bi-link){padding-top:clamp(6.6rem,18svh,12rem);padding-bottom:1.25rem}
}
@media(max-width:540px){
 .nrg-grid strong{font-size:.88rem}
 .nrg-grid button{min-height:49px}
 .nrg-grid span{display:none}
 .nrg-grid{gap:.34rem}
 #nrg-plan .nrg-back,#nrg-plan.bi-mode .ap-copy{font-size:.85rem}
 #apartments .ap-devs{column-gap:.95rem}
}
@media(max-width:359px){
 .nrg-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 #nrg-plan.bi-mode .ap-copy svg{display:none}
 #nrg-plan.bi-mode .ap-copy,#nrg-plan.bi-mode .nrg-back{font-size:.82rem}
}
#nrg-detail{display:grid;grid-template-columns:minmax(0,1.14fr) minmax(0,1fr);align-items:center;gap:clamp(1.3rem,4.3vw,5.3rem);padding-top:.4rem}
#nrg-detail .nrg-map{padding:clamp(.7rem,2vw,2rem);background:#fff;border:1px solid #e8e3db;display:grid;align-items:center;gap:1.2rem}
#nrg-detail .nrg-map svg{width:100%;max-height:440px;height:auto;display:block;stroke:none;stroke-width:1}
.nrg-legend{display:grid;grid-template-columns:1fr 1fr;gap:.6rem 1rem;justify-items:start}
.nrg-legend button{gap:.6rem;font-size:1rem;text-align:left;min-height:40px}
.nrg-legend button:hover{color:var(--caramel)}
.nrg-hint{grid-column:1/-1;font-size:.88rem;color:var(--muted)}
.nrg-legend b{font-size:.87rem;display:inline-grid;place-items:center;background:#334d60;min-width:26px;height:26px;border-radius:99px;color:white}
.nrg-copy h3{font-size:clamp(2.3rem,3.3vw,4.1rem);margin:.55rem 0}
.nrg-copy p{max-width:50ch;margin:.9rem 0}
.nrg-copy .nrg-caution{font-size:.91rem;color:var(--muted);padding-top:.8rem;border-top:1px solid var(--line)}
.nrg-copy a{margin:0 1.25rem .8rem 0;font-weight:400}
.nrg-copy .btn{margin-top:.65rem;display:flex;width:fit-content}
#nrg-detail.no-plan{display:block;padding:clamp(1.3rem,4vw,3rem);background:#efece5}
#nrg-detail.no-plan p{max-width:64ch}
@media(max-width:800px){
 #nrg-detail{grid-template-columns:1fr}
 .nrg-legend{gap:.15rem .5rem}
 .nrg-legend button{font-size:.9rem;gap:.4rem}
 .nrg-copy .btn{width:100%}
}
`;
export function bindNrg({$,local,choose,ask,homes,label,total,goToSection}){
 const selector=document.createElement('div');
 selector.id='nrg-projects';
 selector.className='nrg-grid';
 selector.setAttribute('role','group');
 const line=$('.ap-line');
 line.id='nrg-plan';
 line.before(selector);
 const gridIcon='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg>';
 const back=document.createElement('button');back.type='button';back.onclick=()=>goToSection('#nrg-projects',true);
 back.className='nrg-back';
 back.innerHTML=gridIcon+'<span></span>';
 line.prepend(back);
 const shortcut=document.createElement('button');
 shortcut.type='button';
 $('.hero-copy').append(shortcut);
 shortcut.onclick=()=>{
   if(selector.hidden)choose(projects[0],false);
   const url=new URL(location.href);
   url.searchParams.delete('flat');url.searchParams.delete('zone');
   url.hash='nrg-projects';
   if(url.href!==location.href)history.pushState(history.state,'',url);
   goToSection('#nrg-projects',true);
 };
 shortcut.className='bi-link';
 shortcut.innerHTML=gridIcon+'<span></span>';
 const detail=document.createElement('div');
 detail.id='nrg-detail';
 detail.setAttribute('aria-live','polite');
 $('.ap-below').after(detail);
 const style=document.createElement('style');
 style.textContent=styles;
 detail.before(style);
 const projects=homes.filter(f=>f.developer==='NRG-BI');
 const count=new Set(projects.map(f=>f.project)).size;
 const element=(parent,tag,cls,text)=>{
   const node=document.createElement(tag);
   if(cls)node.className=cls;
   if(text)node.textContent=text;
   parent.append(node);
   return node;
 };
 function action(parent,text,fn){
   const b=element(parent,'button','',text);
   b.type='button';b.onclick=fn;
   return b;
 }
 function link(parent,text,url){
   const a=element(parent,'a','text-link',text);
   a.href=url;a.target='_blank';a.rel='noopener noreferrer';
 }
 const groups=new Map();
 for(const p of projects){
   if(!groups.has(p.project))groups.set(p.project,[]);
   groups.get(p.project).push(p);
 }
 const projectButtons=new Map();
 for(const [name,variants] of groups){
   const btn=action(selector,'',()=>{
     const chosen=variants.find(p=>p.id===btn.dataset.activePlan)||variants[0];
     choose(chosen);
     goToSection('#nrg-plan',true);
   });
   element(btn,'strong','',name);
   element(btn,'span','');
   btn.setAttribute('aria-controls','nrg-plan');
   projectButtons.set(name,btn);
 }
 function refresh(f){
   const isBi=f.developer==='NRG-BI';
   const heading=local(['BI Group · '+count+' ta majmua','BI Group · '+count+' ЖК']);
   shortcut.querySelector('span').textContent=heading;
   selector.setAttribute('aria-label',heading);
   back.querySelector('span').textContent=local(['Majmualar','Все ЖК']);
   line.classList.toggle('bi-mode',isBi);
   selector.hidden=back.hidden=!isBi;
   if(isBi){
     $('.ap-count').textContent=heading;
     for(const [name,variants] of groups){
       const p=variants[0];
       const btn=projectButtons.get(name);
       const checked=f.project===name;
       btn.setAttribute('aria-pressed',String(checked));
       if(checked)btn.dataset.activePlan=f.id;
       const hint=variants.length>1 ? local([variants.length+' ta chizma',variants.length+' планировки'])
         : p.part ? local(p.id==='qorasuv'?['Oshxona','Кухня']:['Mebel g‘oyalari','Идеи мебели'])
         : p.area ? p.area+local([' m²',' м²'])
         : p.city ? local(p.city)
         : local(['O‘z chizmangiz','Ваш план']);
       btn.querySelector('span').textContent=hint;
       btn.setAttribute('aria-label',name+' · '+hint);
       btn.title=name+' · '+hint;
     }
   }else{
     $('.ap-count').textContent=local(['5 ta quruvchi · '+total+' ta chizma','5 застройщиков · '+total+' планировок']);
   }
   detail.hidden=!f.extra;
   $('.ap-interior').hidden=!!f.extra;
   $('.ap-below').hidden=!!f.extra;
   detail.replaceChildren();
   if(!f.extra)return;
   detail.classList.toggle('no-plan',!f.svg);
   if(f.svg){
     const fig=element(detail,'figure','nrg-map');
     const canvas=element(fig,'div');
     canvas.setAttribute('role','img');
     canvas.setAttribute('aria-label',f.project+' · '+local(f.notes));
     // Reviewed local vector drawings only. No HTML from fields or URLs.
     canvas.innerHTML=f.svg;
     const legend=element(fig,'figcaption','nrg-legend');
     element(legend,'span','nrg-hint',local(['Narxini so‘rash uchun xonani tanlang','Выберите комнату для расчёта мебели']));
     const zones=local([['Oshxona','Mehmonxona','Yotoqxona','Dahliz'],['Кухня','Гостиная','Спальня','Прихожая']]);
     const room=[0,3,1,2];
     zones.forEach((name,i)=>{
       if(!Array.from(canvas.querySelectorAll('text')).some(n=>n.textContent.trim()===String(i+1)))return;
       const openZone=()=>ask(f,room[i]);
       canvas.querySelectorAll('text').forEach(mark=>{
         if(mark.textContent.trim()!==String(i+1))return;
         const dot=mark.previousElementSibling;
         const targets=dot?.localName==='circle'?[mark,dot]:[mark];
         targets.forEach(part=>{part.style.cursor='pointer';part.onclick=openZone});
       });
       const b=action(legend,'',openZone);
       element(b,'b','',String(i+1));element(b,'span','',name);
       b.setAttribute('aria-label',name+' · '+local(['Narxni so‘rash','Узнать стоимость']));
     });
   }
   const copy=element(detail,'div','nrg-copy');
   element(copy,'div','eyebrow',f.part?local(f.id==='qorasuv'?['Oshxona · 12,51 m²','Кухня · 12,51 м²']:['Mebel g‘oyalari','Идеи мебели']):f.area?label(f):local(['O‘z chizmangiz bo‘yicha','По вашему плану']));
   element(copy,'h3','',f.project+(f.city?' · '+local(f.city):''));
   if(f.svg){
     element(copy,'p','',local(f.notes));
     element(copy,'p','nrg-caution',local(['GIOMETRIE mebel joylashuvi namunasi. Devorlar va eshiklar shartli ko‘rsatilgan. Loyihani sizning chizmangiz va joyidagi o‘lchovlarga moslaymiz.','Эскиз расстановки мебели от GIOMETRIE. Стены и проёмы показаны условно. Адаптируем проект по вашему плану и замерам на месте.']));
     link(copy,f.part?local(['Manba','Источник']):local(['Chizma manbasi','Источник планировки']),f.url);
   }else{
     element(copy,'p','',local(['Xonadoningiz chizmasini yoki o‘lchovli suratini Telegram orqali yuboring. Oshxona, shkaflar va boshqa mebellar joylashuvini sizga moslab ishlab chiqamiz.','Пришлите в Telegram план квартиры или фото с размерами. Предложим расстановку кухни, шкафов и другой мебели под вашу планировку.']));
     if(f.book)link(copy,local(['Majmua bukleti','Буклет комплекса']),f.book);
   }
   if(f.unit)link(copy,local(['NRG-BI · 356,88 m² rejasi','NRG-BI · план 356,88 м²']),f.unit);
   if(f.book&&f.svg)link(copy,local(['Majmua bukleti','Буклет комплекса']),f.book);
   if(f.city)element(copy,'p','nrg-caution',local(['Andijonga yetkazib berish va o‘rnatish imkoniyatini buyurtmadan oldin aniqlaymiz.','Возможность доставки и сборки в Андижане уточним до заказа.']));
   if(f.page)link(copy,local(['NRG-BI sayti','Сайт NRG-BI']),f.page);
   const btn=action(copy,local(['Mebel narxini so‘rash','Рассчитать мебель']),()=>ask(f,f.id==='qorasuv'?0:'all'));
   btn.className='btn dark';
 }
 return refresh;
}
