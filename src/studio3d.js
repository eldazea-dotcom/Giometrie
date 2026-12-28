// Orthographic product renderer. Depth and normals are computed in world space.
// Works in browsers without a GPU or a WebGL context. No external textures or requests.
import {house} from './house3d.js';
import {geometry} from './geometry3d.js';
import {kitchen} from './kitchen3d.js';
import {storage} from './storage3d.js';
import {sleep} from './sleep3d.js';
const {sin,cos,min,max,abs,floor,sqrt,PI}=Math;
const clamp=x=>min(1,max(0,x));
const colours={
 oak:'#d5aa79',walnut:'#70432e',stone:'#e8e0d6',cream:'#f2ebdf',paint:'#ece4d7',
 wood:'#b38255',accent:'#667f70',fabric:'#a6a99e',linen:'#f6f1e8',ceramic:'#e5ded2',
 brass:'#c69958',metal:'#393634',screen:'#202931',mirror:'#c6cccc',glass:'#4f5553',
 white:'#fdfaf4',leaf:'#36593f',light:'#ffdf93',floor:'#f5f0e8'
};
const finishes=[
 {},
 {wood:'#cb9e6b',oak:'#e5c291',paint:'#f7f3eb',fabric:'#b6a38b',accent:'#987455',cream:'#f1e7d8',walnut:'#986441'},
 {wood:'#895a40',oak:'#b58964',paint:'#d4c7b3',fabric:'#a99287',accent:'#704734',cream:'#e5d5c0',walnut:'#5a3827'},
 {wood:'#ba8b5d',paint:'#738578',cream:'#e7e5d6',accent:'#395848',fabric:'#97aa98',walnut:'#78503b'},
 {wood:'#996e51',paint:'#44494c',cream:'#b6afa6',accent:'#34424c',fabric:'#82939d',stone:'#c9c5bd',metal:'#302c29'}
];
const types={wood:1,oak:1,walnut:1,stone:2,fabric:3,linen:3,brass:4,metal:4,screen:5,mirror:6,glass:5,light:7};
function materials(mats,pick){
 const p={...colours,...finishes[pick]};
 return mats.map(k=>{
  const hex=p[k]||k;
  if(!/^#[\da-f]{6}$/i.test(hex))throw Error('Unknown finish '+String(k));
  const v=parseInt(hex.slice(1),16);
  return [v>>16,v>>8&255,v&255,types[k]||0];
 });
}
function projection(g,w,h,yaw,pitch,zoom,shadow=false,panX=0,panY=0){
 const c=cos(yaw),s=sin(yaw),b=sin(pitch),t=cos(pitch);
 const a=g.pos,p=new Float32Array(a.length);
 let lo=Infinity,hi=-Infinity,top=Infinity,bottom=-Infinity;
 for(let i=0;i<a.length;i+=3){
  const x=a[i],y=a[i+1],z=a[i+2],ground=x*s+z*c;
  const u=x*c-z*s,v=b*ground-t*y;
  p[i]=u;p[i+1]=v;p[i+2]=ground*t+b*y;
  lo=min(lo,u);hi=max(hi,u);top=min(top,v);bottom=max(bottom,v);
 }
 const k=min(w/(hi-lo),h/(bottom-top))*(shadow?.94:g.apartment?.93:.871)*zoom;
 const ox=w*(.5+panX)-k*(lo+hi)*.5,oy=h*((shadow?.5:.485)+panY)-k*(top+bottom)*.5;
 for(let i=0;i<p.length;i+=3){p[i]=ox+p[i]*k;p[i+1]=oy+p[i+1]*k}
 return {p,c,s,b,t,k,ox,oy,w,h};
}
function surfaces(g,cam,onlyDepth=false){
 const {p,w,h,c,s,t,b}=cam,depth=new Float32Array(w*h).fill(-1e7);
 const n=onlyDepth?null:new Float32Array(w*h*3),tag=onlyDepth?null:new Uint16Array(w*h);
 const {indices:ix,norm:ns,ids}=g;
 const vx=s*t,vy=b,vz=c*t;
 for(let j=0;j<ix.length;j+=3){
  const i=ix[j]*3,u=ix[j+1]*3,v=ix[j+2]*3;
  if((ns[i]+ns[u]+ns[v])*vx+(ns[i+1]+ns[u+1]+ns[v+1])*vy+(ns[i+2]+ns[u+2]+ns[v+2])*vz<=0)continue;
  const x=p[i],y=p[i+1],z=p[i+2],x1=p[u],x2=p[v],y1=p[u+1],y2=p[v+1];
  const left=max(0,Math.ceil(min(x,x1,x2))),right=min(w-1,floor(max(x,x1,x2)));
  const low=max(0,Math.ceil(min(y,y1,y2))),high=min(h-1,floor(max(y,y1,y2)));
  if(right<left||high<low)continue;
  const area=(x1-x)*(y2-y)-(x2-x)*(y1-y);
  if(abs(area)<1e-7)continue;
  const ax=(y2-y)/area,ay=(x-x2)/area,bx=(y-y1)/area,by=(x1-x)/area;
  const dz1=p[u+2]-z,dz2=p[v+2]-z,mid=ids[j/3];
  for(let yy=low;yy<=high;yy++){
   let a=ax*(left-x)+ay*(yy-y),d=bx*(left-x)+by*(yy-y);
   for(let xx=left,pix=yy*w+left;xx<=right;xx++,pix++,a+=ax,d+=bx){
    if(a<-.00001||d<-.00001||a+d>1.00001)continue;
    const zz=z+dz1*a+dz2*d;
    if(zz<depth[pix])continue;
    depth[pix]=zz;
    if(onlyDepth)continue;
    tag[pix]=mid;
    const q=pix*3,e=1-a-d;
    n[q]=ns[i]*e+ns[u]*a+ns[v]*d;
    n[q+1]=ns[i+1]*e+ns[u+1]*a+ns[v+1]*d;
    n[q+2]=ns[i+2]*e+ns[u+2]*a+ns[v+2]*d;
   }
  }
 }
 return {depth,n,tag};
}
function map(g,yaw,pitch,size){
 const cam=projection(g,size,size,yaw,pitch,1,true);
 const {depth}=surfaces(g,cam,true);
 cam.p=null;
 return {...cam,depth};
}
export function buildModel(f,z,open=false){
 const s=geometry(open);
 if(z===-1)house(s,f,open);else if(!z)kitchen(s,f);
 else if(z===1||z>=5)sleep(s,f,z);
 else storage(s,f,z);
 const g=s.finish();
 g.apartment=z===-1;
 g.sun=map(g,g.yaw-.95,.97,768);
 return g;
}
const samples=new Float32Array(4096);
let seed=328;
for(let i=0;i<samples.length;i++){seed=1664525*seed+1013904223>>>0;samples[i]=seed/4294967296-.5}
const circ=Array.from({length:24},(_,j)=>[cos(j*2.4)*sqrt((j+.5)/24),sin(j*2.4)*sqrt((j+.5)/24)]);
function noise(x,y){
 const a=floor(x),b=floor(y),left=(b&63)<<6,right=((b+1)&63)<<6,i=a&63,j=(a+1)&63;
 const f=x-a,t=y-b;
 return (1-t)*(samples[left+i]*(1-f)+samples[left+j]*f)+t*(samples[right+i]*(1-f)+samples[right+j]*f);
}
// Wider penumbra on the studio floor, sharper contact at the joinery.
function shade(s,x,y,z,ground,fast,hash,nl){
 const a=x*s.s+z*s.c,w=s.w,x0=s.ox+(x*s.c-z*s.s)*s.k,y0=s.oy+(a*s.b-y*s.t)*s.k;
 const d=a*s.t+y*s.b;
 if(x0<-80||x0>w+80||y0<-80||y0>w+80)return 0;
 const radius=ground?max(4,108*s.k):max(1.5,22*s.k);
 const count=fast?4:ground?20:10;
 let sum=0;
 const slope=min(2.4,Math.sqrt(max(0,1-nl*nl))/max(nl,.1));
 const cx=samples[hash]*.62,cy=samples[(hash+252)&4095]*.62;
 for(let i=0;i<count;i++){
  const q=circ[(i*5+hash)%24];
  const u=floor(x0+radius*(q[0]+cx)+.5),v=floor(y0+radius*(q[1]+cy)+.5);
  if(u>=0&&v>=0&&u<w&&v<w){
   const offset=s.depth[v*w+u]-d;
   if(offset>(ground?4:2+slope*(radius+1)/s.k))sum+=ground?min(1,offset/145):1;
  }
 }
 return sum/count;
}
function ambientTaps(w,k){
 const taps=[];
 for(let j=0;j<8;j++){
  const row=[];
  for(let i=0;i<16;i++){
   const len=5+206*((i+.4)/16)**2;
   const a=i*2.4+j*PI/4;
   const dx=Math.round(cos(a)*max(2,len*k)),dy=Math.round(sin(a)*max(2,len*k));
   row.push([dx+dy*w,dx/k,dy/k,(dx*dx+dy*dy)/(k*k)]);
  }taps.push(row);
 }
 return taps;
}
function ambient(depth,taps,index,z,nx,ny,nz){
 let ao=0;
 for(let i=0;i<taps.length;i++){
  const u=taps[i],v=depth[index+u[0]]-z;
  if(!(v>-390&&v<390))continue;
  const len2=u[3]+v*v;
  if(len2>=152100)continue;
  const dot=nx*u[1]+ny*u[2]+nz*v;
  if(dot>1)ao+=max(0,dot/sqrt(len2)-.09)*(1-len2/152100);
 }
 return min(.46,ao*.061);
}
export function pixels(g,w,h,cam={},fast=false){
 const {yaw=g.yaw,pitch=g.pitch,zoom=1,finish=0,panX=0,panY=0}=cam;
 const view=projection(g,w,h,yaw,pitch,zoom,false,panX,panY);
 const {k,ox,oy,c,s,t,b}=view;
 const {depth,n,tag}=surfaces(g,view),sun=g.sun;
 const rgb=new Uint8ClampedArray(w*h*4),pal=materials(g.mats,finish);
 const taps=ambientTaps(w,k),lx=sun.s*sun.t,ly=sun.b,lz=sun.c*sun.t;
 const hx=lx+s*t,hy=ly+b,hz=lz+c*t,inv=1/Math.hypot(hx,hy,hz);
 const groundB=max(.03,b);
 for(let j=0,i=0;j<h;j++){
  const v=(j-oy)/k;
  for(let a=0;a<w;a++,i++){
   const u=(a-ox)/k,p=i*4;
   let z=depth[i],r,gr,bl;
   const hash=(a*3907+j*2387+(a*j*31))&4095;
   const random=samples[hash];
   if(tag[i]===0){
    const d=v/groundB,wx=u*c+d*s,wz=d*c-u*s;
    const shadow=shade(sun,wx,0,wz,true,fast,hash,ly);
    const shadeFloor=shadow*(.21+.065*ly);
    const ao=fast?0:ambient(depth,taps[hash%8],i,d*t,0,-t,b);
    const q=1-shadeFloor-ao*.92;
    const tone=(a/w-.34)**2+(j/h-.35)**2;
    const light=1.017-tone*.059+random*.008;
    r=246*q*light;gr=242*q*light;bl=235*q*light;
   }else{
    const q=i*3,mat=pal[tag[i]],kind=mat[3];
    let nx=n[q],ny=n[q+1],nz=n[q+2];
    const length=1/sqrt(nx*nx+ny*ny+nz*nz||1);
    nx*=length;ny*=length;nz*=length;
    const nd=nx*s+nz*c,nu=nx*c-nz*s,nv=nd*b-ny*t,ne=max(0,nd*t+ny*b);
    const d=v*b+z*t,wx=u*c+d*s,wy=-v*t+b*z,wz=-u*s+d*c;
    const nl=nx*lx+ny*ly+nz*lz;
    const shadow=nl<.01?0:shade(sun,wx,wy,wz,false,fast,hash,nl);
    const ao=fast?0:ambient(depth,taps[hash%8],i,z,nu,nv,ne);
    let light=.738+.128*ny+.132*ne+.324*max(0,nl)*(1-.91*shadow)+.063*min(1,wy/2000);
    const ref=max(0,(nx*hx+ny*hy+nz*hz)*inv);
    const rim=(1-ne)**3;
    let spec=(ref**22*23*(1-shadow)+rim*8);
    if(!fast){
     const x=abs(nx)>.69?wz:wx, y=abs(ny)>.69?wz:wy;
     if(kind===1){
      const u=x+8*noise(x*.0021,y*.0013)+1.5*sin(.003*y+.05*x);
      light+=.16*noise(u*.022,y*.00084)+.127*noise(u*.133,y*.003)
       +.049*noise(u*.31,y*.01)+.025*random;
     }else if(kind===2){
      const vein=x+.6*y+160*noise(.002*x,.002*y)+33*noise(.016*x,.016*y);
      light+=.06*noise(.004*x,.004*y)-.084*max(0,1-abs(sin(vein*.007))/.08)+.02*random;
     }else if(kind===3){
      light+=random*.091+.035*noise(x*.043,y*.034);
      spec+=28*rim;
     }else light+=random*.009;
    }
    if(kind===4)spec+=66*rim+145*ref**20+17*max(0,sin(nu*10+ny*8));
    if(kind===5||kind===6){
     const bands=sin(.003*(wx*.61+wy+wz*.48)+ne*4);
     light=(kind===6?.89:.75)+.11*bands+.15*ny;
     spec+=kind===6?26*rim+22*max(0,bands):15+20*rim+8*max(0,bands);
    }
    light*=1-ao;
    if(g.apartment)light*=ny>.75?.834:.94;
    const fade=kind===7?1:light;
    r=mat[0]*fade+spec;gr=mat[1]*fade+spec;bl=mat[2]*fade+spec*.96;
    if(kind===7){r=255;gr=232;bl=170}
    if(!fast&&kind!==7){
     const warm=clamp(nl)*.023*(1-shadow);
     r*=1+warm;bl*=1-warm*.6;
    }
   }
   rgb[p]=r;rgb[p+1]=gr;rgb[p+2]=bl;rgb[p+3]=255;
  }
 }
 return rgb;
}

export function renderer(){
 let g,modelKey;
 return function render({key,frame,data,z,open,cam,width,height,fast}){
  if(key!==modelKey){g=buildModel(data,z,open);modelKey=key}
  const view=z===-1&&cam.top?{...cam,yaw:0,pitch:Math.PI/2}:{...cam,yaw:g.yaw+cam.turn,pitch:min(1.53,max(.055,g.pitch+cam.tilt))};
  return {key,frame,width,height,fast,rgba:pixels(g,width,height,view,fast)};
 };
}
