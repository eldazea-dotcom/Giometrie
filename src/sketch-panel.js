import {housePlans} from './house-plans.js';
import {viewer3d} from './viewer3d.js';
import {cabinet} from './cabinet.js';
import {extraSketch} from './extra-sketch.js';
import {viewOf} from './room-projects.js';

const css=`
#apartments .pr-line button.pr-home3d{background:#64472f;color:#fff;border:0;border-radius:6px;padding:.52rem .82rem;font-size:.94rem}
#apartments .whole-choice{width:100%;justify-content:center;gap:.6rem;color:#785334;font-weight:650;letter-spacing:.005em;font-size:.99rem;background:#fbf7f1;border:1px solid #d6c4ae;min-height:44px;border-radius:8px;padding:.55rem .88rem;margin:0 0 .75rem}
#apartments .whole-choice[aria-pressed=true]{background:#483525;border-color:#483525;color:#fff}
.whole-choice svg{height:1.3rem;width:1.3rem;stroke-width:1.55;flex-shrink:0}
#apartments .ap-whole .sk-note{font-size:.91rem;line-height:1.42}
#apartments .ap-whole .ap-details{margin-top:.35rem}
#apartments .ap-whole .pr-kit{margin-top:.65rem}
#apartments .ap-whole .sk-extra{margin-bottom:.6rem}
#apartments .ap-whole .ap-tabs{margin-bottom:.63rem}
#apartments .ap-whole .ap-left{align-self:start}
.whole-warning button{font:inherit;font-weight:600;color:inherit;text-decoration:underline;text-underline-offset:.18em;min-height:32px}
.whole-warning{margin:.45rem 0 .7rem;border-radius:6px;background:#fff1d9;padding:.53rem .72rem;color:#6c410f;line-height:1.45;font-size:.91rem}
@media(min-width:801px){
 #apartments .ap-whole{grid-template-columns:minmax(0,.87fr) minmax(0,1.26fr);gap:clamp(1.15rem,2.7vw,3rem)}
}
@media(max-width:800px){
 #apartments .ap-whole .ap-right{order:-1;width:100%}
 #apartments .ap-whole .ap-left{width:100%}
 #apartments .whole-choice{font-size:.92rem;margin-bottom:.62rem}
}

#furniture-sketches{min-width:0;scroll-margin-top:14px}
#furniture-sketches:focus{outline:0}
#apartments .ap-tabs{margin-bottom:0}
.sk-extra{display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin-top:.6rem}
.sk-extra button{border:1px solid #ddd4c7;gap:.45rem;background:#fff;min-height:39px;padding:.3rem .74rem;border-radius:6px;font-size:.9rem;line-height:1.26;max-width:100%;color:#503d2c}
.sk-extra button[aria-pressed=true]{border-color:#845432;color:#fff;background:#865736}
.sk-extra button svg{height:1.1rem;width:1.1rem}
.sk-bar{display:flex;align-items:stretch;gap:3px;margin:1rem 0 .62rem;border:1px solid #ded8d0;background:#f2eee7;padding:3px;border-radius:8px}
.sk-bar button{flex:1 1 auto;display:flex;min-height:42px;border-radius:5px;font-size:clamp(.84rem,1vw,1rem);gap:.38rem;color:#504336;line-height:1.22;padding:.26rem .4rem}
.sk-bar button[aria-pressed=true]{background:#fff;font-weight:700;color:#754724;box-shadow:0 1px 4px #46361f20}
.sk-bar button:hover,.sk-extra button:not([aria-pressed=true]):hover{background:#fff8ec}
.sk-bar img{width:38px;height:28px;object-fit:cover;border-radius:3px}
.sk-bar button svg{height:1.05rem;width:1.05rem}
.sk-bar[hidden]+.sk-box{margin-top:.7rem}
.sk-box{background:#fbfaf6;border:1px solid #e5dfd4;border-radius:8px;overflow:hidden;width:100%;display:flex;flex-direction:column;align-items:stretch;cursor:zoom-in}
.sk-box:hover{border-color:#b99873}
.sk-top,.sk-foot,.sk-modal .sk-menu{display:flex;align-items:center;justify-content:space-between;gap:.7rem}
.sk-top{padding:.68rem .92rem 0;font-size:.94rem;color:#4c3b2a;font-weight:650;text-align:left}
.sk-top>span:last-child{padding:.4rem;border-radius:50%;border:1px solid #e0d8cb;background:#fff;display:grid}
.sk-top svg{width:1.04rem;height:1.04rem}
.sk-art{display:grid;place-items:center;background:#fbfaf6;line-height:1;overflow:hidden;width:100%}
.sk-art>svg,.sk-modal .sk-zoom>svg{display:block;stroke:none;stroke-width:1;fill:none;width:100%;height:auto;max-height:460px}
.sk-foot{border-top:1px solid #e9e2d7;padding:.68rem .9rem;font-size:.87rem;line-height:1.4;color:#615443;text-align:left;background:#f6f2eb}
.sk-foot strong{color:#644127;font-size:1.02rem;text-align:right;flex-shrink:0}
.sk-note{font-size:.84rem;line-height:1.45;color:#685d50;margin-top:.5rem}
.sk-modal{width:min(980px,96vw);max-height:93dvh;max-width:96vw;padding:0}
.sk-modal[open]{display:flex;flex-direction:column}
.sk-modal .sk-title{font-size:1rem;line-height:1.35;padding:1.28rem 4rem 1.18rem 1.25rem;font-weight:700;color:#4b3929;min-height:68px}
.sk-modal .sk-zoom{overflow:auto;flex:auto;min-height:0;background:#fbfaf6}
.sk-modal .sk-zoom>svg{max-height:calc(92dvh - 176px);margin:auto}
.sk-modal .sk-zoom.sk-wide>svg{width:175%;max-width:none;max-height:none}
.sk-modal .sk-menu{background:#f4efe6;border-top:1px solid #e4dbcf;padding:.7rem 1rem;flex-wrap:wrap;justify-content:center;color:#683f22}
.sk-modal .sk-menu button{border:1px solid #d5c7b6;background:#fff;border-radius:5px;padding:.38rem .9rem;min-height:40px;font-size:.92rem;font-weight:600}
.sk-modal .sk-menu button[aria-pressed=true]{color:white;background:#76543b;border-color:#76543b}
.sk-modal .dismiss{top:10px;right:10px}
#apartments .pr-kit .sk-current{font-weight:700;color:#81502b}
#apartments .pr-kit .pr-extra button{display:block;font-weight:600;text-align:left;line-height:1.5;margin:.4rem 0 .82rem;text-decoration:underline;text-decoration-color:#bfb09b;text-underline-offset:4px}
#apartments .pr-kit .pr-extra button[aria-pressed=true]{background:#f8f1e7}
@media (max-width:960px){
 .sk-bar button svg{display:none}.sk-bar button{padding:.27rem .2rem}
 .sk-foot strong{font-size:.93rem}.sk-bar img{width:29px;height:25px}
}
@media (max-width:600px){
 .sk-extra{gap:.35rem}.sk-extra button{font-size:.82rem;min-height:39px;padding:.26rem .6rem}
 .sk-top{font-size:.88rem;padding:.46rem .6rem 0}
 .sk-foot{padding:.55rem .62rem;font-size:.81rem}.sk-note{font-size:.8rem}
 .sk-bar{margin-top:.7rem}.sk-bar button{font-size:clamp(.76rem,3.3vw,.9rem);gap:.3rem}
 .sk-modal .sk-menu{gap:.4rem;padding:.6rem .45rem}
 .sk-modal .sk-menu button{font-size:.83rem;padding:.4rem .6rem}
 .sk-modal .sk-title{font-size:.93rem;padding-left:.8rem}
}
@media (max-width:360px){.sk-bar img{display:none}.sk-extra button svg{display:none}}
`;
function el(tag,cl,text){
 const n=document.createElement(tag);
 if(cl)n.className=cl;
 if(text)n.textContent=text;
 if(tag==='button')n.type='button';
 return n;
}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const frontIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3zM3 13h18M9 3v10m6-10v10M3 16h18M12 16v5"/></svg>';
const planIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3zM3 9h18M10 3v6M7 13h10v5H7z"/></svg>';

