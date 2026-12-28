// GIOMETRIE. Meshes in millimetres. Furniture is independent of any assumed room shell.
const {sin,cos,abs,PI,max,min,hypot}=Math;
const unit=(x,y,z)=>{const l=hypot(x,y,z)||1;return [x/l,y/l,z/l]};
const I=[1,0,0,0,1,0,0,0,1];
const mul=(a,b)=>a.map((_,i)=>{const p=i-i%3,c=i%3;return a[p]*b[c]+a[p+1]*b[c+3]+a[p+2]*b[c+6]});
const rot=(x,y,z)=>mul([cos(z),-sin(z),0,sin(z),cos(z),0,0,0,1],mul([cos(y),0,sin(y),0,1,0,-sin(y),0,cos(y)],[1,0,0,0,cos(x),-sin(x),0,sin(x),cos(x)]));
export function geometry(open=false){
 let m=I,ox=0,oy=0,oz=0;
 const xyz=[],norm=[],indices=[],ids=[],mats=['floor'];
 const s={open,yaw:.44,pitch:.32,box,ball,cyl,rod,at,tilt,plant,books,finish};
 function tilt(x,y,z,rx,ry,rz,fn){
  const prev=m,px=ox,py=oy,pz=oz;
  ox+=m[0]*x+m[1]*y+m[2]*z;oy+=m[3]*x+m[4]*y+m[5]*z;oz+=m[6]*x+m[7]*y+m[8]*z;
  m=mul(m,rot(rx,ry,rz));fn();m=prev;ox=px;oy=py;oz=pz;
 }
 function at(x,y,z,ry,fn){tilt(x,y,z,0,ry,0,fn)}
 function mat(v){const j=mats.indexOf(v);return j<0?mats.push(v)-1:j}
 function pt(x,y,z,a,b,c){
  const i=xyz.length/3;
  xyz.push(ox+m[0]*x+m[1]*y+m[2]*z,oy+m[3]*x+m[4]*y+m[5]*z,oz+m[6]*x+m[7]*y+m[8]*z);
  norm.push(m[0]*a+m[1]*b+m[2]*c,m[3]*a+m[4]*b+m[5]*c,m[6]*a+m[7]*b+m[8]*c);return i;
 }
 function tri(id,a,b,c){indices.push(a,b,c);ids.push(id)}
 function quad(id,a,b,c,d){tri(id,a,b,c);tri(id,a,c,d)}
 function box(x,y,z,w,h,d,material,r=0){
  if(!(w>0&&h>0&&d>0))return;
  const id=mat(material),half=[w/2,h/2,d/2],p=[0,0,0],nn=[0,0,0];
  // Project the six grids onto a rounded rectangular solid. The edge samples share normals.
  r=min(...half,r);if(r<2)r=0;
  const runs=half.map(v=>!r?[-v,v]:r<14?[-v,-v+r,v-r,v]:[-v,-v+.41*r,-v+r,v-r,v-.41*r,v]);
  for(let k=0;k<3;k++)for(const sign of [-1,1]){
   const u=(k+1)%3,v=(k+2)%3;
   const step=runs[u].length;
   for(let j=0;j<runs[v].length;j++)for(let i=0;i<step;i++){
    p[k]=sign*half[k];p[u]=runs[u][i];p[v]=runs[v][j];
    let len=0;
    for(let a=0;a<3;a++){const q=half[a]-r,b=p[a];nn[a]=r?b-min(q,max(-q,b)):k===a?sign:0;len+=nn[a]*nn[a]}
    const inv=1/Math.sqrt(len),dr=r?inv*r-1:0;
    const b=pt(x+p[0]+nn[0]*dr,y+p[1]+nn[1]*dr,z+p[2]+nn[2]*dr,nn[0]*inv,nn[1]*inv,nn[2]*inv);
    if(i&&j)quad(id,b-step-1,b-step,b,b-1);
   }
  }
 }
 function ball(x,y,z,rx,ry,rz,material){
  const id=mat(material),n=max(rx,ry,rz)>80?20:12,steps=n/2;
  for(let j=0;j<=steps;j++){
   const phi=PI*(j/steps-.5),b=sin(phi),l=cos(phi);
   for(let i=0;i<=n;i++){
    const t=2*PI*i/n,a=cos(t)*l,c=sin(t)*l;
    const p=pt(x+rx*a,y+ry*b,z+rz*c,...unit(a/rx,b/ry,c/rz));
    if(j&&i)quad(id,p-n-2,p-n-1,p,p-1);
   }
  }
 }
 function cyl(x,y,z,r,h,material,top=r,n=20){
  const id=mat(material);
  n=max(6,Math.round(n));const b=pt(x,y-h/2,z,0,-1,0),t=pt(x,y+h/2,z,0,1,0);
  const slope=(r-top)/h,inv=1/hypot(1,slope);
  for(let i=0;i<=n;i++){
   const q=2*PI*i/n,a=cos(q),c=sin(q);
   const v=pt(x+r*a,y-h/2,z+r*c,a*inv,slope*inv,c*inv);
   pt(x+top*a,y+h/2,z+top*c,a*inv,slope*inv,c*inv);
   pt(x+r*a,y-h/2,z+r*c,0,-1,0);pt(x+top*a,y+h/2,z+top*c,0,1,0);
   if(i){quad(id,v-4,v-3,v+1,v);tri(id,b,v-2,v+2);tri(id,t,v-1,v+3)}
  }
 }
 function rod(a,b,r,material){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=hypot(dx,dy,dz);
  if(!l)return;
  tilt(a[0]+dx/2,a[1]+dy/2,a[2]+dz/2,Math.acos(dy/l),Math.atan2(dx,dz),0,()=>cyl(0,0,0,r,l,material,r,10));
 }
 function plant(x,y,z,H){
  const h=H*.31,r=H*.158;
  cyl(x,y+h*.49,z,r*.7,h,'ceramic',r);cyl(x,y+h,z,r*.89,5,'#453228');
  for(let i=0;i<9;i++){
   const a=i*2.4,len=H*(.39+i%4*.07),pitch=.34+i*.101;
   at(x,y+h,z,a,()=>{
    rod([0,0,0],[0,len*cos(pitch)*.62,len*sin(pitch)*.62],H*.006,'leaf');
    tilt(0,len*cos(pitch)*.85,len*sin(pitch)*.85,pitch,0,0,()=>ball(0,0,0,H*.08,len*.43,H*.026,['leaf','#718051','#496044','#85915b'][i%4]));
   })
  }
 }
 function books(x,y,z,w,h){
  const n=min(11,max(2,Math.round(w/40))),b=w/n;
  for(let i=0;i<n;i++){
   const l=h*(1-(i*7%5)*.058),xx=x-w/2+(i+.5)*b,d=h*.6;
   box(xx,y+l/2,z,b-1,l,d,['#504b47','cream','accent','oak','#8e593c','linen'][i%6],2);
   box(xx,y+l*.8,z+d/2,b*.7,5,2,'#e7d3b2');
  }
 }
 function finish(){
  if(!xyz.length||!xyz.every(Number.isFinite)||!norm.every(Number.isFinite))throw Error('Invalid furniture mesh');
  return {pos:new Float32Array(xyz),norm:new Float32Array(norm),ids:new Uint16Array(ids),indices:new Uint32Array(indices),mats,yaw:s.yaw,pitch:s.pitch};
 }
 return s;
}
