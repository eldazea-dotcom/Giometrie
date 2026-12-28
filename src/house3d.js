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

