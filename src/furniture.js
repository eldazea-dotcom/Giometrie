// Suggested module dimensions. These are design options, never wall measurements.
const join = list=>list.map(n=>String(n)).join(' + ');
const num = v=>String(v).replace('.',',');
const size = (v,u)=>v ? num(v)+' '+u : '';
const look = [
 ['ramazon-k','ramazon-b','ramazon-h','oak-tv','ramazon-w'],
 ['four-k','four-b','four-h','sohil-tv','four-w'],
 ['regnum-k','regnum-b','oak-h','regnum-tv','regnum-w'],
 ['boulevard-k','boulevard-b','family-h','boulevard-tv','boulevard-w'],
 ['hayot-k','mirzo-b','zamon-h','utower-tv','family-w']
];
export function offer(f){
 const a=Number(String(f.area).replace(',','.')),r=f.rooms||0;
 const d=f.dims||{}, tiny=r===1&&a<38||a<=30,studio=f.studio||tiny;
 const kitchen=d.k&&!d.open ? d.k : 0;
 const band=kitchen ? kitchen<6?0:kitchen<8?1:kitchen<11?2:kitchen<15?3:4 :
   a<27?0:a<41?1:a<65?2:a<90?3:4;
 const kich=[[600,450,450,300],[600,600,450,600],[600,600,600,600,300],[600,600,800,600,600],[600,600,900,600,300,600]][band];
 const width=kich.reduce((s,x)=>s+x,0);
 const bed=d.b?(d.b<11?1400:d.b<16?1600:1800):a<47?1400:a<80?1600:1800;
 const hall=d.h?d.h<3.5?600:d.h<6?900:d.h<9?1200:1500:a<32?600:a<53?900:a<80?1200:1500;
 const tv=d.l?d.l<13?1200:d.l<17?1500:d.l<21?1800:2100:a<35?1200:a<55?1500:a<80?1800:2100;
 const wn=d.b?d.b<11?2:d.b<14?3:d.b<17?4:5:a<35?2:a<56?3:a<78?4:5;
 const door=a<30?450:wn>3?550:600, store=door*wn;
 const near=studio?1400:bed, side=near===1800?450:350;
 const add=r>=4?['Ikkinçi va uçinçi xonaga alohida kiyim bölmalari, biri uçun ikki örinli yozuv stoli ham taklif qilamiz.','В двух дополнительных комнатах предлагаем отдельные секции для одежды, в одной из них — письменный стол на двоих.']:r===3?['Qöşimça xonaga 1 200 mm yozuv stoli va kitob tokçalarini qöşamiz.','В дополнительной комнате предусмотрим письменный стол 1 200 мм с полками для книг.']:['',''];
 const sit=band<2?['Yığma stol ikki kişiga yetadi.','Откидной стол рассчитан на двоих.']:band===2?['Tört kişilik ixçam stol taklif qilamiz.','Предлагаем компактный стол на четверых.']:['Oziq-ovqat uçun baland penal va keng tortmalarni qöşamiz.','Высокий пенал для запасов дополним широкими выдвижными ящиками.'];
 const mod=join(kich);
 const kitchenNotes={
 't-d46':['Bir qatorli garnitur yonida tört kişilik stol. TV tumbasi mehmonxona tomonida.','Прямой гарнитур со столом на четверых. Подвесная ТВ-тумба со стороны гостиной.'],
 't-d67':['Alohida oşxonada bir qatorli garnitur va deraza yonida kiçik stol.','В отдельной кухне предлагаем прямой гарнитур и небольшой стол у окна.'],
 't-d72':['Modullarni ikki qatorga böliş, mehmonxonada olti kişilik stol qöyiş mumkin.','Модули можно разделить на два ряда, а стол на шестерых разместить в гостиной.'],
 't-d91':['Nonuşta uçun ensiz stol, kiçik xonada deraza yonida yozuv stoli taklif qilamiz.','Предлагаем узкий стол для завтрака и рабочее место у окна в меньшей комнате.'],
 't-d100':['Bolalar xonasida deraza yoniga ikki kişilik yozuv stoli taklif qilamiz.','Для детской предлагаем письменный стол на двоих у окна.']
 };
 const tail=kitchenNotes[f.id]||sit;
 const ideas=[
 [`Modullar eni ${mod} mm. Jami ${width} mm. Moyka va plita orasida tayyorlaş joyi qoladi. ${tail[0]}`,`Ширина модулей ${mod} мм. Всего ${width} мм. Между мойкой и плитой оставляем рабочую поверхность. ${tail[1]}`],
 studio?['Kunduzi divan, keçasi 1 400 × 2 000 mm yotoq. Yoniga yig‘ma stol va devorga ixçam tokça taklif qilamiz.','Диван со спальным местом 1 400 × 2 000 мм освободит комнату днём. Рядом предлагаем откидной стол и настенную полку.']:
 [`Kötarma asosli ${bed} × 2 000 mm karavot va ikkita ${side} mm osma tumba. Körpa-töşakni karavot ostida saqlaş mumkin. ${add[0]}`,`Кровать ${bed} × 2 000 мм с подъёмным основанием, по бокам две подвесные тумбы по ${side} мм. Под матрасом останется место для белья. ${add[1]}`],
 hall<1000?[`Eni ${hall} mm, çuqurligi 300 mm poyabzal tumbasi. Ustiga közgu va yoniga kiyim ilgaklarini örnatamiz.`,`Предлагаем обувницу шириной ${hall} мм и глубиной 300 мм. Над ней разместим зеркало, сбоку — крючки для одежды.`]:
 [`Kirişda ${hall} mm joyni ${hall-600} mm ustki kiyim şkafi va 600 mm tortmali örindiqqa ajratamiz. Örindiq ustiga közgu qöyamiz.`,`Комплект шириной ${hall} мм объединяет шкаф для верхней одежды на ${hall-600} мм и скамью с ящиком на 600 мм. Над скамьёй предлагаем зеркало.`],
 [`Divan qarşisiga ${tv} × 350 mm osma tumba taklif qilamiz. Markazda texnika uçun şamollatiladigan bölma, çetlarida yopiq tortmalar.`,`Напротив дивана предлагаем подвесную тумбу ${tv} × 350 мм. В центре — проветриваемая ниша для техники, по краям — закрытые ящики.`],
 [`Eni ${store} mm şkafda ${wn} ta ${door} mm bölma. Uzun kiyimlar uçun ştanga, buklangan kiyimlar uçun tokçalar va ${wn>2?3:2} ta tortma. ${add[0]}`,`Шкаф шириной ${store} мм состоит из ${wn} секций по ${door} мм. Предлагаем штангу для длинных вещей, полки и ${wn>2?3:2} выдвижных ящика. ${add[1]}`]
 ];
 const span=[kich,studio?[1400]:[side,bed,side],hall<1000?[hall]:[hall-600,600],[tv/3,tv/3,tv/3],Array(wn).fill(door)];
 const sizes=[d.k,d.b,d.h,d.l,null].map(v=>size(v,'').trim());
 return {ideas,sizes,span,photos:look[band],sofa:studio};
}
// Compact, measured front elevations. All component values are fixed catalogue numbers.
export function elevation(span,zone,studio,mm){
 const total=span.reduce((s,n)=>s+n,0), scale=332/total;
 const rect=(x,y,w,h,c='#ede4d6',r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const line=(x,y,X,Y,c='#635747')=>'<path d="M'+x+' '+y+'L'+X+' '+Y+'" stroke="'+c+'"/>';
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,sans-serif" text-anchor="middle" font-size="13" fill="#403933" stroke="none">'+t+'</text>';
 let x=14,out='',wood='#b78961',pale='#ede8de',light='#fffefa',dark='#54493f';
 span.forEach((n,i)=>{
   const w=n*scale,mid=x+w/2;
   if(zone===0){
     if(!i||i===span.length-1&&span.length>=5&&n===600){
       out+=rect(x,7,w,89,wood)+line(x,44,x+w,44)+line(x+w-5,47,x+w-5,64);
     }else{
       out+=rect(x,7,w,32,pale)+rect(x,64,w,32,pale)+rect(x,61,w,3,dark);
       if(i===1) out+=rect(mid-9,56,18,5,light,2)+line(mid,56,mid,48)+line(mid,48,mid+5,48);
       if(i===2) out+=line(x,74,x+w,74)+line(x,84,x+w,84);
       if(i===(span.length>=4?3:2)) out+=rect(mid-10,58,20,3,dark)+rect(mid-11,71,22,15,'#8b8a86');
     }
   }else if(zone===1){
     if(span.length===1||i===1){
       out+=rect(x,23,w,63,'#c7b3a1',6)+rect(x+w*.08,43,w*.38,22,light,5)+rect(x+w*.54,43,w*.38,22,light,5)+rect(x,62,w,32,studio?'#bcac97':pale,5);
       if(studio)out+=rect(x,48,23,46,wood,5)+rect(x+w-23,48,23,46,wood,5);
     }else out+=rect(x,64,w,24,wood)+line(x,76,x+w,76);
   }else if(zone===2){
     if(span.length>1&&!i)out+=rect(x,7,w,89,wood)+line(mid,7,mid,96);
     else out+=rect(x,67,w,29,wood)+line(x,81,x+w,81)+rect(mid-25,8,50,52,'#e0e8e8',13);
   }else if(zone===3){
     if(i===1)out+=rect(mid-65,6,130,57,'#5a5a56',2)+rect(mid-62,9,124,51,'#788282');
     out+=rect(x,70,w,22,i===1?dark:wood);
   }else{
     out+=rect(x,6,w,90,i===0?wood:pale)+line(x,26,x+w,26);
     if(!i)out+=line(x+3,35,x+w-3,35)+line(mid,35,mid,42)+line(mid,42,mid-16,49)+line(mid-16,49,mid+16,49)+line(mid+16,49,mid,42);
     else for(let z=40;z<95;z+=14)out+=line(x,z,x+w,z);
   }
   out+=line(x,101,x,109)+line(x,105,x+w,105)+label(mid,123,n);x+=w;
 });
 out+=line(346,101,346,109);
 return '<svg viewBox="0 0 360 130" aria-hidden="true" style="display:block;width:100%;height:auto;stroke:#726450;stroke-width:.95;fill:none">'+out+'</svg>';
}
