// NRG-BI: the full interiors keep their original gallery. New concepts have
// their own view so they never inherit photos or room sizes from another home.
const styles = `
#nrg-select{display:flex;gap:.45rem;flex-direction:column;min-width:0;color:var(--muted);font-size:.88rem}
#nrg-select>div{position:relative}
#nrg-select>div:after{content:"";position:absolute;right:1rem;top:43%;width:7px;height:7px;border-right:2px solid;border-bottom:2px solid;transform:rotate(45deg);pointer-events:none}
#nrg-select select{display:block;appearance:none;font:inherit;font-size:1rem;font-weight:700;background:#fffefc;color:var(--ink);width:100%;border:1px solid #a49a8f;border-radius:4px;min-height:50px;padding:.7rem 2.5rem .7rem 1rem;text-overflow:ellipsis;cursor:pointer}
.ap-line:has(#nrg-select:not([hidden])){display:grid;grid-template-columns:minmax(17rem,1fr) auto auto;align-items:end;gap:1rem}
.ap-line:has(#nrg-select:not([hidden])) .ap-copy{min-height:49px}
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
@media(max-width:1440px){
 .ap-line:has(#nrg-select:not([hidden])){grid-template-columns:minmax(0,1fr) auto;gap:1rem}
 .ap-line:has(#nrg-select:not([hidden])) .ap-options{grid-row:2;grid-column:1/-1}
}
@media(max-width:800px){
 #nrg-detail{grid-template-columns:1fr}
 .ap-line:has(#nrg-select:not([hidden])){display:flex;align-items:stretch;gap:.75rem}
 .ap-line:has(#nrg-select:not([hidden])) .ap-copy{min-height:32px;align-self:flex-end}
 .nrg-legend{gap:.15rem .5rem}
 .nrg-legend button{font-size:.9rem;gap:.4rem}
 .nrg-copy .btn{width:100%}
}
`;
export function bindNrg({$,local,choose,ask,homes,label,total}){
 const selector=document.createElement('label');
 selector.id='nrg-select';
 selector.innerHTML='<span></span><div><select></select></div>';
 $('.ap-line').prepend(selector);
 const dropdown=selector.querySelector('select');
 const detail=document.createElement('div');
 detail.id='nrg-detail';
 detail.setAttribute('aria-live','polite');
 $('.ap-below').after(detail);
 const style=document.createElement('style');
 style.textContent=styles;
 detail.before(style);
 const projects=homes.filter(f=>f.developer==='NRG-BI');
 const count=new Set(projects.map(f=>f.project)).size;
 dropdown.onchange=()=>choose(projects.find(p=>p.id===dropdown.value));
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
 function refresh(f){
   $('.ap-count').textContent=local(['5 ta quruvchi · '+total+' ta chizma','5 застройщиков · '+total+' '+(total%10===1 && total!==11?'планировка':total%10>=2 && total%10<=4 && (total<12||total>14)?'планировки':'планировок')]);
   selector.hidden=f.developer!=='NRG-BI';
   selector.querySelector('span').textContent=local(['NRG-BI · '+count+' ta majmuadan tanlang','NRG-BI · выберите ЖК из '+count]);
   dropdown.replaceChildren(...projects.map(p=>new Option(p.project+(p.part?'  ·  '+local(p.id==='qorasuv'?['Oshxona','Кухня']:['Mebel g‘oyalari','Идеи мебели']):p.area?'  ·  '+label(p):'  ·  '+local(['O‘z chizmam','Свой план'])),p.id)));
   dropdown.value=f.id;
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
   element(copy,'h3','',f.project);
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
   if(f.page)link(copy,local(['NRG-BI sayti','Сайт NRG-BI']),f.page);
   const btn=action(copy,local(['Mebel narxini so‘rash','Рассчитать мебель']),()=>ask(f,f.id==='qorasuv'?0:'all'));
   btn.className='btn dark';
 }
 return refresh;
}
