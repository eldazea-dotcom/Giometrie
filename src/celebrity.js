import {layouts} from './celebrity-layouts.js';

export const crLogo='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 236 90">
 <path fill="none" stroke="#a07b49" stroke-width="3" d="M93 38V19l16-9v28m8 0V4l12 7v27m7 0V17l9 6v15"/>
 <g text-anchor="middle" fill="#2f3936"><text x="119" y="65" font-family="Georgia,serif" font-size="30" letter-spacing="3">CELEBRITY</text><text x="120" y="85" font-family="Arial,sans-serif" font-size="14" letter-spacing="6">RESIDENCE</text></g></svg>`);

const tip=['Bu dastlabki loyiha 2023 yilgi çizma asosida tayyorlangan. Buyurtmadan oldin kadastr rejasini soliştiramiz va xonalarni joyida ölçaymiz.',
 'Эскиз по планировке 2023 года. Перед заказом сверим план с кадастром и замерим комнаты на месте.'];
const format=n=>String(n).replace('.',',');
const units=Object.entries(layouts).map(([id,{area,rooms,page,dims,levels}])=>{
 const duplex=levels.length>1;
 return {id,area,rooms,dims,duplex,studio:rooms===1,catalog:true,celebrity:true,
   planTip:tip,credit:duplex?'double':undefined,source:'https://celebrity.uz/catalog.pdf#page='+page,
   ...drawing(levels)};
});
// Start on the two-room plan. The selector remains sorted by floor area.
units.unshift(...units.splice(units.findIndex(f=>f.id==='celebrity-66-4'),1));
export const celebrity={
 developer:'Interra Group',name:'Celebrity Residence',code:'celebrity-residence',region:'city',
 district:['Yakkasaroy tumani','Яккасарайский район'],phase:['1-bosqiç','1-я очередь'],
 aliases:'Селебрити Резиденс Селебрити Резиденц Интерра Яккасарой Абдулла Қаҳҳор Abdulla Qahhor 1-bosqich',
 url:'https://celebrity.uz/',delivery:'https://t.me/celebrityresidence/624',units
};

// Sizes here are proposed module widths, rounded down within their footprints.
const width=([,x,y,r,b,p])=>p%2?b-y:r-x;
const span=q=>Math.floor(width(q)/50)*50;
const sum=a=>a.reduce((n,x)=>n+x,0);
function modules(length,count){
 const unit=Math.floor(length/count/50)*50;
 return Array.from({length:count},(_,i)=>unit+(i<(length-count*unit)/50?50:0));
}
export function configurePlan(f,plan=layouts[f.id]){
 const {levels,beds,closet}=plan,items=levels[0].items;
 const first=a=>items.find(q=>q[0]===a);
 const k=first('K'),side=first('k'),run=span(k),back=k[5];
 const corner=!!side&&side[5]%2!==back%2;
 f.kitchenShape=corner?'corner':'line';
 f.kitchenRight=back===1;
 f.upperCorner=corner&&side[5]===0;
 f.horizontal=back===0?'top':back===2?'bottom':'';
 const count=corner?4:Math.max(4,Math.round(run/600));
 const kitchen=[600,...modules(run-600,count-1)];
 if(corner){
  f.sharedRun=true;
  kitchen.push(...modules(span(side),Math.round(span(side)/550)));
 }
 const hall=span(first('H'));
 const tv=span(first('T'));
 const wardrobe=span(first('W')),doors=Math.max(2,Math.round(wardrobe/560));
 const panel=Math.floor(wardrobe/doors/10)*10;
 const master=first('B'),widthBed=master?span(master):0;
 const mattress=widthBed>=2650?1800:1600;
 const night=Math.min(450,Math.floor((widthBed-mattress)/100)*50);
 const bed=f.sofa?[1400]:[night,mattress,night];
 const [,x,y,r,b]=first('D'),long=Math.max(r-x,b-y),cross=Math.min(r-x,b-y);
 const seats=long>=2250?6:4;
 f.roundTable=long<1630&&cross>long*.88;
 const table=f.roundTable?Math.floor(Math.min(1176,cross)*.68/50)*50:seats===6?1750:1150;
 f.span=[kitchen,bed,hall<1000?[hall]:[hall-600,600],modules(tv,3),Array(doors).fill(panel)];
 f.overhead=[sum(kitchen),bed[1]||bed[0],bed[1]?bed[0]:0,hall,tv,doors,panel,table,seats];
 f.ideas=[
  ['Asosiy oşxona qatori '+run+' mm.'+(side?' Qöşimça iş yuzasi '+span(side)+' mm.':'')+' Stol '+seats+' kişilik.',
   'Основной ряд кухни '+run+' мм.'+(side?' Дополнительная рабочая поверхность '+span(side)+' мм.':'')+' Стол на '+seats+(seats===6?' мест.':' места.')],
  f.sofa?['Kunduzi dam oliş uçun burçakli divan. Keçasi 1400 × 2000 mm yotoqqa aylanadi.','Угловой диван со спальным местом 1400 × 2000 мм.']:
    [mattress+' × 2000 mm karavot va ikki yonda '+night+' mm dan tumba.','Кровать '+mattress+' × 2000 мм и две тумбы по '+night+' мм.'],
  [hall+' mm dahliz mebeli. Oyoq kiyimlar uçun joy va közgu.','Прихожая шириной '+hall+' мм с зеркалом и местом для обуви.'],
  ['TV ostiga '+tv+' mm osma tumba. Simlar orqa panel ortidan ötadi.','Подвесная тумба под ТВ шириной '+tv+' мм. Провода пройдут за задней панелью.'],
  [doors*panel+' mm şkaf. '+doors+' ta bölmaning har biri '+panel+' mm.','Шкаф шириной '+doors*panel+' мм. Ширина каждой секции '+panel+' мм.']
 ];
 if(closet)f.sizes[4]=format(closet);
 f.moreSizes=beds.slice(1).map(format);
 f.extraPieces=beds.slice(1).map((v,i)=>{
  const child=first('C')&&i===0;
  const pieces=[['Karavot','Кровать'],[child?850:v>=16?1800:v>=12?1600:1400,2000],
    ['Şkaf','Шкаф'],[child?1200:1300,550]];
  if(child&&first('P'))pieces.push(['Yozuv stoli','Письменный стол'],[span(first('P')),550]);
  return [child?['Bolalar xonasi','Детская']:i===0?['Ikkinçi yotoqxona','Вторая спальня']:['Uçinçi yotoqxona','Третья спальня'],pieces];
 });
 if(f.duplex){
  const upper=levels[1].items;
  const sofa=upper.find(q=>q[0]==='S'),media=upper.find(q=>q[0]==='T');
  f.extraPieces.push([['2-qavat · dam oliş','2-й этаж · гостиная'],[
   ['Divan','Диван'],[span(sofa),900],['Stolça','Столик'],[850,470],['TV tumbasi','ТВ-тумба'],[span(media),350]]]);
 }
 if(!f.extraPieces.length)delete f.extraPieces;
}
export function drawing(levels) {
  const {min,max,round}=Math, dual=levels.length>1, gap=1150, margin=340;
  const depth=max(...levels.map(l=>l.d)), title=dual?1090:0;
  const width=levels.reduce((v,l)=>v+l.w,margin*2)+(levels.length-1)*gap;
  const height=depth+margin*2+title;
  const ink='#344b4d', edge='#827567', pale='#faf8f2', linen='#e4dbce', oak='#d7b998', wood='#a78060', teal='#63918d';
  const centers={}, pins=[], extraAnchors={};
  let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${round(width*1800/height)}" height="1800" stroke-linecap="round" stroke-linejoin="round"><defs>
    <pattern id="planks" patternUnits="userSpaceOnUse" width="560" height="1700"><rect width="560" height="1700" fill="#f6f2ea"/><path fill="none" d="M0 0V1700M280 0V1700M0 300H280M280 1240H560" stroke="#e7dfd1" stroke-width="12"/></pattern>
    <pattern id="tile" patternUnits="userSpaceOnUse" width="270" height="270"><rect width="270" height="270" fill="#a2d0cd"/><path fill="none" d="M0 270V0H270" stroke="#daefed" stroke-width="12"/></pattern>
    <pattern id="herbs" patternUnits="userSpaceOnUse" width="360" height="330"><rect width="360" height="330" fill="#c0cdb6"/><circle cx="120" cy="140" r="100" fill="#98ae93"/><circle cx="255" cy="235" r="76" fill="#a5b799"/></pattern>
  </defs>`;
  function box(x,y,w,h,color,r=0,line=edge,stroke=24){
    s+=`<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${round(r)}" fill="${color}"${line?` stroke="${line}" stroke-width="${stroke}"`:''}/>`;
  }
  function path(d,color=edge,size=24){s+=`<path d="${d}" fill="none" stroke="${color}" stroke-width="${size}"/>`;}
  function dot(x,y,r,c,line=edge,stroke=20){s+=`<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${c}"${line?` stroke="${line}" stroke-width="${stroke}"`:''}/>`;}
  function group(x,y,angle=0){s+=`<g transform="translate(${x} ${y}) rotate(${angle})">`;}
  function end(){s+='</g>';}
  function leaf(x,y,r){
    dot(x,y,r*.62,'#a18064',null);
    for(let n=0;n<7;n++){
      group(x,y,51*n);
      s+=`<ellipse cx="0" cy="-${round(.48*r)}" rx="${round(.29*r)}" ry="${round(.51*r)}" fill="${['#638271','#97a582','#769480'][n%3]}"/>`;
      end();
    }
    dot(x,y,r*.26,'#b9c497',null);
  }
  function furniture(kind,w,d){
    const x=w/2,y=d/2,small=min(w,d);
    if(kind==='V'){leaf(x,y,small*.49);return;}
    if(kind==='D'){
      const n=w>=2250?3:2, pitch=min(614,w/n), a=pitch*n-52, b=min(945,d*.586);
      const roundTop=w<1630&&d>w*.88, size=min(451,pitch*.79), depth=min(486,d*.32);
      function seat(cx,cy,angle){
        group(cx,cy,angle);
        box(-size/2,0,size,depth,linen,95);
        box(-size/2,0,size,depth*.22,wood,45);
        end();
      }
      if(roundTop){
        for(let i=0;i<4;i++){group(x,y,90*i);seat(0,-y,0);end();}
        dot(x,y,min(a,d)*.34,oak);
      }else{
        for(let i=0;i<n;i++)for(let j=0;j<2;j++)seat(x+(i-(n-1)/2)*pitch,d*j,180*j);
        box(x-a/2,y-b/2,a,b,oak,95);
      }
      dot(x,y,146,pale);leaf(x,y,101);return;
    }
    if(kind==='K'||kind==='k'){
      const full=kind==='K', high=full?min(w*.27,600):0, run=w-high;
      const n=max(full?2:1,round(run/(full?570:520))), step=run/n;
      box(0,0,w,d,'#dfd5c6',24);
      for(let i=1;i<n;i++)path(`M${round(high+i*step)} 0v${d}`,'#b8aa99',15);
      if(full){
        box(0,0,high,d,oak,16);
        path(`M75 ${d-60}H${high-75}`,ink,32);
        const sink=high+step/2;
        box(sink-step*.38,d*.23,step*.76,d*.63,pale,65);
        dot(sink,d*.56,38,teal,null);
        path(`M${sink} ${d*.13}v${round(d*.24)}`,ink,31);
        box(w-step*.9,d*.14,step*.8,d*.72,ink,32,null);
        for(const i of [.3,.7])for(const j of [.34,.66])dot(w-step*i,d*j,min(step,d)*.115,'none','#b5cbc5',16);
      }
      return;
    }
    if(kind==='B'||kind==='C'||kind==='b'||kind==='sun'){
      const double=kind==='B', a=double?min(480,w*.154):0, width=w-2*a;
      if(double)for(const j of [0,w-a]){
        box(j,0,a*.98,a*.98,oak,45);
        dot(j+a*.49,a*.49,a*.265,pale);
      }
      box(a,0,width,d,kind==='sun'?oak:linen,70);
      box(a,0,width,d*.065,wood,33);
      const n=double?2:1;
      for(let j=0;j<n;j++)box(a+width*(j+.09)/n,d*.10,width*.82/n,d*.19,pale,85);
      box(a,d*.33,width,d*.67,kind==='C'?'#cb9478':kind==='sun'?pale:'#87aaa6',70);
      box(a,d*.32,width,d*.105,kind==='sun'?linen:'#c5d7d0',40);
      if(double)path(`M${a+38} ${round(d*.82)}h${width-76}`,'#66928c',25);
      return;
    }
    if(kind==='S'||kind==='A'){
      const n=kind==='A'?1:max(2,round(w/790)),arm=min(145,w*.14),seat=(w-2*arm)/n;
      box(0,0,w,d,kind==='S'?'#d3c2ae':'#7c9f99',115);
      for(let i=0;i<n;i++){
        const start=arm+i*seat;
        box(start,d*.19,seat,d*.79,kind==='S'?linen:'#9bb5ae',75);
        box(start,d*.035,seat,d*.23,kind==='S'?'#eae2d8':'#b7cdc4',64);
      }
      if(kind==='S'&&w>1350){
        const p=min(315,d*.35);
        group(arm+p*.63,d*.38,14);box(-p/2,-p/2,p,p,teal,56);end();
      }
      return;
    }
    if(kind==='W'||kind==='H'){
      const n=max(1,round(w/580)),step=w/n;
      box(0,0,w,d,kind==='H'?'#d1ae88':'#e2ccb2',22);
      for(let j=0;j<n;j++){
        if(j)path(`M${round(j*step)} 0v${d}`);
        path(`M${round((j+.12)*step)} 65L${round((j+.88)*step)} ${d-65}`,'#ae9376',18);
        path(`M${round((j+.39)*step)} ${d-49}h${round(step*.22)}`,ink,24);
      }
      return;
    }
    if(kind==='T'){
      box(0,0,w,d,oak,30);
      box(w*.12,d*.19,w*.76,d*.26,ink,16,null);
      box(w*.39,d*.45,w*.22,d*.21,'#6c7774',12,null);return;
    }
    if(kind==='P'){
      const top=min(635,d*.56), a=min(467,w*.56), b=min(500,d*.44);
      box(0,0,w,top,oak,39);box(w*.18,top*.24,w*.46,top*.49,pale,28);
      box(w*.18,top*.2,w*.46,top*.11,ink,15,null);
      box(w*.43-a/2,d-b,a,b,'#92b2ad',85);box(w*.43-a/2,d-b*.22,a,b*.22,teal,38);return;
    }
    if(kind==='L'){
      box(0,0,w,d,'#c29f7d',small*.36);
      box(w*.18,d*.24,w*.33,d*.36,pale,17);dot(w*.67,d*.6,small*.12,ink,null);return;
    }
    if(kind==='X'||kind==='U'){
      const bath=kind==='X';
      box(0,0,w,d,bath?pale:oak,bath?76:32);
      box(w*.1,d*.125,w*.8,d*.75,bath?'#dce9e6':pale,small*.25);
      dot(bath?w*.22:x,y,small*.054,teal,null);
      path(`M${bath?w*.22:x} 33v${round(d*.21)}`,ink,30);return;
    }
    if(kind==='F'){
      box(w*.09,d*.1,w*.82,d*.89,pale,w*.42);
      box(0,0,w,d*.29,linen,55);
      box(w*.235,d*.39,w*.53,d*.46,'#deebe9',w*.3);return;
    }
    if(kind==='J'){
      const landing=min(w*.34,y),run=w-landing;
      box(0,0,w,d,'#e5d8c7');
      for(let j=0;j<=8;j++)path(`M${round(landing+j*run/8)} 0v${d}`,'#a38e75',22);
      path(`M${landing} ${y}H${w}`,ink,40);
      path(`M${w-130} ${y*1.5}H${round(landing*.5)}V${y*.5}H${w-130}m-175 -115l175 115 -175 115`,ink,30);return;
    }
    if(kind==='pool'){
      box(0,0,w,d,'#fbfaf5',72,teal,33);
      box(85,85,w-170,d-170,'url(#tile)',45,teal,30);
      for(const i of [0,1,2])path(`M92 ${255+i*158}h${w-184}`,'#618f90',22);
    }
  }
  let left=margin;
  for(const [idx,level] of levels.entries()){
    const top=margin+title+(depth-level.d)/2;
    group(left,top);
    if(dual){
      const x=level.w/2;
      path(`M${x-1000} -595h520M${x+480} -595h520`,'#ae9475',35);
      s+=`<text x="${x}" y="-405" font-size="550" font-family="Georgia,serif" font-weight="bold" text-anchor="middle" fill="${ink}">${idx?'II':'I'}</text>`;
    }
    const blocks=(list,fill,stroke,sw)=>{s+=`<path fill="${fill}" stroke="${stroke}" stroke-width="${sw}" d="${list.map(([l,t,r,b])=>`M${l} ${t}H${r}V${b}H${l}Z`).join('')}"/>`;};
    blocks(level.floor,'url(#planks)','#ded8cb',15);
    blocks(level.floor,'url(#planks)','none',0);
    if(level.green.length)blocks(level.green,'url(#herbs)','#98ac92',12);
    for(const [kind,l,t,r,b,back] of level.items){
      const x=(l+r)/2,y=(t+b)/2;
      (centers[kind]??=[]).push([+(100*(x+left)/width).toFixed(2),+(100*(y+top)/height).toFixed(2)]);
      const angle=(kind==='D'||kind==='J')?(b-t>r-l?1:0):back;
      const w=angle%2?b-t:r-l,d=angle%2?r-l:b-t;
      group(x,y,angle*90);group(-w/2,-d/2);
      furniture(kind,w,d);
      end();end();
    }
    blocks(level.walls,ink,ink,10);
    for(const [l,t,r,b] of level.windows){
      box(l,t,r-l,b-t,'#d6e9e6',0,ink,25);
      if(r-l>b-t)path(`M${l} ${(t+b)/2}H${r}`,teal,45);
      else path(`M${(l+r)/2} ${t}V${b}`,teal,45);
    }
    end();
    left+=level.w+gap;
  }
  const beds=[...(centers.B||[]),...(centers.b||[]),...(centers.C||[])];
  pins.push(centers.K?.[0]||centers.k?.[0],beds[0]||centers.S?.[0],centers.H?.[0],centers.T?.[0],centers.W?.[0]);
  beds.slice(1).forEach((pt,i)=>{extraAnchors[i+5]=pt;});
  if(dual)extraAnchors[4+beds.length]=centers.S[levels[0].items.filter(q=>q[0]==='S').length];
  const image='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s+'</svg>');
  return {image,pins,extraAnchors};
}
