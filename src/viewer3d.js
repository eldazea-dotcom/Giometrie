import {renderer} from './studio3d.js';
// Keep the 3D scene independent from the room photography, plan, and original dimensioned drawings.
const css=`
.v3 .v3-plan-view,.v3 .v3-walls{font-size:.86rem;font-weight:600;line-height:1.2;padding:.42rem .66rem}
.v3 .v3-plan-view[aria-pressed=true],.v3 .v3-walls[aria-pressed=true]{background:#e8dbc9;color:#54351c;border-color:#baa385}
.v3 button.v3-pan{min-width:36px}
.v3 .v3-pan[aria-pressed=true]{background:#e8dbc9;border-color:#baa385}
.v3[data-whole=true] .v3-stage{aspect-ratio:1.32}
.v3[data-whole=true] .v3-label{min-width:125px}
.v3-full .v3[data-whole=true] .v3-stage{aspect-ratio:auto}
@media(max-width:650px){
 .v3[data-whole=true] .v3-label{flex:1 0 74%;order:0}
 .v3[data-whole=true] .v3-head button:not(.v3-plan-view):not(.v3-walls){order:1}
 .v3[data-whole=true] .v3-plan-view,.v3[data-whole=true] .v3-walls{order:2;flex-grow:1}
 .v3[data-whole=true] .v3-stage{aspect-ratio:1.04}
 .v3-full .v3[data-whole=true] .v3-stage{height:clamp(214px,calc(94dvh - 284px),117vw);aspect-ratio:auto}
 .v3[data-whole=true] .v3-nav{justify-content:center}
 .v3[data-whole=true] .v3-nav span{min-width:90%;text-align:center;line-height:1.1}
}
@media(max-height:515px) and (orientation:landscape){
 .v3[data-whole=true] .v3-head{flex-wrap:nowrap}
 .v3[data-whole=true] .v3-label{flex:1 1 auto;min-width:0;font-size:.8rem}
 .v3[data-whole=true] .v3-head button{font-size:.75rem;padding:.28rem}
 .v3-full .v3[data-whole=true] .v3-stage{height:calc(95dvh - 70px)}
 .v3-full .v3[data-whole=true] .v3-row{flex-wrap:wrap;justify-content:center}
}

.v3{background:#faf8f4;color:#453b30;width:100%;border-radius:9px;border:1px solid #e1dace;overflow:hidden;text-align:left;--ink3:#463629}
.v3-head,.v3-nav,.v3-options,.v3-row{display:flex;align-items:center;gap:.52rem;flex-wrap:wrap}
.v3-head{justify-content:space-between;background:#faf8f4;padding:.55rem .78rem .5rem;min-height:3.28rem}
.v3-label{font-size:.96rem;font-weight:650;line-height:1.28;flex:1;min-width:0}
.v3 button{border:1px solid #dfd6c9;border-radius:7px;background:#fff;min-width:36px;min-height:36px;padding:0 .45rem;color:#513723;touch-action:manipulation}
.v3 button:hover{background:#f7efe4}
.v3 button:focus-visible,.v3 canvas:focus-visible{outline-offset:-3px;outline:2px solid #785232}
.v3 button:disabled{opacity:.36;cursor:default}
.v3 button svg{width:1.1rem;height:1.1rem;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.v3 button.v3-inside{background:#5e4430;font-size:.87rem;color:white;padding:.45rem .65rem;line-height:1.18}
.v3-stage{width:100%;aspect-ratio:1.36;position:relative;background:#f5f1eb;overflow:hidden}
.v3-stage canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline:none;user-select:none;-webkit-user-select:none}
.v3-stage canvas:active{cursor:grabbing}
.v3-loading{position:absolute;inset:0;display:grid;place-items:center;font-size:.9rem;color:#796956;pointer-events:none}
.v3-nav{background:#f6f2eb;justify-content:space-between;gap:.38rem;padding:.42rem .72rem .56rem;border-bottom:1px solid #e7dfd3}
.v3-nav span{font-size:.85rem;line-height:1.35;color:#695943;flex:1;min-width:100px}
.v3-row{gap:.3rem;flex-wrap:nowrap}
.v3-options{gap:.5rem;padding:.7rem .78rem;justify-content:space-between;background:#fff}
.v3-options strong{font-size:.93rem;font-weight:600;line-height:1.3}
.v3 button.v3-tone{padding:0;border:0;background:none;border-radius:50%;min-width:34px;min-height:34px;box-shadow:inset 0 0 0 1px #e8e2d9}
.v3-tone span{display:block;background:var(--tone);width:26px;height:26px;border-radius:50%;box-shadow:inset 0 0 0 1px #2b1b121a}
.v3 button.v3-tone[aria-pressed=true]{box-shadow:inset 0 0 0 2px #845732}
.v3-size{padding:.63rem .82rem;border-top:1px solid #ede6db;display:flex;gap:.53rem;justify-content:space-between;align-items:center;font-size:.87rem;line-height:1.35}
.v3-size strong{font-size:1rem;color:#71492a;white-space:nowrap}
.v3-full[open]{display:flex;padding:0;width:min(1170px,97vw);max-width:97vw;max-height:97dvh;border-radius:12px;margin:auto}
.v3-full .v3{border:0;display:flex;flex-direction:column;max-height:97dvh;overflow:auto}
.v3-full .v3-stage{height:min(68dvh,73vw);min-height:165px;aspect-ratio:auto;flex:1 0 auto}
.v3-full .v3-head,.v3-full .v3-nav,.v3-full .v3-options{padding-left:1rem;padding-right:1rem}
.v3-full .v3-head{position:sticky;top:0;z-index:2}
.v3-full .v3-options,.v3-full .v3-nav{justify-content:center;gap:1.35rem}
.v3-full .v3-nav span{flex:none}
.v3-full .v3-stage{height:clamp(165px,calc(95dvh - 223px),86vw)}
.v3-full .v3-size{justify-content:center;gap:1rem}
@media(max-width:550px){
 .v3-head,.v3-options,.v3-nav,.v3-size{padding:.48rem .54rem}
 .v3-stage{aspect-ratio:1.08}
 .v3-label{font-size:.88rem}.v3-options strong{font-size:.84rem}
 .v3-row{gap:.18rem}
 .v3-nav span{font-size:.78rem;min-width:78px}
 .v3-nav button{min-height:36px;min-width:34px;padding:.23rem}
 .v3-full .v3-options,.v3-full .v3-nav{gap:.65rem;padding:.48rem .55rem}
 .v3-full .v3-nav span{flex:1}
 .v3-full .v3-stage{height:clamp(240px,calc(95dvh - 240px),120vw)}
}
@media(max-height:515px) and (orientation:landscape){
 .v3-full .v3{display:grid;grid-template-columns:minmax(0,1fr) 205px;grid-template-rows:auto 1fr 1fr}
 .v3-full .v3-head{grid-column:1/-1}
 .v3-full .v3-stage{grid-column:1;grid-row:2/4;height:calc(96dvh - 58px)}
 .v3-full .v3-size{display:none}
 .v3-full .v3-nav,.v3-full .v3-options{gap:.4rem;align-content:center;padding:.32rem}
 .v3-full .v3-nav span{text-align:center;font-size:.77rem}
 .v3-full .v3-row{gap:.15rem}
}
`;
const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>';
const glyph={
 pan:'M12 2v20m-3-3 3 3 3-3M9 5l3-3 3 3M2 12h20M5 9l-3 3 3 3m14-6 3 3-3 3',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',reset:'M3 4v6h6 M3.5 10a8.6 8.6 0 1 1 2.4 8',
 left:'M8 6 3 11 8 16 M3 11c1-8 18-6 18 1 0 4-4 6-10 6',
 right:'M16 6 21 11 16 16 M21 11C20 3 3 5 3 12c0 4 4 6 10 6',
 expand:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',close:'M5 5l14 14M19 5 5 19'
};
function node(tag,cl,text){
 const el=document.createElement(tag);if(cl)el.className=cl;if(text)el.textContent=text;return el;
}
const finishes=[
 ['Tabiiy eman','Натуральный дуб','linear-gradient(120deg,#e5c497,#b08055)'],
 ['Oç eman','Светлый дуб','linear-gradient(120deg,#f3e4cd,#daba8c)'],
 ['Yonğoq','Орех','linear-gradient(120deg,#9e7259,#623c28)'],
 ['Zaytun','Оливковый','linear-gradient(120deg,#9aa696,#506656)'],
 ['Grafit','Графит','linear-gradient(120deg,#62676b,#2b3035)']
];
const dataFields='dims dineElsewhere extraPieces horizontal id kitchenRight kitchenShape longAcross overhead roundTable sharedRun sofa span suite swapFixtures upperCorner'.split(' ');
export function viewer3d({L,showDialog,signal,host,onError}){
 const root=node('div','v3'),head=node('div','v3-head'),label=node('div','v3-label'),slot=node('div'),dlg=node('dialog','v3-full');
 const stage=node('div','v3-stage'),canvas=node('canvas'),loading=node('span','v3-loading');
 const nav=node('div','v3-nav'),hint=node('span'),controls=node('div','v3-row');
 const options=node('div','v3-options'),tone=node('strong'),row=node('div','v3-row'),size=node('div','v3-size');
 const ctx=canvas.getContext('2d',{alpha:false});
 const pointers=new Map();
 let panning=false;
 const cam={top:false,turn:0,tilt:0,zoom:1,panX:0,panY:0,finish:0};
 const local=renderer();
 let data,zone,key=0,frame=0,open=false,enabled=false,started=false;
 let pending=null,inFlight=null,worker=null,bad=false,timer,deadline,seq=0,drag,touch,subject,full;
 function button(name,fn){
  const b=node('button');b.type='button';if(name)b.innerHTML=svg(glyph[name]);b.onclick=fn;return b;
 }
 function named(b,name){b.title=name;b.setAttribute('aria-label',name)}
 function send(){
  if(!enabled||bad||!pending||inFlight||signal.aborted)return;
  const message=pending;pending=null;inFlight=message;
  if(!started){
   started=true;
   try{
    worker=new Worker(new URL('./projection-worker.js',import.meta.url),{type:'module'});
    worker.onmessage=e=>{if(e.data.frame===inFlight?.frame)present(e.data)};
    worker.onerror=e=>{e.preventDefault();fallback()};
    worker.onmessageerror=fallback;
   }catch{worker=null}
  }
  if(worker){
   deadline=setTimeout(fallback,message.fast?1600:3500);
   try{worker.postMessage(message)}catch{fallback()}
   return;
  }
  try{present(local(message))}catch{bad=true;inFlight=null;onError()}
 }
 function fallback(){
  clearTimeout(deadline);
  if(!worker)return;
  worker.onmessage=worker.onmessageerror=worker.onerror=null;worker.terminate();worker=null;
  if(!pending)pending=inFlight;
  inFlight=null;send();
 }
 function paint(out){
  if(!signal.aborted&&enabled&&out.key===key&&(!pending||pending.frame===out.frame||out.fast)){
   if(canvas.width!==out.width||canvas.height!==out.height){canvas.width=out.width;canvas.height=out.height}
   ctx.putImageData(new ImageData(out.rgba,out.width,out.height),0,0);
   loading.hidden=true;canvas.style.visibility='visible';
  }
 }
 function present(out){
  clearTimeout(deadline);inFlight=null;
  paint(out);send();
 }
 function render(fast){
  if(!data||!enabled||bad||signal.aborted)return;
  const w=stage.clientWidth,h=stage.clientHeight;
  if(!w||!h)return;
  const rect=stage.getBoundingClientRect();
  if(!dlg.open&&(rect.bottom < -360||rect.top>innerHeight+360))return;
  const px=fast?min(1,430/w,365/h):min(max(devicePixelRatio||1,1.6),dlg.open?1490/w:1050/w,dlg.open?1130/h:860/h);
  const msg={key,frame:++frame,data,z:zone,open,cam:{...cam},width:max(1,Math.round(w*px)),height:max(1,Math.round(h*px)),fast};
  // Draw the first preview without waiting for a worker fetch, including on deep links.
  if(fast&&!loading.hidden){
   try{paint(local(msg));return}catch{/* try the worker below */}
  }
  pending=msg;
  send();
 }
 const {min,max}=Math;
 function request(){
  clearTimeout(timer);
  if(!seq)seq=requestAnimationFrame(()=>{seq=0;render(true)});
  timer=setTimeout(()=>{if(!pointers.size)render(false)},155);
 }
 function change(){
  key++;pending=null;
  canvas.style.visibility='hidden';loading.hidden=false;request();
 }
 function reset(){
  panning=false;Object.assign(cam,{top:false,turn:0,tilt:0,zoom:1,panX:0,panY:0});updateZoom();labels();request();
 }
 function updateZoom(){
  plus.disabled=cam.zoom>=(zone===-1?3.99:2.79);minus.disabled=cam.zoom<=.681;
  const edge=max(0,(cam.zoom-1)*.49);
  for(const a of ['panX','panY'])cam[a]=min(edge,max(-edge,cam[a]));
 }
 function scale(k){cam.zoom=max(.68,min(zone===-1?4:2.8,k));updateZoom();request()}
 function rotate(x,y=0){if(cam.top){cam.top=false;labels()}cam.turn+=x;cam.tilt=max(-.56,min(1.32,cam.tilt+y));request()}
 const plus=button('plus',()=>scale(cam.zoom*1.22)),minus=button('minus',()=>scale(cam.zoom/1.22));
 const left=button('left',()=>rotate(-Math.PI/6)),right=button('right',()=>rotate(Math.PI/6)),home=button('reset',reset);
 const top=button('',()=>{cam.top=!cam.top;panning=false;Object.assign(cam,{turn:0,tilt:0,zoom:1,panX:0,panY:0});updateZoom();labels();request()});
 top.className='v3-plan-view';
 const walls=button('',()=>{open=!open;labels();change()});walls.className='v3-walls';
 const pan=button('pan',()=>{panning=!panning;if(panning&&cam.zoom<=1.02)scale(1.48);labels()});pan.className='v3-pan';
 const inside=button('',()=>{open=!open;labels();change()});inside.className='v3-inside';
 const enlarge=button('expand',()=>{
  if(dlg.open){dlg.close();return}
  dlg.append(root);showDialog(dlg);labels();enlarge.focus({preventScroll:true});request();
 });
 dlg.addEventListener('close',()=>{
  slot.append(root);labels();request();
  if(enabled)enlarge.focus({preventScroll:true});
 });
 canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('draggable','false');
 canvas.onkeydown=e=>{
  const fn={ArrowLeft:()=>rotate(-.19),ArrowRight:()=>rotate(.19),ArrowUp:()=>rotate(0,.12),ArrowDown:()=>rotate(0,-.12),
   '+':()=>scale(cam.zoom*1.2),'=':()=>scale(cam.zoom*1.2),'-':()=>scale(cam.zoom/1.2),'0':reset,Home:reset,Enter:()=>enlarge.click()}[e.key];
  if(fn){e.preventDefault();fn()}
 };
 canvas.onwheel=e=>{if(e.ctrlKey||dlg.open){e.preventDefault();scale(cam.zoom*Math.exp(-.0015*e.deltaY))}};
 canvas.ondblclick=()=>{if(cam.zoom>1.08)reset();else scale(1.58)};
 function gesture(){
  const [a,b]=pointers.values();
  if(!b){touch=null;return}
  touch={d:max(4,Math.hypot(a.x-b.x,a.y-b.y)),x:(a.x+b.x)/2,y:(a.y+b.y)/2};
 }
 canvas.onpointerdown=e=>{
  if(e.button!==0&&e.button!==2)return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  drag=panning||e.shiftKey||e.button===2;
  gesture();
 };
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onpointermove=e=>{
  const prev=pointers.get(e.pointerId);
  if(!prev)return;
  const dx=e.clientX-prev.x,dy=e.clientY-prev.y;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const w=stage.clientWidth,h=stage.clientHeight;
  if(touch){
   const old=touch;gesture();
   cam.panX+=(touch.x-old.x)/w;cam.panY+=(touch.y-old.y)/h;
   scale(cam.zoom*touch.d/old.d);
  }else if(drag){
   cam.panX+=dx/w;cam.panY+=dy/h;updateZoom();request();
  }else rotate(-dx*4.7/w,dy*2.25/h);
 };
 canvas.onpointercancel=canvas.onpointerup=canvas.onlostpointercapture=e=>{
  if(pointers.delete(e.pointerId)){gesture();if(!pointers.size)request()}
 };
 function setTone(i){
  cam.finish=i;tone.textContent=L(finishes[i]);tone.setAttribute('aria-live','polite');
  [...row.children].forEach((b,j)=>{named(b,L(finishes[j]));b.setAttribute('aria-pressed',String(j===i))});
 }
 for(let i=0;i<finishes.length;i++){
  const b=button('',()=>{setTone(i);request()});b.className='v3-tone';
  b.style.setProperty('--tone',finishes[i][2]);b.append(node('span'));row.append(b);
 }
 function labels(){
  label.textContent=dlg.open?full:subject;
  canvas.setAttribute('aria-label',full+' · '+L(['3D model. Aylantiriş uçun strelka tugmalarini bosing.','3D-модель. Для вращения используйте стрелки.']));
  dlg.setAttribute('aria-label','3D · '+full);
  root.dataset.whole=String(zone===-1);
  top.hidden=walls.hidden=pan.hidden=zone!==-1;
  top.setAttribute('aria-pressed',String(cam.top));walls.setAttribute('aria-pressed',String(open));pan.setAttribute('aria-pressed',String(panning));
  top.textContent=L(cam.top?['3D ga qaytiş','Вернуть 3D']:['Yuqoridan','Вид сверху']);
  walls.textContent=L(open?['Devorlarni kötariş','Поднять стены']:['Devorlarni pasaytiriş','Опустить стены']);
  named(pan,L(['Tasvirni suriş','Переместить вид']));
  inside.hidden=zone!==4;
  inside.setAttribute('aria-pressed',String(open));
  inside.textContent=open?L(['Eşiklarni yopiş','Закрыть двери']):L(['Içini köriş','Посмотреть внутри']);
  enlarge.innerHTML=svg(dlg.open?glyph.close:glyph.expand);
  named(enlarge,dlg.open?L(['Yopiş','Закрыть']):L(['3D loyihani kattalaştiriş','Увеличить 3D-проект']));
  named(plus,L(['Yaqinlaştiriş','Приблизить']));named(minus,L(['Uzoqlaştiriş','Отдалить']));
  named(left,L(['Çapga buriş','Повернуть влево']));named(right,L(['Öngga buriş','Повернуть вправо']));
  named(home,L(['Asl köriniş','Исходный вид']));
  hint.textContent=L(panning?['Surib joyini özgartiring','Потяните для перемещения']:['Aylantiriş uçun suring','Потяните для вращения']);
  loading.textContent=L(['3D loyiha yuklanmoqda…','Загрузка 3D-проекта…']);
  setTone(cam.finish);
  row.setAttribute('aria-label',L(['Rangni tanlang','Выберите цвет']));
 }
 row.setAttribute('role','group');
 head.append(label,inside,top,walls,enlarge);stage.append(canvas,loading);controls.append(left,minus,home,plus,right,pan);
 nav.append(hint,controls);options.append(tone,row);root.append(head,stage,nav,options,size);
 slot.append(root);host.before(node('style','',css),slot);host.after(dlg);
 const dismiss=button('',()=>dlg.close());dismiss.hidden=true;dismiss.dataset.close='';dlg.append(dismiss);
 // A rapid plan switch or initial jump to the furniture anchor can cross the
 // viewport between layout passes. Check the actual viewport on the next frame.
 window.addEventListener('scroll',()=>{if(enabled&&!loading.hidden&&!seq)request()},{passive:true,signal});
 window.addEventListener('pageshow',()=>{if(enabled)request()},{signal});
 const resize=new ResizeObserver(()=>request());resize.observe(stage);
 signal.addEventListener('abort',()=>{
  worker?.terminate();worker=null;resize.disconnect();clearTimeout(timer);clearTimeout(deadline);cancelAnimationFrame(seq);
 },{once:true});
 return function show(showModel,f,z,short,long,caption,width){
  enabled=showModel;slot.hidden=!enabled;
  if(!enabled){pending=null;return}
  if(bad||!ctx){onError();return}
  const diff=data?.id!==f.id||zone!==z;
  data=Object.fromEntries(dataFields.map(k=>[k,f[k]]));
  zone=z;subject=short;full=long;
  if(diff){open=false;reset()}
  size.replaceChildren(node('span','',caption),node('strong','',width));
  labels();
  if(diff)change();else request();
 };
}
