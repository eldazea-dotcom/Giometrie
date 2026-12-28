import {extraSketch} from './extra-sketch.js';
import {refine} from './fit-rooms.js';
import {kitchenTop} from './kitchen-top.js';
// Proposed furniture modules. Values here are not wall lengths or as-built measurements.
import {offer, furnitureView} from './furniture.js';

export function completeSet(f) {
  if (f.empty) return;
  const original=!f.span;
  const area=Number(String(f.area).replace(',','.'))||0;
  if (original) {
    const metres=i=>Number(String(f.sizes[i]).replace(/[^0-9.,]/g,'').replace(',','.'))||undefined;
    const dims={k:metres(0),b:metres(1),h:metres(2),l:metres(3)};
    const s=offer({...f,dims,fold:f.id==='nigorxonim'});
    f.span=s.span;
    f.sofa=s.sofa;
  }
  if (!f.suite) {
    const [k,b,h,t,w]=f.span;
    const sum=values=>values.reduce((a,b)=>a+b,0);
    const run=sum(k);
    const compact=run<2700||f.dims?.k<=8;
    const big=run>=3600&&area>=85;
    const round=compact||f.id==='hayot';
    const table=round?(compact?760:980):big?1600:run<3300?1100:1400;
    f.palette??=Math.max(0,Math.min(4,Math.floor(area/25)));
    f.overhead=[run,b[1]||b[0],b[1]?b[0]:0,sum(h),sum(t),w.length,w[0],table,compact?2:big?6:4];
    f.roundTable=round;
  }
  // Keep the original designer's notes. Include a separate proposal for extra rooms.
  if (f.rooms>=3) {
    const compact=!!area && area / f.rooms < 22;
    const wide=area>=100;
    f.extraPieces=[
      [['Bolalar xonasi','Детская'],[
        ['Karavot','Кровать'],[900,2000],['Yozuv stoli','Письменный стол'],[compact?1000:1200,550],
        ['Şkaf','Шкаф'],[compact?800:1000,550]]],
      [['Iş xonasi','Кабинет'],[
        ['Iş stoli','Рабочий стол'],[wide?1600:1200,600],['Kitob javoni','Стеллаж'],[wide?1200:800,300]]],
      [['Mehmonlar xonasi','Гостевая'],[
        ['Karavot','Кровать'],[wide?1600:1400,2000],['Şkaf','Шкаф'],[1200,600]]],
      [['Qöşimça yotoqxona','Дополнительная спальня'],[
        ['Karavot','Кровать'],[1400,2000],['Şkaf','Шкаф'],[1200,600]]],
      [['Dam oliş xonasi','Комната отдыха'],[
        ['Divan','Диван'],[2100,920],['Stolça','Столик'],[900,500],['Javon','Стеллаж'],[900,320]]],
      [['Kutubxona','Библиотека'],[
        ['Kitob javoni','Книжный шкаф'],[1800,320],['Yozuv stoli','Письменный стол'],[1200,600]]]
    ].slice(0,f.rooms-2);
  }
  refine(f);
}

export function viewOf(f,zone,units) {
  if(zone===0)return kitchenTop(f,units);
  return furnitureView(f.overhead?{...f,suite:f.overhead}:f,zone,units);
}

// A furniture study without assumed architecture. Separate drawings deliberately
// use individual scales. Only furniture widths, never wall sizes, are labelled.
export function proposalGrid(f,L,icons,names,selectRoom) {
  const root=document.createElement('div');
  root.className='pr-study';
  const header=document.createElement('header');
  const label=document.createElement('strong');
  label.textContent=L(['GIOMETRIE · Mebel rejasi','GIOMETRIE · План меблировки']);
  const note=document.createElement('p');
  note.textContent=L(f.external?
    ['Xonadonning asl çizmasi tasdiqlanmagan. Quyida har bir zona uçun taxminiy mebel joylaşuvi berilgan.','План квартиры не подтверждён. Ниже показана примерная расстановка мебели по зонам.']:
    ['Xonadon çizmasi yuklanmadi. Hozirça zonalar böyiça mebel rejasini körişingiz mumkin.','План квартиры не загрузился. Доступны эскизы расстановки мебели по зонам.']);
  header.append(label,note);
  const list=document.createElement('div');
  list.setAttribute('role','group');
  list.setAttribute('aria-label',L(['Zona mebelini tanlang','Выберите мебель для зоны']));
  list.className='pr-studies';
  for(const i of [0,1,3,2,4,...(f.extraPieces||[]).map((_,k)=>k+5)]){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.study=i;
    button.setAttribute('aria-label',L(['Eskiz · ','Эскиз · '])+names[i]);
    button.setAttribute('aria-pressed','false');
    const title=document.createElement('span');
    if(i>=5)button.className="pr-other";
    title.innerHTML=icons[i]||icons[1];
    title.append(document.createTextNode(names[i]));
    const figure=document.createElement('div');
    figure.innerHTML=i>=5?extraSketch(f,i-5,L(['mm','мм'])):viewOf(f,i,L(['mm','мм']));
    button.append(title,figure);
    button.onclick=()=>selectRoom(i,true);
    list.append(button);
  }
  root.append(header,list);
  return root;
}
