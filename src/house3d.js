import {goldenLayouts} from './golden-layouts.js';
import {makonLayouts} from './oz-makon-layouts.js';
import {layouts} from './celebrity-layouts.js';
import {arrange} from './arrange3d.js';
import {miniature} from './mini3d.js';
const {PI,ceil,min,max,abs}=Math;
const frame='#615644',trim='#8c7e68',stone='#e4ded3',basalt='#514c47';
const timber=['#dbbf9d','#dcc19f','#dabd9b','#d9bc9a','#e0c5a5','#dec29f'];
function floor(s,c){
 const {t,x,z,x1,z1}=c,w=x1-x,d=z1-z;
 const mx=x+w/2,mz=z+d/2;
 s.box(mx,-113,mz,w,156,d,basalt);
 const tile='whktg'.includes(t);
 s.box(mx,-22,mz,w,32,d,tile?'#bdb4a4':'#c4a988');
 const n=ceil(w/(tile?650:255)),m=tile?ceil(d/660):1;
 for(let i=0;i<n;i++){
  for(let j=0;j<m;j++){
   const tone=t==='w'?'#adc4c5':t==='t'?'#cfb492':t==='h'||t==='g'?'#e1d7c8':'#e4dfd2';
   s.box(x+(i+.5)*w/n,-4,z+(j+.5)*d/m,w/n-(tile?8:2),8,d/m-(tile?8:2),tile?tone:timber[(i*5+c.id)%6]);
  }
 }
 if(t==='s'){
  const side=d<w,length=max(w,d),width=min(w,d);
  s.at(mx,0,mz,side?PI/2:0,()=>{
   for(let i=0;i<10;i++){
    const h=80*(i+1),q=(4.5-i)*length/10;
    s.box(0,h/2,q,width-160,h,length/10,'cream');
    s.box(0,h,q,width-136,34,length/10,'wood');
    s.box(0,h+16,q+length/20-15,width-140,8,20,'walnut');
   }
  });
 }
}
function boundaries(s,e,cutaway){
 if(e.flow)return;
 const {p,a,b,l,r,cut}=e, outside=!b;
 const cross=[a.z,a.x1,a.z1,a.x][p], terrace=(a.t==='t'&&(!b||b.t==='t'))||e.voidEdge&&('rs'.includes(a.t)||'rs'.includes(b.t));
 const width=outside?166:117;
 const height=cutaway?110:terrace?592:outside?1100:915;
 const box=(from,to,y,h,d,material)=>{
  if(to<=from||d<=0||h<=0)return;
  const m=(to+from)*.5;
  if(p%2)s.box(cross,y,m,d,h,to-from,material);
  else s.box(m,y,cross,to-from,h,d,material);
 };
 function wall(lo,hi){
  if(hi<=lo)return;
  const end=width*.49;
  if(terrace&&!cutaway){
   box(lo-end,hi+end,50,100,118,stone);
   const n=ceil((hi-lo)/480);
   for(let j=0;j<=n;j++){
    const q=lo+(hi-lo)*j/n;box(q-15,q+15,320,562,38,frame);
   }
   box(lo-end,hi+end,605,48,62,frame);
   return;
  }
  box(lo-end,hi+end,height/2-40,height+80,width,outside?'#dcd3c4':'#f4ecdd');
  box(lo-end,hi+end,22,70,width+16,trim);
  box(lo-end,hi+end,height+14,28,width+9,outside?'#5d564b':'#796e5f');
 }
 if(cut){
  const [u,v]=cut;
  wall(l,u);wall(v,r);
  box(u,v,5,13,width+22,e.entry?'wood':'#cbb699');
  for(const q of cut)box(q-31,q+31,height*.5,height+38,width+20,e.entry?'walnut':'wood');
  if(e.entry){
   const sign=p===2||p===1?1:-1;
   const q=cross-sign*395;
   if(p%2)s.box(q,12,(u+v)*.5,458,17,(v-u)*.76,'#8b7960');
   else s.box((u+v)*.5,12,q,(v-u)*.76,17,458,'#8b7960');
  }
  return;
 }
 const window=!cutaway&&outside&&r-l>1410&&'bkncir'.includes(a.t)&&a.back!==p&&
  !a.pieces.some(q=>q.p===p&&'WKHT'.includes(q.type));
 if(!window){wall(l,r);return}
 const q=(l+r)*.5,len=min((r-l)*.61,2570);
 const u=q-len/2,v=q+len/2;
 wall(l,u);wall(v,r);
 box(u,v,167,382,width,stone);box(u,v,366,44,width+64,'#f5eee1');
 box(u,v,691,603,42,'#a1babc');
 for(const y of [408,1010])box(u,v,y,48,86,frame);
 for(const m of [u+38,q,v-38])box(m-20,m+20,712,630,72,frame);
}
export function house(s,f,cutaway){
 const plan=goldenLayouts[f.id]||makonLayouts[f.id]||layouts[f.id];
 if(plan)return residence(s,plan.levels,cutaway);
 const {cells,edges,levels}=arrange(f);
 const move=(c,fn)=>s.at(c.tx||0,0,c.tz||0,0,fn);
 for(const c of cells)if(c.t!=='v')move(c,()=>floor(s,c));
 for(const e of edges)move(e.a,()=>boundaries(s,e,cutaway));
 for(const c of cells)move(c,()=>{
  for(const item of c.pieces){
   const {cx,cz,p,w,d,type}=item;
   s.at(cx,1,cz,-p*PI/2,()=>miniature(s,type,w,d));
  }
 });
 s.yaw=levels>1?.115:.265;s.pitch=levels>1?1.135:1.045;
}

