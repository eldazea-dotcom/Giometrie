// Standalone furniture plates. Coordinates inside each piece are millimetres.
// The pieces on a plate share a scale. Paper margins do not represent walkways.
const ink = '#453a31', edge = '#705d4c', oak = '#caa583', biscuit = '#e6cdb0';
const paper = '#fbfaf6', linen = '#f5eee1', sage = '#97aa9c', darkSage = '#637e71';
const clay = '#b6775c', taupe = '#c3b09d', white = '#fffdf7';

const escape = value => String(value).replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&apos;'
})[ch]);
const times = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
const rect = (x,y,w,h,fill,r=0,line=edge) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${line}"/>`;
const path = (d,stroke=edge,fill='none') =>
  `<path d="${d}" stroke="${stroke}" fill="${fill}"/>`;
const disc = (x,y,r,fill,line=edge) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${line}"/>`;
const rotate = (x,y,a,body) => `<g transform="rotate(${a} ${x} ${y})">${body}</g>`;
const fine = s => `<g stroke-width="7">${s}</g>`;

function bed(w,h) {
  const n=w<1250?1:2, pw=(w-144)/n;
  const runner=h-570;
  return rect(0,0,w,h,taupe,56) + rect(0,0,w,92,oak,23) +
    rect(28,99,w-56,h-130,linen,51) +
    times(n, i=>{
      const x=72+i*pw;
      return rotate(x+pw/2,350,i?4:-4,
        rect(x+10,154,pw-20,390,white,80) +
        fine(rect(x+42,186,pw-84,326,'none',61,'#cfbeaa')+
          path(`M${x+67} 221l41 32m${pw-176} 226l-35 -31`,'#cbbca8')));
    }) +
    rect(19,620,w-38,h-650,'#ece0d0',56) +
    rect(19,580,w-38,157,white,41) +
    fine(path(`M53 694H${w-53}M77 740l31 106M${w-62} 740l-37 165`,taupe)) +
    rect(7,runner,w-14,342,sage,19) +
    fine(times(2,i=>path(`M22 ${runner+42+252*i}H${w-22}`,white))+
      times(2,i=>path(`M22 ${runner+76+184*i}H${w-22}`,darkSage))) +
    times(2,i=>path(`M${i? w-79:79} ${runner+346}l${i?-17:17} 99`,taupe));
}

function notebook(cx,cy,angle,color) {
  return rotate(cx,cy,angle,
    rect(cx-80,cy-105,160,210,color,12) +
    fine(path(`M${cx-48} ${cy-99}v198`,edge) +
      path(`M${cx-21} ${cy-54}h63m-63 32h43`,white)));
}

function desk(w,h) {
  const x=w/2, y=h*0.47;
  return rect(0,0,w,h,biscuit,32) +
    fine(times(5,i=>path(`M26 ${(i+1)*h/6}h${w-52}`,'#d8b896'))) +
    rect(0,h-36,w,36,oak,15) +
    // Monitor, keyboard, mouse and a writing pad.
    rect(x-76,84,152,90,taupe,16) +
    rect(x-219,62,438,47,ink,18) +
    rect(x-171,y,342,135,white,17) +
    fine(times(3,i=>path(`M${x-139} ${y+28+i*26}h278`,'#a99683'))+
      times(9,i=>path(`M${x-128+i*32} ${y+26}v56`,'#a99683'))+
      path(`M${x-73} ${y+108}h146`,edge)) +
    rect(x+226,y+6,66,101,white,33) +
    notebook(147,h*.56,-9,sage) +
    rotate(271,h*.6,12,rect(262,h*.6-97,18,194,ink,9)) +
    disc(w-109,100,67,linen) + disc(w-109,100,39,clay);
}

function wardrobe(w,h) {
  const rail=w*.59, count=Math.floor((rail-55)/92);
  return rect(0,0,w,h,oak,11) + rect(30,29,w-60,h-76,linen,3) +
    rect(rail-16,26,32,h-70,oak,0) +
    path(`M37 ${h*.45}H${rail-17}`) +
    times(count,i=>{
      const x=84+i*(rail-102)/count;
      return rotate(x,h*.44,5,
        rect(x-27,68,55,h-186,[sage,biscuit,white,taupe][i%4],25));
    }) +
    times(2,i=>rect(rail+55,69+i*(h-147)/2,w-rail-126,(h-202)/2,
      i?'#e5ceba':sage,20)) +
    fine(path(`M${rail+111} 74v${(h-225)/2}M${rail+111} ${73+(h-147)/2}v${(h-225)/2}`,white)) +
    path(`M0 ${h-46}H${w}M${w/2} ${h-45}v45`) +
    rect(w/2-137,h-28,99,17,ink,7) + rect(w/2+38,h-28,99,17,ink,7);
}

function shelves(w,h) {
  const n=w>=1500?3:2, step=(w-32)/n;
  let art=rect(0,0,w,h,oak,10)+rect(24,26,w-48,h-55,linen);
  for(let i=0;i<n;i++){
    const start=29+i*step;
    if(i) art+=rect(start-26,25,28,h-52,oak);
    const colors=[darkSage,white,taupe,biscuit,clay,white];
    let x=start+14;
    for(let j=0;x+58<start+step-60;j++){
      const b=[40,62,36,53,55,39][(i+j)%6],d=h-[97,78,92,114][j%4];
      art+=fine(rect(x,h-d-42,b,d,colors[(j+i*2)%6],5)+
        path(`M${x+4} ${h-77}h${b-8}`,j%2?edge:white));
      x+=b+7;
    }
  }
  return art;
}

