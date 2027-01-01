// Golden House · only O‘z Makon I. Exclude Business and subsequent phases.
import {makonLayouts} from './oz-makon-layouts.js';
import {drawing,configurePlan} from './celebrity.js';

const archive='https://home-insider.uz/novostroyka/oz-makon/';
const published={
 '36.41':'https://gh.uz/ozmakon-1k/',
 '37.56':'https://gh.uz/oz-makon-37-56/',
 '50.44':'https://gh.uz/ozmakon-2k/',
 '56.31':'https://gh.uz/oz-makon-56-31/',
 '78.28':'https://gh.uz/oz-makon-56-31-3/'
};
const tips={
 '36.41':['Alohida yotoqxona va oşxona bilan birlaşgan mehmonxona.','Отдельная спальня и кухня-гостиная.'],
 '37.44':['Alohida yotoqxona va oşxona bilan birlaşgan mehmonxona.','Отдельная спальня и кухня-гостиная.'],
 '45.37':['Oşxona 8,61 m², mehmonxona 7,26 m². Ular orasida devor yöq.','Кухня 8,61 м² и гостиная 7,26 м² образуют одно пространство.'],
 '61.39':['Çizmada bitta yotoqxona, alohida mehmonxona va oşxona bor.','На плане одна спальня, отдельная гостиная и кухня.'],
 '78.28':['Uçta yotoqxona va oşxona bilan birlaşgan mehmonxona.','Три спальни и кухня-гостиная.']
};
const note=['Mebel joylaşuvi taxminiy. Blok va xonadon rejasini kadastr bilan soliştiring. Ölçamlarni joyida tekşiramiz.',
 'Предварительная расстановка мебели. Сверьте корпус и план квартиры с кадастром. Размеры уточним на замере.'];
const units=Object.entries(makonLayouts).map(([id,{area,rooms,dims,levels}])=>{
 const preview=drawing(levels);
 // Multiple children's beds can belong to the same room.
 if(area===62.1||area===78.28){
  const anchors=preview.extraAnchors;
  anchors[5]=anchors[5].map((n,i)=>(n+anchors[6][i])/2);
  if(area===78.28)anchors[6]=anchors[7];
  else delete anchors[6];
  delete anchors[7];
 }
 return {id,area,rooms,dims,makon:true,catalog:true,source:published[area]||archive,
   planTip:note.map((text,i)=>tips[area]?tips[area][i]+' '+text:text),...preview};
});
units.unshift(...units.splice(units.findIndex(f=>f.area===56.31),1));
export const makon={
 developer:'Golden House',name:'O‘z Makon',code:'oz-makon',region:'city',
 phase:['1-bosqiç','1-я очередь'],district:['Mirobod tumani','Мирабадский район'],
 aliases:'Узмакон Ўз Макон Оз Макон УЗ Макон Ozmakon Uzmakon Öz Makon Oʻz Makon Фарғона йўли Фаргона Йули Farg‘ona yöli Голден Хаус 1-bosqich',
 url:'https://gh.uz/oz-makon-1/',
 delivery:'https://gh.uz/news/oz-makon-ot-golden-house-novyj-etalon-gorodskoj-zhizni-v-tashkente/',
 units
};
const bed=['Karavot','Кровать'],wardrobe=['Şkaf','Шкаф'],desk=['Yozuv stoli','Письменный стол'];
const twins=[['Karavot 1','Кровать 1'],[800,1950],['Karavot 2','Кровать 2'],[800,1950],['Ikki kişilik yozuv stoli','Письменный стол'],[2400,550]];
const additional={
 '56.31':[[['Bolalar xonasi','Детская'],[bed,[800,1950],desk,[1200,550],wardrobe,[1300,550]]]],
 '62.1':[[['Bolalar xonasi','Детская'],twins]],
 '75.09':[[['Ikkinçi yotoqxona','Вторая спальня'],[bed,[1800,2000],wardrobe,[1800,550]]]],
 '78.28':[[['Bolalar xonasi 1','Детская 1'],twins],[['Bolalar xonasi 2','Детская 2'],[bed,[800,1950],desk,[1150,550],wardrobe,[1250,550]]]]
};
export function configureMakon(f){
 const plan=makonLayouts[f.id];
 f.sofa=!plan.beds.length;
 configurePlan(f,plan);
 if(f.sofa){
  f.sizes[1]=f.sizes[3];
  f.ideas[1]=['Kunduzi mehmonxona uçun divan, keçasi 1400 × 2000 mm yotoq.','В гостиной раскладной диван со спальным местом 1400 × 2000 мм.'];
 }
 if(additional[plan.area])f.extraPieces=additional[plan.area];
}
