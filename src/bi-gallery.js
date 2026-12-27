// Information for the interactive BI layouts. The only SVGs used below are the
// site's own sprites. Text and links come from the reviewed local catalogue.
const labels={
 kitchen:['Oshxona','Кухня'], living:['Mehmonxona','Гостиная'], bed:['Yotoqxona','Спальня'],
 child:['Bolalar xonasi','Детская'], family:['Umumiy xona','Общая комната'],
 entry:['Dahliz','Прихожая'], hall:['Yo‘lak','Холл'], bath:['Vannaxona','Ванная'],
 wc:['Sanuzel','Санузел'], guest:['Mehmonlar sanuzeli','Гостевой санузел'],
 utility:['Omborxona','Кладовая'], closet:['Garderob','Гардеробная'],
 loggia:['Lodjiya','Лоджия'], loggiaReduced:['Lodjiya (hisobda)','Лоджия (в расчёте)'],
 balconyReduced:['Balkon (hisobda)','Балкон (в расчёте)']
};
const infoCss=`
 .ap-name .bi-more{min-height:34px;line-height:1.35;color:#674b30;font-size:.9rem;text-decoration:underline;text-decoration-color:#b39b82;text-underline-offset:.27em}
 .ap-name .bi-more:hover{color:#332e29}
 .ap-name .bi-more[hidden]{display:none}
 #bi-info{width:480px;padding:clamp(1.3rem,3vw,2.15rem)}
 #bi-info h3{font-size:clamp(1.6rem,4vw,2.2rem);padding-right:2.6rem;line-height:1.15;margin:.25rem 0 .45rem}
 #bi-info .bi-total{font-size:1.03rem;font-weight:600;color:#7e5633}
 #bi-info dl{margin:1.15rem 0 1rem}
 #bi-info dl div{display:flex;justify-content:space-between;border-bottom:1px solid #e3dfd8;padding:.52rem 0;gap:.7rem}
 #bi-info dt,#bi-info dd{margin:0;font-size:.96rem;line-height:1.35}
 #bi-info dd{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
 #bi-info p,#bi-info a{font-size:.92rem;line-height:1.5;overflow-wrap:anywhere;color:#635649}
 #bi-info .bi-src{margin:.8rem 0 0}
 #bi-info a{display:block;margin:.65rem 0 0;text-decoration:underline;text-underline-offset:.18em;color:#754b28}
 @media(max-width:540px){.ap-name .bi-more{font-size:.84rem;min-height:30px}.ap-name:has(.bi-more:not([hidden])){row-gap:.15rem}}
`;
export function bindPlanInfo({$,local,label,showDialog}){
 const make=(host,tag,cls,value)=>{
   const n=document.createElement(tag);
   if(cls)n.className=cls;
   if(value)n.textContent=value;
   host.append(n);
   return n;
 };
 const header=$('.ap-name'),source=$('a',header),below=$('.ap-below');
 const trigger=make(header,'button','bi-more');
 trigger.type='button';trigger.setAttribute('aria-haspopup','dialog');
 const dlg=document.createElement('dialog');
 dlg.id='bi-info';dlg.setAttribute('aria-labelledby','bi-plan-name');
 below.after(dlg);
 make(dlg,'style','',infoCss);
 const close=make(dlg,'button','circle dismiss');
 close.type='button';close.dataset.close='';close.dataset.aria='close';
 close.innerHTML='<svg aria-hidden="true"><use href="#close"/></svg>';
 const info=make(dlg,'div');
 const external=(url,title)=>{
   const anchor=make(info,'a','',title+' ↗');
   anchor.href=url;anchor.rel='noopener noreferrer';anchor.target='_blank';
 };
 return f=>{
   const hasInfo=!!f.details;
   trigger.hidden=!hasInfo;
   source.hidden=hasInfo;
   if(!hasInfo){
     source.href=f.source;
     return;
   }
   source.removeAttribute('href');
   trigger.textContent=local(['Maydonlar va manba','Площади и источник']);
   trigger.onclick=()=>{
     info.replaceChildren();
     make(info,'h3','',f.project+(f.city?' · '+local(f.city):'')).id='bi-plan-name';
     make(info,'div','bi-total',label(f));
     const dl=make(info,'dl');
     for(const [key,value] of Object.entries(f.details)){
        const row=make(dl,'div');
        make(row,'dt','',local(labels[key]));
        make(row,'dd','',value+local([' m²',' м²']));
     }
     if(f.note)make(info,'p','',local(f.note));
     make(info,'p','bi-src',local(['Manbada ko‘rsatilgan maydonlardan tanlab olindi.','Приведены отдельные площади из опубликованного плана.']));
     if(f.source)external(f.source,local(f.sourceLabel));
     if(f.archive){
       make(info,'p','bi-src',local(['NRG arxividagi manba','Источник в архиве NRG']));
       make(info,'p','',f.archive);
     }
     if(f.secondary)external(f.secondary,local(['NRG · xonalar maydoni','NRG · площади комнат']));
     showDialog(dlg);
   };
 };
}

export const examples={
  'hayot-b':new URL('./bi-hayot-b.webp',import.meta.url).href,
  'hayot-k':new URL('./bi-hayot-k.webp',import.meta.url).href,
  'highland-b':new URL('./bi-highland-b.webp',import.meta.url).href,
  'highland-k':new URL('./bi-highland-k.webp',import.meta.url).href,
  'mirzo-b':new URL('./bi-mirzo-b.webp',import.meta.url).href,
  'mirzo-k':new URL('./bi-mirzo-k.webp',import.meta.url).href,
  'nigor-k':new URL('./bi-nigor-k.webp',import.meta.url).href,
  'nigor-sofa':new URL('./bi-nigor-sofa.webp',import.meta.url).href,
  'nigor-tv':new URL('./bi-nigor-tv.webp',import.meta.url).href,
  'oybek-k':new URL('./bi-oybek-k.webp',import.meta.url).href,
  'oybek-tv':new URL('./bi-oybek-tv.webp',import.meta.url).href,
  'qorasuv-k':new URL('./bi-qorasuv-k.webp',import.meta.url).href,
  'qorasuv-w':new URL('./bi-qorasuv-w.webp',import.meta.url).href,
  'utower-b':new URL('./bi-utower-b.webp',import.meta.url).href,
  'utower-k':new URL('./bi-utower-k.webp',import.meta.url).href,
  'utower-tv':new URL('./bi-utower-tv.webp',import.meta.url).href,
};
