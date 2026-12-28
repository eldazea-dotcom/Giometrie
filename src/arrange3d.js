import {housePlans} from './house-plans.js';
const {min,max,round,abs,sqrt}=Math;
const clamp=(n,l,h)=>min(h,max(l,n));
const across=[2,3,0,1],dirs=[0,1,2,3];
const common=a=>'ho'.includes(a.t);
const wet=a=>a.t==='w';
const sized=(a,p)=>p%2?a.z1-a.z:a.x1-a.x;
const start=(a,p)=>p%2?a.z:a.x;
const position=(a,p)=>[a.z,a.x1,a.z1,a.x][p];
// T, R, B, L face inward. Segment lengths run along the corresponding world axis.
function rect(a,p,m,w,d,away=0){
 const y=position(a,p)+(p===0||p===3?1:-1)*(d*.5+away);
 const x=p%2?y:m, z=p%2?m:y,dx=(p%2?d:w)*.5,dz=(p%2?w:d)*.5;
 return {x:x-dx,x1:x+dx,z:z-dz,z1:z+dz,cx:x,cz:z,p,w,d};
}
function hit(a,b,gap=0){
 return a.x<b.x1+gap&&a.x1>b.x-gap&&a.z<b.z1+gap&&a.z1>b.z-gap;
}
function footprint(plan){
 const cells=plan.layout.split(';').map((q,id)=>{
  const [t,x,y,u,v,b]=q.trim().split(/\s+/);
  return {id,t:plan.void===id?"v":t,x:+x,z:+y,x1:+u,z1:+v,back:'TRBL'.indexOf(b),root:id,
    ports:[],pieces:[],barriers:[],edges:[[],[],[],[]]};
 });
 const area=c=>plan.r*(c.x1-c.x)*(c.z1-c.z);
 const sum=cells.reduce((n,c)=>n+(c.t==='v'?0:area(c))*(c.t==='t'?(plan.terrace?0:.55):1),0);
 const mm=plan.mm||sqrt(plan.a*1e6/sum);
 for(const c of cells){
  c.x=round(c.x*mm*plan.r);c.x1=round(c.x1*mm*plan.r);
  c.z=round(c.z*mm);c.z1=round(c.z1*mm);
 }
 return cells;
}
function network(cells,f){
 const links=[],outside=[];
 const connect=(a,b,p,l,r)=>{
  if(r<=l)return;
  const kinds=[a.t,b.t].sort().join('');
  const pair=[min(a.id,b.id),max(a.id,b.id)].join('-');
  const flow=housePlans[f.id].joins?.includes(pair)||common(a)&&common(b)||kinds==='tt'||kinds==='ss';
  const hall=common(a)||common(b),open=kinds==='kr'&&(f.dims?.open||f.sofa||min(sized(a,0),sized(a,1),sized(b,0),sized(b,1))<2260);
  const rank=(flow?90:open?65:hall?48:kinds==='kr'?36:kinds.includes('w')?5:kinds.includes('t')?8:20)
   +min(3,(r-l)/1200)-(r-l<690?40:0)-(a.back===p||b.back===across[p]?8:0);
  const voidEdge=kinds.includes('v');
  const edge={a,b,p,l,r,rank:voidEdge?-200:rank,flow,open,voidEdge};
  a.edges[p].push(edge);b.edges[across[p]].push(edge);links.push(edge);
 };
 for(const a of cells)for(const b of cells){
  if(a.z1===b.z)connect(a,b,2,max(a.x,b.x),min(a.x1,b.x1));
  if(a.x1===b.x)connect(a,b,1,max(a.z,b.z),min(a.z1,b.z1));
 }
 for(const a of cells)for(const p of dirs){
  let last=start(a,p);
  for(const e of a.edges[p].sort((u,v)=>u.l-v.l)){
   if(last<e.l)outside.push({a,p,l:last,r:e.l});
   last=e.r;
  }
  const end=start(a,p)+sized(a,p);
  if(last<end)outside.push({a,p,l:last,r:end});
 }
 // Prefer access via the hall, then shared day areas. Avoid unnecessary openings.
 for(const e of links.sort((a,b)=>b.rank-a.rank)){
  const {a,b}=e;
  if(a.root!==b.root){
   const old=b.root;
   for(const c of cells)if(c.root===old)c.root=a.root;
   e.join=!e.voidEdge;
  }
  if(e.open)e.join=true;
 }
 const sets=[...new Set(cells.map(c=>c.root))].map(k=>cells.filter(c=>c.root===k));
 sets.sort((a,b)=>Number(b.some(q=>q.t==='k'))-Number(a.some(q=>q.t==='k')));
 const groups=sets.map(set=>({
  set,x:min(...set.map(c=>c.x)),z:min(...set.map(c=>c.z)),
  x1:max(...set.map(c=>c.x1)),z1:max(...set.map(c=>c.z1))
 }));
 if(groups.length>1){
  let x=0;
  for(const g of groups){
   for(const c of g.set){c.tx=x-g.x;c.tz=-g.z}
   x+=g.x1-g.x+1250;
  }
 }
 const outer=outside.filter(e=>e.a.t==='h'&&e.a.root===sets[0][0].root).sort((a,b)=>b.r-b.l-a.r+a.l);
 if(outer.length){
  const entry=f.id==='zamon'?outer.find(e=>e.p===0)||outer[0]:outer[0];
  if(entry.r-entry.l>680){entry.join=true;entry.entry=true}
 }
 const edges=[...links,...outside];
 for(const e of edges){
  const {a,b,p,l,r}=e,len=r-l;
  if(e.flow)continue;
  if(e.join){
   let width=min(max(300,len-190),e.entry?955:e.open?max(1090,len*.54):wet(a)||b&&wet(b)?780:910,len);
   let center=(l+r)*.5;
   if(len-width>660){
    const rank=m=>[a,b].reduce((s,c)=>{
     if(!c)return s;
     const side=c===a?p:across[p],from=m-start(c,side),to=sized(c,side)-from;
     return s+min(1,abs(to-from)/2200)-(c.back===(side%2?0:3)&&from-width/2<820?4:0)-(c.back===(side%2?2:1)&&to-width/2<820?4:0);
    },0);
    const x=l+width/2+185,y=r-width/2-185;
    center=rank(x)>=rank(y)?x:y;
   }
   if(f.id==='u-tower'&&a.t==='k'&&p===2&&b?.t==='o')center=r-width/2-175;
   if(f.id==='zamon'){
    const cases={hr:[.76,1150],hk:[.215,820],hw:[.48,830],kt:[.21,820],bo:[.5,820]};
    const rule=e.entry?[.126,870]:cases[[a.t,b?.t].sort().join('')];
    if(rule){width=min(len,rule[1]);center=clamp(l+len*rule[0],l+width/2,r-width/2)}
   }
   e.cut=[center-width/2,center+width/2];
   for(const c of [a,b])if(c){
    const side=c===a?p:across[p];
    c.ports.push(rect(c,side,center,width,min(620,sized(c,side+1)*.28)));
   }
  }
 }
 return {edges,levels:groups.length};
}
function furnish(cells,f){
 const modules=f.span.map(v=>v.reduce((n,k)=>n+k,0));
 const largest=(u,v)=>(v.x1-v.x)*(v.z1-v.z)-(u.x1-u.x)*(u.z1-u.z);
 const hall=cells.filter(c=>c.t==='h').sort(largest);
 const rooms=cells.filter(c=>'bnic'.includes(c.t));
 const byType={};
 for(const c of cells){
  const {t,back}=c;
  const reserved=c.pieces;
  function choose(type,w,d,opts={}){
   const {sides=dirs,at=.5,sMin=.84,away=104,space=38,strict=false,force=false}=opts;
   const cand=[];
   for(const p of sides){
    const along=sized(c,p),deep=sized(c,p+1);
    const aw=along-208,ad=deep-away-104;
    if(aw<=0||ad<=0)continue;
    const factor=min(1,aw/w,ad/d);
    if(factor<sMin&&!force)continue;
    for(const scale of [1,.9,.8,.7]){
     if(scale<sMin-.001)break;
     const W=min(w*scale,aw),D=min(d*max(.91,scale),ad);
     if(W<min(300,w*.7)||D<min(255,d*.75))continue;
     const lo=start(c,p)+104+W/2,hi=lo+aw-W;
     for(const u of [at,0,1,.5,.25,.75]){
      const m=lo+u*(hi-lo),b=rect(c,p,m,W,D,away);
      if(reserved.some(v=>hit(b,v,space)))continue;
      let cost=0;
      for(const v of c.ports)if(hit(b,v,5)){
       const area=max(0,min(v.x1,b.x1)-max(v.x,b.x))*max(0,min(v.z1,b.z1)-max(v.z,b.z));
       cost+=1+area/82000;
      }
      if(cost&&(strict||!force))continue;
      const score=20*min(W/w,D/d)+5*(p===sides[0])-abs(at-u)*3-cost*17+(p===back?1:0);
      cand.push({...b,type,score});
     }
    }
   }
   const best=cand.sort((a,b)=>b.score-a.score)[0];
   if(best){reserved.push(best);byType[type]=(byType[type]||0)+1}
   return best;
  }
  const wide=sized(c,0)>sized(c,1)?0:3;
  const pref=back<0?wide:back;
  const order=p=>[p,across[p],(p+1)%4,(p+3)%4];
  const main=(type,w,d,at=.5,side=pref)=>choose(type,w,d,{sides:order(side),sMin:.70,force:true,at});
  const cupboard=(p,v=modules[4])=>choose('W',v,580,{sides:order(p),sMin:.70})||choose('W',min(v,1120),530,{sides:order(p),sMin:.7});
  const plant=()=>choose('V',390,390,{at:1,sMin:.8,space:100});
  if(t==='k'){
   const shape=f.kitchenShape;
   const turn=shape==='corner',split=shape==='parallel';
   const run=turn?max(1920,modules[0]*.69):split?max(1850,modules[0]*.60):modules[0];
   const primary=main('K',run,600,turn?0:.5);
   if(primary){
    const p=primary.p;
    if(turn||split||shape==='island'||shape==='peninsula'){
     if(turn){
      const side=p%2?0:3, along=p===1||p===2;
      const length=clamp(modules[0]-primary.w,660,1380);
      const lo=start(c,side)+104+(along?sized(c,side)-208-primary.d:primary.d);
      for(const k of [length,length*.90,length*.78,570]){
       const unit=rect(c,side,lo+(along?-1:1)*(k/2+1),k,primary.d,104);
       if(unit.x<c.x+94||unit.z<c.z+94||unit.x1>c.x1-94||unit.z1>c.z1-94||c.ports.some(q=>hit(q,unit,3)))continue;
       if((p%2?primary.z-c.z:primary.x-c.x)<150){reserved.push({...unit,type:'k'});break}
      }
      if(reserved.length===1)choose('k',length,570,{sides:[side,across[side]],space:0,at:along?1:0,sMin:.7});
     }else choose('k',max(680,modules[0]-run),575,{sides:[across[p]],space:0,away:split?104:760,at:p===1||p===2?1:0,sMin:.7});
    }
    const big=(f.overhead||f.suite)?.[8]>3;
    choose('D',big?1800:1340,big?1550:1280,{sides:order(across[p]),away:345,sMin:.7,space:200})||
      choose('D',1270,1220,{sides:order(across[p]),away:140,sMin:.7,space:85});
   }
  }else if(t==='r'||t==='b'&&f.sofa&&!cells.some(q=>q.t==='r')){
   const shared=housePlans[f.id].dining===c.id;
   const sofa=main('S',f.sofa?2010:2460,895,shared?.05:.53);
   if(!sofa)continue;
   const p=sofa.p,op=across[p];
   choose('T',modules[3],348,{sides:[op],at:shared?.15:.5,sMin:.7})||choose('T',1200,316,{sides:order(op),sMin:.72});
   choose('L',1460,900,{sides:[p],away:sofa.d+205,space:55,sMin:.7,at:shared?.18:.53});
   if(!shared&&(c.x1-c.x)*(c.z1-c.z)>17e6)choose('A',810,790,{sides:[(p+1)%4,(p+3)%4],sMin:.84,space:110});
   plant();
  }else if('bnc'.includes(t)){
   const single=t==='c',twin=single&&housePlans[f.id].twins,w=twin?960:single?1060:t==='b'&&!f.sofa?modules[1]:2230;
   const bed=main(single?'b':'B',w,2110,single?.04:.5);
   if(!bed)continue;
   const p=bed.p;
   if(twin)choose('C',960,2070,{sides:[p],at:.96,sMin:.86});
   if(single)choose('P',1200,1065,{sides:order(across[p]),at:.85,sMin:.7});
   cupboard(f.id==='zamon'?0:(p+1)%4,single?1100:t==='n'?1470:modules[4]);
   if(!single&&c.pieces.length<2)choose('P',1300,1020,{sides:order(across[p]),sMin:.7});
   if((c.x1-c.x)*(c.z1-c.z)>15e6)plant();
  }else if(t==='i'){
   main('P',1660,1100);cupboard((pref+1)%4,1300);
   choose('A',805,780,{sMin:.8,space:140});plant();
  }else if(t==='g'){
   choose('W',min(modules[4],sized(c,wide)-240),565,{sides:order(wide),sMin:.7})||choose('W',880,490,{sMin:.7});
  }else if(t==='w'){
   const long=sized(c,wide),short=sized(c,wide+1);
   if(long>1950&&short>1330)choose('X',min(1690,short-210),743,{sides:order((wide+1)%4),sMin:.78,at:1});
   choose('F',474,690,{sides:order(wide),at:0,sMin:.7})||choose('F',410,615,{sMin:.7,space:6,force:true});
   choose('U',710,480,{sides:order(wide),at:1,sMin:.7});
  }else if(t==='t'){
   if(sized(c,0)*sized(c,1)>4.8e6)choose('A',705,695,{at:.05,sMin:.82});
   plant();
  }
 }
 const plan=housePlans[f.id];
 if(plan.dining!=null||plan.nook){
  const c=cells[plan.dining??plan.nook[0]],d=plan.nook?cells[plan.nook[1]]:c;
  const x=max(c.x,d.x)+115,x1=min(c.x1,d.x1)-115,z=min(c.z,d.z)+115,z1=max(c.z1,d.z1)-115;
  const w=min(2130,x1-x),depth=min(1670,z1-z);
  // A table can span both parts of an open dining bay, never its bounding walls.
  if(w>920&&depth>920)for(const k of [1,.85,.74]){
   const size=w*k,deep=depth*k;
   let done=false;
   for(const u of [.5,0,1])for(const v of [.5,0,1]){
    const q=rect(c,0,x+size/2+u*(x1-x-size),size,deep,z-c.z+v*(z1-z-deep));
    if(done||[...c.ports,...d.ports,...c.pieces,...d.pieces].some(p=>hit(q,p,12)))continue;
    for(const a of cells)a.pieces=a.pieces.filter(p=>p.type!=='D');
    c.pieces.push({...q,type:'D',bay:d.id});done=true;
   }
   if(done)break;
  }
 }
 const has=(ty,arr=cells)=>arr.some(c=>c.pieces.some(i=>i.type===ty));
 function addTo(arr,type,w,d,gap=80){
  for(const a of arr){
   for(const size of [w,max(670,w*.72),min(915,w)])for(const p of dirs){
    const length=sized(a,p);
    if(length<size+210||sized(a,p+1)<d+gap+285)continue;
    for(const u of [.5,.05,.95,.3,.7]){
     const m=start(a,p)+107+size/2+u*(length-size-214);
     const b=rect(a,p,m,size,d,108);
     if([...a.ports,...a.pieces].some(v=>hit(b,v,gap)))continue;
     a.pieces.push({...b,type});return true;
    }
   }
  }
 }
 if(f.id==='t-u2-47')addTo([cells[17]],'P',1770,1200);
 if(f.id==='t-p417')addTo([cells[0]],'A',900,800);
 if(!has('H'))addTo(hall,'H',modules[2],modules[2]>960?510:380)||addTo(hall,'H',760,312,25);
 if(!has('W'))addTo([...rooms,...hall,...cells.filter(c=>c.t==='r')],'W',modules[4],560);
 if(!has('D')){
  const dining=cells.filter(c=>'rk'.includes(c.t)||c.t==='o'&&min(sized(c,0),sized(c,1))>2000);
  for(const drop of ['','VA','L']){
   if(has('D'))break;
   for(const c of dining){
    const keep=c.pieces;
    c.pieces=keep.filter(v=>!drop.includes(v.type));
    if(addTo([c],'D',1570,1180)||addTo([c],'D',1310,1040,35))break;
    c.pieces=keep;
   }
  }
 }
 if(!has('D')){
  for(const c of cells.filter(a=>'kr'.includes(a.t))){
   const keep=c.pieces;
   c.pieces=keep.filter(q=>!'VAL'.includes(q.type));
   if(addTo([c],'D',1110,925,16))break;
   c.pieces=keep;
  }
 }
 if(f.id==='zamon'){
  const hall=cells[0],living=cells[1],bedroom=cells[7];
  const piece=(type,c,p,mid,w,d)=>({...rect(c,p,mid,w,d,108),type});
  hall.pieces=[piece('H',hall,3,hall.z+805,1250,407)];
  living.pieces=living.pieces.filter(q=>q.type!=='V');
  living.pieces.push(piece('W',living,0,living.x+933,1590,527));
  bedroom.pieces=bedroom.pieces.filter(q=>q.type!=='W'&&q.type!=='P');
  bedroom.pieces.push(piece('W',bedroom,0,bedroom.x1-1020,1800,580));
 }
}
export function arrange(f){
 const plan=housePlans[f.id],cells=footprint(plan);
 const {edges,levels}=network(cells,f);
 furnish(cells,f);
 return {cells,edges,levels};
}

