// Orthographic furniture proposals in millimetres. Never draw unmeasured room walls.
// Each plate has an independent scale. A non-linear kitchen is shown unfolded.
const palettes=[
 ['#bc9572','#d8c3a5','#889990','#647366','#ebe3d6'],
 ['#b99875','#dfc7af','#8fa8a6','#536b67','#f0ece5'],
 ['#956848','#c09a77','#b38067','#785644','#e9ddcf'],
 ['#ad8564','#d3b69b','#8998a2','#4d6375','#eae6de'],
 ['#9c7856','#c8a682','#778e7b','#475f56','#f3e9d8'],
 ['#85634c','#b49173','#a79888','#675b54','#e1dacc']
];
const total=q=>q.reduce((n,x)=>n+x,0);
const round=x=>Math.round(x*100)/100;
export function cabinet(f,z,units='mm',key='sketch'){
 const m=f.span[z],w=total(m),shoe=z===2&&m.length===1;
 const H=[2400,f.sofa?940:1260,shoe?1850:2350,1720,2400][z];
 const [wood,grain,soft,deep,linen]=palettes[f.palette]||palettes[0];
 const white='#fffdfa',metal='#514941',ink='#534b41',brass='#b99560',glass='#dbe1de';
 const prefix='gio-'+key+'-'+z;
 const ref=k=>'url(#'+prefix+k+')';
 const oak=ref('w'),silk=ref('l'),screen=ref('d'),plaster=ref('p');
 const grad=(k,a,b,dir='x')=>`<linearGradient id="${prefix+k}" x2="${dir==='x'?1:0}" y2="${dir==='x'?0:1}"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const defs=`<defs>${grad('l',white,linen,'y')}${grad('d','#494e4c','#202a2c','y')}${grad('p',linen,'#f9f6ed','y')}${grad('v',grain,wood)}
 <pattern id="${prefix}w" width="125" height="2550" patternUnits="userSpaceOnUse">
 <rect width="125" height="2550" fill="${ref('v')}" stroke="none"/>
 <path d="M9 0q12 380 0 911T9 2550M35 0l-3 2550M60 0q-21 450 0 1210T60 2550M88 0l-4 2550M108 0q14 668 0 1380T108 2550" fill="none" stroke="${wood}" opacity=".68" stroke-width="3"/>
 </pattern></defs>`;
 const s=Math.min(628/w,355/H),x0=(760-w*s)/2,top=38+(355-H*s)/2;
 const pen=1.18/s;
 let a='';
 const rect=(x,y,b,h,fill,r=0,stroke=ink)=>{a+=`<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${fill}" stroke="${stroke}" rx="${r}"/>`};
 const circ=(x,y,r,color,stroke=ink)=>{a+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${stroke}"/>`};
 const p=(d,color=ink,weight=pen,fill='none')=>{a+=`<path d="${d}" stroke="${color}" stroke-width="${weight}" fill="${fill}"/>`};
 const line=(x,y,X,Y,c,width)=>p(`M${x} ${y}L${X} ${Y}`,c,width);
 const bar=(x,y,b,c=metal)=>rect(x,y,b,18,c,7,'none');
 const gaps=(x,y,b,h,n)=>{for(let i=1;i<n;i++)line(x+i*b/n,y,x+i*b/n,y+h)};
 function plant(x,y,r){
   for(const sign of [-1,1]){
     p(`M${x} ${y-r}q${r*sign*.7} ${-r*1.8} ${r*sign*1.25} ${-r*1.6}q0 ${r*.9} ${-r*sign*1.25} ${r*1.6}`,deep,pen*.6,sign===1?'#899574':'#657c65');
   }
   p(`M${x} ${y-r}q${-r*.65} ${-r*1.8} ${r*.1} ${-r*2.25}q${r*.72} ${r*1.1} ${-r*.1} ${r*2.25}`,deep,pen*.6,'#7c926f');
   rect(x-.71*r,y-r,1.42*r,r,linen,r*.22);
 }
 function books(x,y,n){
   let xx=x;
   for(let i=0;i<n;i++){const h=130+(i*46)%85;rect(xx,y-h,43,h,[soft,linen,wood,white][i%4],4);line(xx+4,y-h+29,xx+39,y-h+29);xx+=48}
 }
 // A slight projection on the floor, kept clear of dimensions.
 rect(-34,H-7,w+68,24,'#e9e2d6',12,'none');
 if(z===0){
   rect(0,0,w,2400,plaster);
   rect(0,2310,w,90,metal);
   let x=0;
   for(const [i,b] of m.entries()){
     const c=x+b/2, tall=i===0||i===m.length-1&&m.length>=5&&b===600;
     if(tall){
       rect(x,0,b,2310,oak);
       line(x,415,x+b,415);
       if(i===0){
         line(x,1670,x+b,1670);rect(x+b-52,1020,15,490,brass,7,metal);
         rect(x+b-52,1730,15,300,brass,7,metal);
       }else{
         rect(x+22,790,b-44,395,screen,9);rect(x+57,853,b-123,280,'#53595a',6);
         rect(x+18,1200,b-36,590,screen,9);rect(x+61,1340,b-122,376,'#42494a',5);
         bar(x+68,1300,b-136,'#d6c7ae');circ(x+78,1252,22,brass);circ(x+b-78,1252,22,brass);
         line(x,1820,x+b,1820);
       }
     }else{
       rect(x,0,b,412,silk);gaps(x,0,b,412,Math.ceil(b/600));
       rect(x,412,b,488,linen);gaps(x,412,b,488,Math.ceil(b/600));
       rect(x,900,b,26,metal);rect(x+8,929,b-16,23,'#f6d693',0,'none');
       rect(x,1500,b,810,i===2?oak:linen);
       rect(x,1488,b,35,metal,2);bar(x+12,1536,b-24,wood);
       if(i===(f.swapFixtures?3:1)){
         rect(c-b*.32,1465,b*.64,23,glass,9);
         p(`M${c-46} 1465v-164a56 56 0 0 1 112 0v32`,metal,18);
         line(c-55,1420,c-104,1387,metal,13);
         if(b>500)line(c,1564,c,2308);
       }else if(i===(f.swapFixtures?1:3)){
         rect(c-b*.43,1459,b*.86,32,screen,4);
         rect(c-100,1430,198,34,ink,5);
         rect(x+14,862,b-28,52,metal,5);
         if(!m.slice(4).includes(600)&&b>=550){
           rect(x+9,1552,b-18,583,screen,8);rect(x+67,1689,b-134,377,'#485051',9);
           bar(x+54,1654,b-108,'#e2d7c6');for(const q of [-1,1])circ(c+q*b*.34,1600,24,brass);
         }else for(const y of [1790,2050])line(x,y,x+b,y);
       }else{
         if(b>=440)for(const y of [1750,2028]){line(x,y,x+b,y);bar(c-65,y+27,130)}
         if(i===2)plant(c,1484,Math.min(b*.21,112));
       }
     }
     x+=b;
   }
 }else if(z===1){
   if(f.sofa){
     rect(38,63,w-76,665,soft,85);
     for(let i=0;i<2;i++)rect(95+i*(w/2-95),17,w/2-98,485,silk,83);
     for(let i=0;i<2;i++)rect(109+i*(w/2-110),501,w/2-113,192,soft,41);
     for(let x of [52,w-129])rect(x,804,78,136,metal,12);
     rect(0,703,w,148,deep,31);
     for(let x of [0,w-128])rect(x,326,128,466,soft,52);
     rect(213,565,289,250,oak,15);
     for(let i=0;i<6;i++)line(232+i*45,585,232+i*45,800,grain);
   }else{
     const side=m[0],bed=m[1];
     rect(side,0,bed,H-235,oak,56);
     rect(side+51,77,bed-102,775,soft,64);gaps(side+51,82,bed-102,762,6);
     for(const sign of [0,1]){
       const x=sign*(bed+side),c=x+side/2;
       line(c,23,c,401,ink,10);circ(c,462,68,white);rect(c-19,370,38,43,brass);
       rect(x+6,729,side-12,307,oak,10);line(x+8,874,x+side-7,874);
       bar(c-50,782,100);bar(c-50,920,100);
       rect(side+64+sign*(bed-96)/2,436,(bed-96)/2-39,278,silk,63);
       rect(side+172+sign*(bed-220)/2,560,(bed-220)/2-114,185,linen,44);
     }
     rect(side+41,1152,bed-82,108,metal);rect(side,909,bed,286,oak,36);
     rect(side,702,bed,346,silk,52);rect(side+bed*.6,703,bed*.24,414,deep,18);
     for(let i=0;i<4;i++)line(side+bed*.63+28*i,725,side+bed*.63+28*i,1104,soft,6);
   }
 }else if(z===2){
   const b=m.at(-1),edge=w-b;
   if(!shoe){
     rect(0,0,edge,H,oak,8);gaps(0,0,edge,H,Math.ceil(edge/600));line(0,432,edge,432);
     for(let i=0;i<Math.ceil(edge/600);i++)rect(edge*(i+1)/Math.ceil(edge/600)-65,943,18,548,brass,8,metal);
     rect(edge,0,b,420,silk);
   }
   const seat=H-(shoe?670:470),mw=Math.min(396,b*.6);
   rect(edge+b*.09,shoe?38:514,mw,seat-(shoe?178:680),glass,mw*.48);
   p(`M${edge+b*.23} ${seat-422}l${mw*.42} -230m-68 264l${mw*.25} -138`,white,19);
   for(let j=0;j<3;j++){const yy=(shoe?347:731)+235*j;circ(w-90,yy,31,brass);line(w-90,yy,w-90,yy-52,metal,13)}
   rect(edge+14,H-86,b-28,86,deep);
   rect(edge,seat,b,H-seat-84,oak,9);line(edge,seat+((H-seat-84)/2),w,seat+(H-seat-84)/2);
   rect(edge,seat-58,b,73,soft,28);
 }else if(z===3){
   const tv=Math.min(1500,w*.84),ty=320;
   rect(0,0,w,1360,silk);rect(0,0,.29*w,1360,oak);
   for(let i=18;i<w*.29;i+=39)line(i,0,i,1360,wood,7);
   rect(w*.5-tv/2,ty,tv,tv*.5625,screen,14);rect(w*.5-tv/2+18,ty+18,tv-36,tv*.5625-36,'#455050',8);
   p(`M${w*.5-tv*.455} ${ty+tv*.43}l${tv*.46} ${-tv*.37}h${tv*.21}l${-tv*.53} ${tv*.453}h${-tv*.14}Z`,'none',0,'#515d5b');
   line(w*.5,ty+tv*.5625,w*.5,1300,metal,12);
   for(const [i,b]of m.entries()){
     const x=i*b;
     rect(x,1300,b,354,i===1?metal:oak,4);
     if(i===1){rect(x+40,1396,b-80,140,'#2f3534',8);circ(x+b-76,1465,12,brass)}
     else bar(x+b*.3,1349,b*.4);
   }
   if(w>=1900)plant(w-101,1298,72);
 }else{
   let x=0;
   for(const [i,b]of m.entries()){
     const hung=i===0||i>=3&&i%2===1,drawers=i===1;
     rect(x,0,b,H,oak);rect(x+21,21,b-42,402,silk);rect(x+21,444,b-42,1865,plaster);
     rect(x+56,171,b-112,233,soft,18);bar(x+b/2-46,230,92,white);
     if(hung){
       bar(x+27,593,b-54,metal);
       const cx=x+b/2;
       p(`M${cx-32} 603a32 32 0 1 1 45 32l-13 43 -${b*.37} 115h${b*.74}l-${b*.37} -115`,ink,11);
       p(`M${cx-64} 719l-${b*.24} 70 -19 504 70 17 27 -229v${i?551:906}h${b*.48}v-${i?551:906}l24 229 65 -17 -16 -504 -${b*.24} -70q-78 121 -151 0Z`,ink,pen,i?linen:soft);
       if(i){rect(x+21,1850,b-42,24,oak);rect(x+65,2010,b-130,260,linen,14);bar(x+b/2-50,2068,100)}
     }else{
       const rows=drawers?3:5;
       for(let j=0;j<rows;j++){
         const y=789+j*365;rect(x+21,y,b-42,23,oak);
         if(j===1&&b>470)books(x+58,y,5);
         else if(j%2===0||j===1)for(let n=0;n<2;n++)rect(x+59+n*9,y-95-n*93,b-118-18*n,92,n?white:soft,28);
       }
       if(drawers){
         const nb=m.length===2?2:3;
         for(let j=0;j<nb;j++){const h=760/nb,y=1547+j*h;rect(x+21,y,b-42,h,linen);bar(x+b/2-65,y+45,130)}
       }
     }
     x+=b;
   }
 }
 const end=x0+w*s,base=top+H*s,dy=base+24;
 const bounds=[0];for(const n of m)bounds.push(bounds.at(-1)+n);
 const ticks=bounds.map(n=>`M${round(x0+n*s)} ${base+7}V${dy+9}m-5 -4l10 -10`).join(' ');
 const font=Math.min(25,Math.max(19,Math.min(...m)*s*.49));
 const labels=m.map((b,i)=>`<text x="${round(x0+(bounds[i]+b/2)*s)}" y="${dy+35}">${b}</text>`).join('');
 const l=x0-24,cy=top+H*s/2;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="476" viewBox="0 0 760 476" aria-hidden="true">${defs}
 <rect width="760" height="476" fill="#fbfaf6" stroke="none"/>
 <g transform="translate(${x0} ${top}) scale(${s})" stroke="${ink}" stroke-width="${pen}" stroke-linejoin="round" stroke-linecap="round">${a}</g>
 <g stroke="#9c8c77" stroke-width="1.4" fill="none"><path d="M${x0} ${dy}H${end} ${ticks} M${l} ${top}V${base}M${l-8} ${top}H${x0-4} M${l-8} ${base}H${x0-4} M${l-5} ${top+5}l10 -10M${l-5} ${base+5}l10 -10"/></g>
 <g text-anchor="middle" font-family="Arial,sans-serif" fill="${ink}" font-weight="500" font-size="${font}" stroke="none">${labels}
 <text transform="translate(${l-11} ${cy}) rotate(-90)" font-size="23">${H} ${units}</text></g></svg>`;
}