export function sketchPanel({$,L,showDialog,label,signal,selectRoom,openPlan}) {
 const right=$('.ap-right'),photo=$('.ap-image'),sample=$('.pr-image-label');
 right.id='furniture-sketches';
 const bar=el('div','sk-bar'),box=el('button','sk-box'),note=el('div','sk-note');
 const top=el('span','sk-top'),art=el('span','sk-art'),foot=el('span','sk-foot'),enlarge=el('span');
 enlarge.innerHTML=icon('expand');
 bar.setAttribute('role','group');box.setAttribute('aria-haspopup','dialog');
 box.append(top,art,foot);photo.before(el('style','',css),bar,box,note);
 const dlg=el('dialog','sk-modal'),close=el('button','circle dismiss'),title=el('div','sk-title'),zoom=el('div','sk-zoom'),menu=el('div','sk-menu');
 close.dataset.close='';close.dataset.aria='close';close.innerHTML=icon('close');
 dlg.append(close,title,zoom,menu);right.after(dlg);
 const modes=[['Eskiz','Эскиз'],['Yuqoridan','Вид сверху'],['Interyer','Интерьер'],['3D loyiha','3D-проект']];
 const cube='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/></svg>';
 const home=el('button','whole-choice'),warning=el('div','whole-warning');
 home.onclick=()=>selectRoom(-1,true);
 $('.ap-tabs').before(home);bar.before(warning);warning.hidden=true;
 const scene=viewer3d({L,showDialog,signal,host:box,onError:()=>{if(zone===-1){selectRoom(0);return}active=0;render()}});
 const order=[3,0,1,2];
 const format=()=>L(['mm','мм']);
 let active=3,flat,zone,selected,more=false;
 const idFor=()=>flat.project+(flat.group.phase?' · '+L(flat.group.phase):'')+' · '+label(flat)+' · '+selected;
 function draw(mode,large){
   if(more)return extraSketch(flat,zone-5,format());
   if(mode===1)return viewOf(flat,zone,format());
   return cabinet(flat,zone,format(),large?'detail':'inline');
 }
 function modal(mode){
   zoom.classList.remove('sk-wide');zoom.scrollLeft=zoom.scrollTop=0;
   title.textContent=idFor();dlg.setAttribute('aria-label',title.textContent);
   zoom.innerHTML=draw(mode,true);menu.replaceChildren();
   if(!more)for(const i of [0,1]){
     const btn=el('button','',L(modes[i]));
     btn.setAttribute('aria-pressed',String(i===mode));btn.onclick=()=>modal(i);menu.append(btn);
   }
   const toggle=el('button');
   function describe(){
     const wide=zoom.classList.contains('sk-wide');
     toggle.textContent=wide?L(['Asl holat','Вписать']):L(['Kattalaştiriş','Увеличить']);
     toggle.setAttribute('aria-pressed',String(wide));
   }
   toggle.onclick=()=>{
     const wide=zoom.classList.toggle('sk-wide');describe();
     zoom.scrollLeft=wide?(zoom.scrollWidth-zoom.clientWidth)/2:0;
     zoom.scrollTop=wide?(zoom.scrollHeight-zoom.clientHeight)/2:0;
   };
   describe();menu.append(toggle);
 }
 box.onclick=()=>{modal(active);showDialog(dlg)};
 function render(){
   const whole=zone===-1,meta=housePlans[flat.id];
   home.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 10 10-8 10 8v11H2zM9 21V11h6v10M2 14h7m6-2h7"/></svg>';
   home.append(el('span','',L(meta.part?['Çizmadagi qavat · 3D','Этаж на плане · 3D']:['Butun xonadon · 3D','Вся квартира · 3D'])));
   home.setAttribute('aria-pressed',String(whole));
   warning.replaceChildren();
   warning.hidden=!(meta.part||meta.cropped||meta.printed||meta.upper);
   if(meta.printed)warning.textContent=L(['Katalogda '+flat.area+' m², çizmada '+meta.printed+' m². 3D loyiha çizmaga asoslangan. Maydonni aniqlashtiriş kerak.','В каталоге '+flat.area+' м², на плане '+meta.printed+' м². Модель построена по рисунку. Площадь нужно уточнить.']);
   if(meta.upper){
    warning.textContent=L(['Yuqori qavat rejasi taxminiy. Katalogdagi maydonni aniqlaştiriş kerak. ','План верхнего этажа ориентировочный. Площадь по каталогу требует уточнения. ']);
    const upper=el('button','',L(['Yuqori qavat çizmasi','План верхнего этажа']));
    upper.setAttribute('aria-haspopup','dialog');
    upper.onclick=()=>openPlan(meta.upper,flat.project+' · '+upper.textContent);
    warning.append(upper);
   }
   if(meta.part)warning.textContent=L(['Faqat bitta qavat çizmasi mavjud. 3D da şu qavat körsatilgan.','Есть план только одного этажа. В 3D показан этот этаж.']);
   if(meta.cropped)warning.textContent=L(['Çizmaning pastki qismi kesilgan. Kiriş va hammom chegaralari taxminiy.','Нижний край чертежа обрезан. Границы прихожей и санузла приблизительные.']);
   if(whole){
    box.hidden=bar.hidden=photo.hidden=sample.hidden=true;
    const msg=meta.multi?['Ikkala qavat yonma-yon','Два этажа рядом']:meta.part?['Çizmadagi qavat','Этаж на плане']:['Butun xonadon','Вся квартира'];
    const title=L(msg);
    const caption=L(meta.part||meta.upper||meta.rounded?['Katalogdagi jami maydon','Общая площадь по каталогу']:meta.printed?['Çizmadagi maydon','Площадь на плане']:['Xonadon maydoni','Площадь квартиры']);
    const area=(meta.printed||flat.area)+L([' m²',' м²']);
    note.hidden=false;
    note.textContent=L(meta.perspective?['3D loyiha hajmli tasvir asosida tayyorlangan. Xonalar nisbati va mebel joylaşuvi taxminiy.','Модель воссоздана по объёмной иллюстрации. Пропорции комнат и расстановка приблизительные.']:['GIOMETRIE taklifi. Devorlar, eşik va deraza örinlari, mebel ölçamlari taxminiy. Aniq ölçamlar joyida tekşiriladi.','Предложение GIOMETRIE. Стены, проёмы и габариты мебели показаны ориентировочно. Размеры уточняются на замере.']);
    scene(true,flat,zone,flat.project+' · '+(meta.part||meta.multi?title:area),flat.project+' · '+area+' · '+title,caption,area);
    return;
   }
   const style=active===2&&!more, is3d=active===3;
   photo.hidden=sample.hidden=!style;box.hidden=style||is3d;note.hidden=style;bar.hidden=false;
   [...bar.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(order[i]===active)));
   if(style){scene(false);return}
   const d=flat.span[zone],unfold=zone===0&&['parallel','corner','island'].includes(flat.kitchenShape);
   const brief=more?L(['Mebel eskizi','Эскиз мебели']):active===1?L(['Yuqoridan köriniş','Вид сверху']):unfold?L(['Modullar yoyilmasi','Развёртка модулей']):L(['Old köriniş','Вид спереди']);
   const header=selected+' · '+brief;
   top.replaceChildren(el('span','',header),enlarge);
   if(!is3d)art.innerHTML=draw(active,false);
   let intro=unfold?L(['Modullar jami','Сумма модулей']):L(['Umumiy en','Общая ширина']);
   if(zone===1&&flat.sofa)intro=L(['Yotoq eni','Ширина спального места']);
   if(zone===3)intro=L(['TV tumbasi','ТВ-тумба']);
   const extraSize=more&&flat.moreSizes?.[zone-5];
   const value=more?(extraSize||flat.area)+(flat.unmeasured&&!extraSize?'':L([' m²',' м²'])):d.reduce((s,v)=>s+v,0)+' '+format();
   if(more)intro=flat.project+' · '+(extraSize?selected:L(['Xonadon','Квартира']));
   foot.replaceChildren(el('span','',intro),el('strong','',value));
   scene(is3d,flat,zone,selected,idFor(),intro,value);
   box.setAttribute('aria-label',L(['Eskizni kattalaştiriş','Увеличить эскиз'])+' · '+header+' · '+value);
   const specific=!flat.external&&(flat.sizes[zone]||zone>=5&&flat.moreSizes?.[zone-5]);
   note.textContent=L(specific?['Mebel ölçamlari taxminiy. Buyurtmadan oldin xonani ölçaymiz.','Размеры мебели предварительные. Перед заказом сделаем замер комнаты.']:
     ['Mebel ölçamlari taxminiy. Ularni xona va eşiklar joyiga qarab aniqlaymiz.','Размеры мебели ориентировочные. Уточним их после замера комнаты и проёмов.']);
 }
 return function show(f,z,name){
   if(flat!==f||zone!==z)active=3;
   flat=f;zone=z;selected=name(z);more=z>=5;
   bar.replaceChildren();bar.setAttribute('aria-label',L(['Körinişni tanlang','Выберите вид']));
   (zone===-1?[]:more?[3,0]:order).forEach(i=>{
     const pair=modes[i];
     const button=el('button');
     if(i===3)button.innerHTML=cube;
     else if(i<2)button.innerHTML=i===0?frontIcon:planIcon;
     else {const im=el('img');im.src=photo.querySelector('img').src;im.alt='';button.append(im)}
     button.append(el('span','',L(pair)));button.onclick=()=>{active=i;render()};bar.append(button);
   });
   render();
 };
}