// These plans have independent floor, wall and window outlines. Preserve their
// openings and keep a common scale for the two levels of a duplex.
function residence(s,levels,cutaway){
 const {box,at}=s;
 let offset=0;
 for(const level of levels){
  at(offset,0,0,0,()=>{
   for(const [x,z,x1,z1] of level.floor)floor(s,{x,z,x1,z1,t:'r',id:Math.floor(x/255)});
   for(const [x,z,r,b] of level.walls){
    const cx=(x+r)/2,cz=(z+b)/2,w=r-x,d=b-z,h=cutaway?95:910;
    box(cx,h/2,cz,w,h,d,'#f0e9dc');
    box(cx,32,cz,w+8,64,d+8,trim);
    box(cx,h+13,cz,w+6,26,d+6,'#776b60');
   }
   for(const [x,z,r,b] of level.windows){
    const w=r-x,d=b-z,run=max(w,d),depth=min(w,d);
    at((x+r)/2,0,(z+b)/2,w<d?PI/2:0,()=>{
     box(0,37,0,run,74,depth,frame);
     if(cutaway)return;
     box(0,488,0,run,812,min(50,depth),'#accbcd');
     box(0,894,0,run,48,depth,frame);
     const n=ceil(run/1100);
     for(let i=0;i<=n;i++)box((run-40)*(i/n-.5),485,0,40,826,depth,frame);
    });
   }
   for(const [x,z,r,b] of level.green){
    const w=r-x,d=b-z;
    box((x+r)/2,169,(z+b)/2,w,338,d,'stone');
    box((x+r)/2,347,(z+b)/2,w-45,24,d-45,'#688256');
    const n=ceil(max(w,d)/360),radius=min(w,d,max(w,d)/n)*.43;
    for(let k=0;k<n;k++){
     const t=(k+.5)/n;
     s.cyl(x+w*(w>d?t:.5),395,z+d*(w>d?.5:t),radius,120+35*(k%3),k%2?'leaf':'#819463',radius*.67,8);
    }
   }
   for(const [type,l,t,r,b,p] of level.items){
    const w=p%2?b-t:r-l,d=p%2?r-l:b-t;
    at((l+r)/2,1,(t+b)/2,-p*PI/2,()=>{
     if(type==='J'){
      const run=max(w,d),a=min(w,d)/2,step=run/10;
      at(0,0,0,w>d?PI/2:0,()=>{
       box(0,225,-run*.4,2*a,450,4*step,'oak');
       for(let i=0;i<8;i++)for(const j of [-1,1]){
        const z=run*.5-step*(i+.5),h=450+j*(8-i)*52;
        box(j*a/2,h/2,z,a-14,h,step,'cream');
        box(j*a/2,h,z,a-10,24,step-8,'oak');
       }
      });
     }else if(type==='pool'){
      box(0,190,0,w,380,d,'stone');
      box(0,383,0,w-188,18,d-188,'#488d99');
      const n=ceil(d/320);
      for(let i=0;i<n;i++)box(0,395,(d-206)*((i+.5)/n-.5),w-204,12,(d-206)/n-6,i%2?'#83c1c2':'#88c6cb');
     }else if(type==='sun'){
      box(0,146,0,w-144,292,d-144,'walnut');
      box(0,310,0,w,60,d,'oak');
      box(0,387,d*.16,w-34,94,d*.66,'linen',12);
      s.tilt(0,490,-d*.325,.38,0,0,()=>box(0,0,0,w-34,104,d*.33,'linen',12));
      box(0,442,d*.25,w-32,22,d*.2,'accent');
     }else miniature(s,type,w,d);
    });
   }
  });
  offset+=level.w+1150;
 }
 s.yaw=levels.length>1?.10:.205;
 s.pitch=levels.length>1?1.17:1.09;
}