function sofa(w,h) {
  const seat=(w-322)/3;
  return rect(0,0,w,h,darkSage,115) +
    times(3,i=>rect(161+i*seat,165,seat-3,h-185,'#c2cfc2',67) +
      rect(161+i*seat,21,seat-3,235,sage,63)) +
    times(2,i=>{
      const x=i?w-338:338;
      return rect(i?w-161:13,124,149,h-151,sage,57) +
        rotate(x,413,i?14:-14,
          rect(x-140,263,280,300,i?linen:biscuit,48)+
          fine(rect(x-115,288,230,250,'none',34,taupe)));
    });
}

function table(w,h) {
  return rect(0,0,w,h,oak,h*.38) + rect(29,29,w-58,h-58,biscuit,h*.33) +
    fine(times(4,i=>path(`M101 ${(i+1)*h/5}h${w-202}`,'#d3b394'))) +
    notebook(w*.35,h*.53,-8,clay) + disc(w*.7,h*.47,106,linen) +
    disc(w*.7,h*.47,65,sage);
}

const symbols={
  '2 письменных стола':desk,'Кровать':bed, 'Шкаф':wardrobe, 'Диван':sofa, 'Столик':table,
  'Стеллаж':shelves, 'Книжный шкаф':shelves,
  'Письменный стол':desk, 'Рабочий стол':desk
};

export function extraSketch(f,index,units='mm') {
  const data=f?.extraPieces?.[index]?.[1];
  if(!Array.isArray(data) || ![4,6,8].includes(data.length)) return '';
  const ru=units==='мм', unit=ru?'мм':'mm', items=[];
  for(let i=0;i<data.length;i+=2){
    const labels=data[i], [w,h]=data[i+1]||[];
    const type=String(labels?.[1] || '').replace(/\s*[№#]?\s*\d+$/,'').trim();
    const draw=Object.hasOwn(symbols,type)?symbols[type]:null;
    if(!draw || !Number.isFinite(w) || !Number.isFinite(h) || w<=0 || h<=0) return '';
    const pair=type==='2 письменных стола';
    items.push({name:escape(labels[ru?1:0]),w:pair?2*w+60:w,h,
      draw:pair?()=>desk(w,h)+`<g transform="translate(${w+60} 0)">${desk(w,h)}</g>`:draw,
      size:`${w} × ${h} ${unit}`});
  }
  // A second bed can be appended anywhere in the input. Keep both in one row.
  if(items.length===4) items.sort((a,b)=>Number(b.draw===bed)-Number(a.draw===bed));
  const [first,...rest]=items, lounge=first.draw===sofa;
  const left=lounge?181:158, right=lounge?492:482;
  const scale=Math.min((items.length===4?243:286)/Math.max(...items.map(p=>p.h)),
    (lounge?308:260)/first.w,(lounge?222:260)/Math.max(...rest.map(p=>p.w)));
  const caption=72, gap=41;
  const span=p=>p.h*scale+caption;
  const rowHeight=rest.reduce((s,p)=>s+span(p),0)+gap*(rest.length-1);
  const upper=items.length===4?Math.max(span(items[0]),span(items[1])):0;
  const lower=items.length===4?Math.max(span(items[2]),span(items[3])):0;
  const height=Math.max(244,Math.ceil((upper?upper+gap+lower:Math.max(span(first),rowHeight))+56));
  const drawItem=({w,h,draw,name,size},cx,y)=>{
    const x=cx-w*scale/2, y2=y+h*scale, end=2*cx-x;
    return `<g transform="translate(${x} ${y}) scale(${scale})" stroke-width="${1.7/scale}">
      ${rect(10,21,w,h,'#eae5dc',32,'none')}${draw(w,h)}
    </g>
    <g transform="translate(0 ${y2})">
      <path d="M${x} 16H${end} M${x-4} 20l8 -8 M${end-4} 20l8 -8" fill="none" stroke="#a3917e" stroke-width="1.4"/>
      <text x="${cx}" y="41" fill="${ink}" font-size="22" font-weight="600">${name}</text>
      <text x="${cx}" y="69" fill="#645344" font-size="23" font-weight="500">${size}</text>
    </g>`;
  };
  let art='';
  if(upper){
    items.forEach((p,i)=>{
      const y=i<2?28+upper:height-28;
      art+=drawItem(p,i%2?right:left,y-span(p));
    });
  }else{
    art=drawItem(first,left,(height-span(first))/2);
    let y=(height-rowHeight)/2;
    for(const p of rest){art+=drawItem(p,right,y); y+=span(p)+gap;}
  }
  const label=items.map(p=>p.name+' — '+p.size).join(', ');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="${height}" viewBox="0 0 640 ${height}" role="img" aria-label="${label}">
    ${rect(0,0,640,height,paper,0,'none')}
    <g font-family="Arial, sans-serif" stroke="none" stroke-linejoin="round" stroke-linecap="round" text-anchor="middle">${art}</g>
  </svg>`;
}
