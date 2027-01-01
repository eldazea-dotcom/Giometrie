// Furnishing examples for residents of handed-over buildings. Evidence of
// occupancy applies to those buildings, not to every unit or subsequent phase.
import {goldenLayouts} from './golden-layouts.js';
import {drawing,configurePlan} from './celebrity.js';

const yashnobod=['Yaşnobod tumani','Яшнабадский район'];
const mirzo=['Mirzo Uluğbek tumani','Мирзо-Улугбекский район'];
const archive='https://gh.uz/wp-content/uploads/katalog-golden-house.pdf';
const homes=[
 ['assalom-jomiy','Assalom Jomiy',['Olmazor tumani','Алмазарский район'],'Ассалом Жомий Ассалом Джами Ассалом Джомий Jami Jomi','https://salomuy.uz/housing-estate/200035',56.14],
 ['assalom-boglar','Assalom Bog‘lar',mirzo,'Ассалом Боғлар Ассалом Боглар Ботаника Boğlar','https://www.olx.uz/d/obyavlenie/2-komn-zhk-assalom-boglar-53-m-9-16-white-box-botanika-ID4xln8.html',54.33],
 ['oz-zamin','O‘z Zamin',yashnobod,'Ўз Замин Уз Замин Оз Замин Öz Zamin UzZamin Узбум','https://www.olx.uz/d/obyavlenie/oz-zamin-uz-zamin-golden-house-2-6-16-37m2-uzbum-fargona-yuli-ID4sVH1.html',59.75],
 ['oz-mahal','O‘z Mahal',mirzo,'Ўз Маҳал Ўз Махал Уз Махал Оз Махал Узмахал Öz Mahal Uzmahal Дархон Дархан','https://gh.uz/oz-mahal/',63.17],
 ['assalom-sohil','Assalom Sohil',yashnobod,'Ассалом Соҳил Ассалом Сохил Узбум','https://gh.uz/sohil/',49.16],
 ['assalom-havo','Assalom Havo',yashnobod,'Ассалом Ҳаво Ассалом Хаво Олмос Алмаз',archive+'#page=31',49.12],
 ['infinity','Infinity Residence',yashnobod,'Инфинити Инфинити Резиденс Содиқ Азимов Садыка Азимова','https://cmwp.uz/images/2026_03_30_Retail_Clusters_Tashkent.pdf#page=8',87.87],
 ['dynasty','Dynasty',yashnobod,'Династия Паркент Паркентская Dinastiya Dinastya','https://salomuy.uz/ru/housing-estate/200015',74.9]
];
const names={
 'assalom-havo':'havo','assalom-sohil':'sohil'
};
const verify=[
 'Mebel joylaşuvi va ölçamlar taxminiy. Blokingiz va xonadon rejasini kadastr çizmasi bilan soliştiring. Buyurtmadan oldin joyida ölçaymiz.',
 'Расстановка и размеры мебели предварительные. Сверьте корпус и планировку с кадастровым планом квартиры. Перед заказом уточним размеры на месте.'
];
const notes={
 'oz-mahal':['C bloki topşirilgan. Çizmalarda blok raqami körsatilmagan.','Корпус C сдан. На планах корпус не указан.'],
 'assalom-havo':['1- va 2-bosqiçdagi uylar uçun.','Для жильцов домов первой и второй очереди.'],
 'infinity':['Köp qavatli uylardagi xonadonlar uçun.','Для квартир в высотных домах.'],
 'dynasty':['Xona maydonlari çizma böyiça taxminan hisoblangan.','Площади комнат рассчитаны по пропорциям плана.']
};
function unit(id,plan){
 const {area,rooms,dims,levels,code,source,beds,groups}=plan;
 const preview=drawing(levels);
 // The floor plan has one marker per bedroom, including rooms with twin beds.
 if(groups){
  const pts=preview.extraAnchors;
  preview.extraAnchors=Object.fromEntries(groups.map((group,i)=>[i+5,
    [0,1].map(axis=>group.reduce((n,j)=>n+pts[j+5][axis],0)/group.length)]));
 }
 const planTip=verify.map((line,i)=>[notes[code]?.[i],line].filter(Boolean).join(' '));
 return {id,area,rooms,dims,source,catalog:true,golden:true,studio:!beds.length,planTip,...preview};
}
export const goldenHomes=homes.map(([code,name,district,aliases,delivery,featured])=>{
 const units=Object.entries(goldenLayouts).filter(([,v])=>v.code===code)
  .map(([id,plan])=>unit(id,plan)).sort((a,b)=>Number(b.area===featured)-Number(a.area===featured)||a.area-b.area);
 return {developer:'Golden House',region:'city',name,district,code,delivery,units,
   aliases,url:'https://gh.uz/'+(names[code]||code)+'/'};
});

const span=([,x,y,r,b,p])=>Math.floor((p%2?b-y:r-x)/50)*50;
const distance=(a,b)=>Math.hypot(a[1]+a[3]-b[1]-b[3],a[2]+a[4]-b[2]-b[4]);
function bedrooms({levels,groups}){
 const items=levels[0].items;
 const places=['B','b','C'].flatMap(k=>items.filter(p=>p[0]===k)).slice(1);
 const sets=groups||places.map((_,i)=>[i]);
 const closets=items.filter(p=>p[0]==='W').slice(1);
 const desks=items.filter(p=>p[0]==='P');
 const nearest=(list,b)=>list.slice().sort((x,y)=>distance(b,x)-distance(b,y))[0];
 return sets.map((g,i)=>{
  const b=places[g[0]],child=b[0]!=='B';
  const title=child?(sets.length===1?['Bolalar xonasi','Детская']:
    ['Bolalar xonasi '+(i+1),'Детская '+(i+1)]):['Ikkinçi yotoqxona','Вторая спальня'];
  const pieces=g.flatMap((j,n)=>{
   const q=places[j],suffix=g.length===1?'':' '+(n+1);
   const w=q[0]==='B'?(span(q)>=2650?1800:1600):Math.min(950,span(q));
   const length=Math.min(2000,Math.floor((q[5]%2?q[3]-q[1]:q[4]-q[2])/50)*50);
   return [['Karavot'+suffix,'Кровать'+suffix],[w,length]];
  });
  const desk=nearest(desks,b),closet=nearest(closets,b);
  if(desk&&distance(desk,b)<6250)pieces.push(['Yozuv stoli','Письменный стол'],[span(desk),550]);
  if(closet)pieces.push(['Şkaf','Шкаф'],[span(closet),550]);
  if(pieces.length===2)pieces.push(['Şkaf','Шкаф'],[1000,550]);
  return [title,pieces];
 });
}
export function configureGolden(f){
 const plan=goldenLayouts[f.id];
 f.sofa=!plan.beds.length;
 configurePlan(f,plan);
 if(f.sofa){
  f.sizes[1]=f.sizes[3];
  f.ideas[1]=['Kunduzi dam oliş uçun divan, keçasi 1400 × 2000 mm yotoq.','Раскладной диван со спальным местом 1400 × 2000 мм.'];
 }
 if(plan.beds.length>1)f.extraPieces=bedrooms(plan);
}
