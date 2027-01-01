import {goldenHomes,configureGolden} from './golden-ready.js';
import {makon,configureMakon} from './oz-makon.js';
import {celebrity,crLogo,configurePlan} from './celebrity.js';
import {housePlans} from './house-plans.js';
import {logos} from './developer-logos.js';
import {delivered,packs} from './ready-homes.js';
import {offer} from './furniture.js';
import {sketchPanel} from './sketch-panel.js';
import {completeSet,proposalGrid} from './room-projects.js';

// The browser only receives released plans. A new or incomplete row is not public by default.
logos[celebrity.developer]=crLogo;
for(const f of [...celebrity.units,...makon.units,...goldenHomes.flatMap(p=>p.units)])housePlans[f.id]={a:f.area,multi:f.duplex};
const projects=[...delivered,celebrity,makon,...goldenHomes].filter(p=>p.delivery?.startsWith('https://')).map(p=>({
 ...p,units:p.units.filter(f=>!f.external&&!f.empty&&!f.conflict&&!f.diff&&!f.unmeasured&&
 f.source?.startsWith('https://')&&f.area&&(f.image||f.svg||packs[f.pack]))
})).filter(p=>p.units.length);
// The company directory stays available even when a builder has no released plans.
const withPlans=new Set(projects.map(p=>p.developer));
export const builders=[...new Set([...withPlans,...Object.keys(logos)])];
const developerCount=builders.length;
const byRequest=builders.filter(d=>!withPlans.has(d));
export const builderKey=d=>d==='Bashkent Development'?'bashkent':d.toLowerCase().replace(/\s+/g,'-');
const searchAliases={'Bashkent Development':'Башкент Девелопмент Başkent Mening Orzuyim Менинг Орзуйим'};
const captions={
 salePlan:['Stroyka.uz · 2018 yilgi sotuv e’loni. Xonalar çizma böyiça sanaldi.','Stroyka.uz · Объявление 2018 года. Количество комнат определено по плану.'],
 saleNoArea:['Stroyka.uz · 2018. Çizmada maydon yozilmagan. Xonalar çizma böyiça sanaldi.','Stroyka.uz · 2018 г. Площадь не подписана. Комнаты подсчитаны по плану.'],
 saleArea:['Maydon sotuv e’lonidan olindi.','Площадь взята из объявления о продаже.'],
 cenArea:['Murad Buildings · Arxivda 99,3 m², taqdimotda 100 m².','Murad Buildings · В архиве 99,3 м², в презентации округлено до 100 м².'],
 mbArea:['Maydon Murad Buildings arxividan olindi.','Площадь по архиву Murad Buildings.'],
 launch:['Maydon va xonalar soni 2019 yilgi taqdimotdan olindi.','Площадь и число комнат по презентации 2019 года.'],
 mbAd:['E’londa körsatilgan maydon','Площадь из объявления'],
 mbStudio:['Interyer loyihasida körsatilgan maydon','Площадь из проекта интерьера'],
 checkAddress:['Bir xil nomli uylar bor. Manzilni va xonadon maydonini tasdiqlaş kerak.','Есть дома с похожими названиями. Адрес и площадь квартиры требуют подтверждения.'],
 listing:['E’londagi çizma. Qayta rejalaştirilgan bölişi mumkin.','План из объявления. Возможна перепланировка.'],
 vamos:['VAMOS, 2018. E’londa 123 m², dizayner çizmasida 121,55 m².','Вариант дизайнера VAMOS, 2018 г. В объявлении 123 м², на плане 121,55 м².'],
 roof:['E’londagi 70,53 m² ga terasa ham kiradi. Mebel xona içiga möljallangan.','По объявлению в 70,53 м² входит терраса. Мебель подобрана для внутренней части квартиры.'],
 rooms:['Çizmada alohida yotoqxona bor. Xonalar sonini aniqlaştiriş kerak.','На плане выделена спальня. Количество комнат требует уточнения.'],
 dormon:['Quruvçi arxivida bu reja 112,11 va 112,21 m² deb berilgan. Maydonni tekşiriş kerak.','В архиве застройщика для этого плана указаны 112,11 и 112,21 м². Площадь нужно уточнить.'],
 maxtum:['Arxivda bir xil xona ölçamlari uçun 64,87 va 65,85 m² berilgan. Maydonni tekşiriş kerak.','При одинаковых размерах комнат в архиве указаны 64,87 и 65,85 м². Площадь нужно уточнить.'],
 double:['Ikki qavatli xonadon','Двухуровневая квартира'],
 mansard:['Mansardali xonadon','Квартира с мансардой'],
 summer:['Yozgi ayvon alohida','Отдельно летняя терраса'],
 balcony:['Balkon alohida','Отдельно балкон']
};
const quantity=f=>f.unmeasured?Number.MAX_SAFE_INTEGER:Number(String(f.area).replace(',','.'));
const matchKey=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’‘'`\s.\-]/g,'').replace(/sh/g,'s').replace(/ch/g,'c');
export function catalogue(){
 const homes=[];
 for(const p of projects){
  const group=p.units.map(row=>{
   const f={...row,developer:p.developer,project:p.name,area:String(row.area).replace('.',',')};
   if(f.catalog||f.sketch)Object.assign(f,offer(f));
   completeSet(f);
   if(f.celebrity)configurePlan(f);
   if(f.makon)configureMakon(f);
   if(f.golden)configureGolden(f);
   f.group=p;
   return f;
  });
  p.list=group;p.selected=group[0];
  for(const f of group){
   const same=group.filter(m=>quantity(f)===quantity(m)&&m.rooms===f.rooms);
   if(same.length>1) f.variant=' · '+String.fromCharCode(65+same.indexOf(f));
  }
  homes.push(...group);
 }
 return homes;
}
const css=`
#nrg-projects,#nrg-plan{scroll-margin-top:12px}#nrg-projects:focus,#nrg-plan:focus,#pr-kit:focus{outline:none}
#nrg-projects{margin:1.35rem 0 0}
#nrg-projects .ap-devs{display:grid;grid-template-columns:repeat(${developerCount},minmax(0,1fr));gap:.62rem;border:0;overflow:visible;height:auto;align-items:stretch}
.pr-delivered{display:flex;align-items:center;gap:.58rem;margin:.25rem 0 1rem;color:#46604e;font-size:.96rem;line-height:1.46}
.pr-delivered:before{content:'';display:block;width:.54rem;height:.54rem;background:#51725a;border-radius:50%;flex:none}
.pr-unavailable{padding:.9rem 1rem;color:#573d27;background:#f7f1e7;border-left:3px solid #a17447;line-height:1.5;margin-bottom:1rem}
.pr-id a.pr-status{color:#365742;background:#eef3eb;border-radius:4px;padding:.31rem .65rem;font-weight:500;text-decoration-color:#a9bba4}
#nrg-projects .ap-devs button{border:1px solid #e1dbd2;background:#fff;display:grid;grid-template-rows:52px auto;align-content:center;justify-items:center;justify-content:stretch;gap:.56rem;min-width:0;padding:.9rem .55rem .78rem;border-radius:9px;font-size:clamp(.74rem,.96vw,.98rem);font-weight:600;color:#4b443d;line-height:1.22;transition:border-color .16s,box-shadow .16s}
#nrg-projects .ap-devs button::after{display:none}
#nrg-projects .ap-devs img{display:block;max-width:100%;width:100%;height:100%;object-fit:contain;align-self:center;padding:0 6%}
#nrg-projects .ap-devs button span{align-self:end;min-width:0;max-width:100%;text-wrap:balance;overflow-wrap:anywhere}
.pr-personal{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1.25rem 2rem;padding:clamp(1.1rem,3vw,2rem);background:#fff;border:1px solid var(--line);border-radius:9px}
.pr-personal div{flex:1 1 28rem;min-width:0}
.pr-personal h3{margin-bottom:.6rem;line-height:1.08}
.pr-personal p{color:#59544d;max-width:62ch;line-height:1.55}
.pr-personal .btn{padding:.72rem 1.3rem;max-width:100%}
@media(max-width:620px){.pr-personal .btn{width:100%}}
#nrg-projects .ap-devs button[aria-pressed=true]{border-color:#98623b;box-shadow:inset 0 0 0 1px #98623b,0 4px 13px #634b2e0d;color:#77431c}
#nrg-projects .ap-devs button:hover{border-color:#976c48}
#nrg-projects .ap-devs button:focus-visible,.pr-studies button:focus-visible{outline:2px solid #955d2c;outline-offset:3px}
#nrg-projects .pr-grid button strong{overflow-wrap:anywhere}
#nrg-projects .pr-grid button span{line-height:1.34}
#apartments .ap-left{align-self:start;width:100%}
#apartments .ap-stage{min-width:0}
#apartments .ap-left .ap-name{gap:.6rem}
#apartments .ap-left .ap-name strong{min-width:0;overflow-wrap:anywhere}
#apartments .ap-left .ap-name .bi-more{flex-shrink:0}
.pr-study{background:white;border-radius:7px;width:100%;padding:.98rem;color:#42362d;text-align:left}
.pr-study header{position:static;text-shadow:none;background:none;display:block;padding:0;border:0;height:auto}
.pr-study header strong{font-weight:700;font-size:1.02rem}
.pr-study header p{margin:.42rem 0 .9rem;color:#665b50;line-height:1.45;font-size:.91rem}
.pr-studies{display:grid;gap:.45rem;grid-template-columns:repeat(6,minmax(0,1fr))}
.pr-studies button{border:1px solid #e8e0d8;background:#fffdfa;border-radius:6px;grid-column:span 2;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:.44rem .25rem .35rem;min-width:0}
.pr-studies button:nth-child(-n+2),.pr-studies button.pr-other{grid-column:span 3}
.pr-studies .pr-other:only-of-type,.pr-studies .pr-other:nth-child(2n):last-child{grid-column:span 6}
.pr-studies .pr-other span{font-size:.82rem;line-height:1.3}
.pr-studies .pr-other div{width:100%;max-width:184px;margin:auto}
.pr-studies .pr-other svg{max-height:112px}
.pr-studies span{font-size:.84rem;font-weight:650;display:flex;gap:.3rem;align-items:center;justify-content:center;margin-bottom:.4rem}
.pr-studies span svg{height:1.15rem;width:1.15rem;stroke:currentColor;stroke-width:1.5;fill:none}
.pr-studies button div svg{display:block;stroke:none;width:100%;height:auto}
.pr-studies button[aria-pressed=true]{border-color:#975b2c;box-shadow:inset 0 0 0 1px #975b2c;background:#fdf8f2;color:#8a5023}
.pr-studies button:hover{border-color:#975b2c}
.pr-study .pr-my-plan{display:flex;min-height:44px;margin-top:.85rem;background:#f3ede5;width:100%;font-weight:600;font-size:.91rem;border-radius:5px;justify-content:center}
.pr-kit .pr-extra{margin:.75rem 0;line-height:1.55;font-size:.9rem;background:#fffdfa;padding:.75rem .9rem;border-radius:5px}
.pr-kit .pr-extra strong{display:block;color:#774920;margin-bottom:.3rem}
.pr-kit .pr-extra p{margin:.2rem 0}
@media(max-width:990px){
 #nrg-projects .ap-devs{grid-template-columns:repeat(3,minmax(0,1fr))}
 #nrg-projects .ap-devs button{grid-template-rows:44px auto;font-size:.85rem}
 #nrg-projects .ap-devs img{max-width:140px}
}
@media(max-width:620px){
 #nrg-projects .ap-devs{gap:.38rem}
 #nrg-projects .ap-devs button{grid-template-rows:36px auto;padding:.62rem .31rem .48rem;gap:.33rem;font-size:clamp(.67rem,2.8vw,.83rem)}
 #nrg-projects .ap-devs img{padding:0 3%;max-width:114px}
 .pr-study{padding:.65rem}
 .pr-studies span{font-size:.74rem;gap:.19rem}
 .pr-studies span svg{display:none}
 .pr-studies button{padding:.5rem .12rem}
}
#nrg-projects .pr-grid:has(>button:nth-child(5):last-child){grid-template-columns:repeat(5,minmax(0,1fr))}
@media(max-width:830px){#nrg-projects .pr-grid:has(>button:nth-child(5):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}}
#apartments .pr-line button.pr-play{background:#233b37;color:#fff;border:0;border-radius:6px;min-height:40px;padding:.5rem .86rem;white-space:nowrap}
#apartments .pr-line button.pr-play:hover{background:#365850}
#apartments .pr-tour{margin:1.15rem 0 0;padding:0;scroll-margin-top:1rem;background:#1d302f;color:#fffaf3;border-radius:10px;overflow:hidden;width:100%;text-align:left}
#apartments .pr-tour[hidden]{display:none}
#apartments .pr-tour strong{display:block;font-size:.96rem;line-height:1.45;padding:.82rem 1rem .65rem;overflow-wrap:anywhere}
#apartments .pr-tour video{width:100%;height:auto;display:block;object-fit:contain;aspect-ratio:16/9;background:#172728}
#apartments .pr-tour p{color:#e4e9e4;font-size:.84rem;line-height:1.45;margin:0;padding:.65rem 1rem .8rem}
@media(max-width:365px){#nrg-projects .pr-grid:has(>button:nth-child(5):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}}
.pr-specific{font-size:.95rem;line-height:1.5;color:#514336;margin:.75rem auto 0;padding:.72rem 1rem;background:#fffcf7;border-left:3px solid #b2875c;text-align:left;max-width:36rem}
.pr-specific[hidden]{display:none}
#nrg-projects .pr-filters,#nrg-plan .pr-lead,.pr-choice,.pr-more,.pr-floor-link,.pr-kit summary,.pr-id{display:flex;align-items:center;justify-content:space-between;gap:.8rem}
.pr-filters{margin-bottom:1rem;flex-wrap:wrap}
.pr-filters label{display:flex;align-items:center;border:1px solid #cfc8bb;border-radius:5px;padding:0 .82rem;background:#fff;gap:.52rem;flex:1 1 260px;max-width:480px}
#nrg-projects input{border:0;padding:.7rem 0;min-width:0;color:var(--ink);width:100%;font:inherit;font-size:1rem;background:none;letter-spacing:0}
.pr-filters label:focus-within{outline:2px solid var(--caramel)}
.pr-filters input:focus-visible{outline:none}
.pr-filters span,.pr-credit,.pr-location,.pr-count,.pr-line{font-size:.9rem;color:var(--muted)}
.pr-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.55rem}
.pr-grid button{border-radius:5px;border:1px solid var(--line);padding:.74rem .38rem;flex-direction:column;line-height:1.25;gap:.3rem;text-align:center;min-height:74px;min-width:0;background:white;overflow-wrap:anywhere}
.pr-grid button:hover,.pr-rooms button:hover,.pr-nav button:hover{background:#f1e9df;border-color:#ab835b}
.pr-grid button[aria-pressed=true],.pr-rooms button[aria-pressed=true]{background:#332e28;color:#fff;border-color:#332e28}
.pr-grid button strong{font-size:1rem;font-weight:650}
.pr-grid button span{font-size:.87rem;color:#695e52}
.pr-grid button[aria-pressed=true] span{color:#f1dbc0}
.pr-more{padding:.75rem 0 0;flex-wrap:wrap}
.pr-more button,.pr-lead button,.pr-floor-link button,.pr-reset{font-weight:600;color:#774920;font-size:.93rem;min-height:42px;gap:.5rem}
.pr-more button:hover,.pr-lead button:hover{text-decoration:underline}
#nrg-plan.ap-line{display:block;margin:1.1rem 0 1.45rem;padding-top:.85rem;border-top:1px solid var(--line)}
#nrg-plan .ap-options{display:block}
#nrg-plan .pr-lead{margin:0 0 .8rem}
#nrg-plan .ap-copy{align-self:center}
.pr-id{justify-content:flex-start;gap:.4rem 1.2rem;flex-wrap:wrap}
.pr-id h3{font-size:clamp(2.05rem,3.45vw,3.6rem);line-height:1.05}
.pr-id a,.pr-credit a,.pr-slot a{text-decoration:underline;text-underline-offset:.2em;text-decoration-color:#bba283;font-size:.92rem;color:#77502e;line-height:1.5}
.pr-choice{margin:.95rem 0 0;gap:.7rem 1rem;flex-wrap:wrap}
.pr-rooms,.pr-nav{display:flex;gap:.38rem;align-items:center;flex-wrap:wrap}
.pr-rooms button,.pr-nav button{border:1px solid #cdc6bc;border-radius:4px;display:flex;align-items:center;justify-content:center;padding:.45rem .8rem;min-height:44px;min-width:44px;font-size:.96rem}
.pr-rooms span{font-size:.94rem;margin-right:.38rem}
.pr-nav{flex-wrap:nowrap;max-width:100%}
.pr-nav select{appearance:none;width:100%;min-width:0;max-width:28rem;min-height:46px;margin:0;padding:.56rem 2.35rem .56rem .94rem;text-overflow:ellipsis;background:white url("data:image/svg+xml,%3Csvg viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='m4 7 6 6 6-6' fill='none' stroke='%2357412d' stroke-width='1.6'/%3E%3C/svg%3E") right .75rem center/1.02rem no-repeat;font:inherit;font-size:1rem;color:var(--ink);border:1px solid #a99b89;border-radius:4px}
.pr-nav button{padding:0;border-radius:50%}
.pr-nav button svg{width:1.13rem}
.pr-nav button:disabled{opacity:.4;pointer-events:none}
.pr-line{display:flex;gap:.48rem;align-items:center;flex-wrap:wrap;margin-top:.7rem}
.pr-line button{border-bottom:1px solid #c6ad90;padding:.15rem 0;color:#77502e}
#apartments .pr-zone .ap-left{min-width:0;background:#f0ede7}
.pr-zone .ap-drawing{width:100%;max-width:none;display:grid;place-items:center}
.pr-zone .ap-stage{min-height:295px;padding:1rem 0}
.pr-frame{position:relative;max-width:100%;width:fit-content;margin:auto;background:#fff;line-height:0;border-radius:4px}
.pr-frame img:not([src]){visibility:hidden}
.pr-frame img{max-height:510px;object-fit:contain;width:auto;max-width:100%;display:block;border-radius:4px}
.pr-frame .pr-enlarge{display:block;width:100%;cursor:zoom-in}
.pr-frame .ap-pin{height:clamp(29px,2.4vw,41px)}
.pr-credit{font-size:.875rem;margin-top:.6rem;text-align:center}
.pr-credit:empty{display:none}
.pr-replace{display:flex;justify-content:center;gap:.6rem;align-items:center;flex-wrap:wrap}
.pr-replace button{display:inline-flex;min-height:44px;margin-top:.65rem;border:1px solid #cfc2b1;border-radius:4px;padding:.45rem .8rem;font-size:.92rem;color:#604733;background:#fffcf7}
.pr-kit svg.pr-overhead{display:block;width:100%;height:auto;stroke:none}
.pr-kit{margin:1rem 0 0;border-block:1px solid #cfc6b9;padding:.1rem 0}
.pr-kit summary{list-style:none;cursor:pointer;padding:.75rem 0;font-weight:650;color:#715030;font-size:.97rem}
.pr-kit summary::-webkit-details-marker{display:none}
.pr-kit summary:after{content:'+';font-size:1.35rem;line-height:1}
.pr-kit[open] summary:after{content:'−'}
.pr-kit figure{margin:0 0 .6rem;background:white;padding:.6rem .5rem .75rem;border-radius:4px}
.pr-kit figcaption{font-size:.875rem;color:var(--muted);text-align:center;line-height:1.45}
.pr-kit[open] svg{transform:none;max-width:450px;margin:auto}
.pr-kit li{margin:.32rem 0;font-size:.92rem}
.pr-kit ul{padding-left:1.25rem;margin:.9rem 0}
.pr-above{background:#fff;padding:1.3rem}
.pr-above h3{margin-bottom:.7rem}
.pr-above p{max-width:48rem}
.pr-above .btn{margin-top:1rem}
.pr-enlarge:focus-visible{outline:2px solid var(--caramel)}
.pr-image-label{font-size:.875rem;line-height:1.5;color:var(--muted);margin-top:.5rem}
.pr-source-dialog{width:min(1150px,97vw);height:92dvh;padding:3.7rem 1rem 1rem;background:white}
.pr-source-dialog[open]{display:flex;flex-direction:column}
.pr-source-dialog .pr-zoom-wrap{overflow:auto;min-height:0;flex:1;display:grid;place-items:center}
.pr-source-dialog img{object-fit:contain;width:100%;max-width:none;height:100%;min-height:0}
.pr-source-dialog .pr-zoom-wrap.large{display:block}
.pr-source-dialog .large img{width:180%;height:auto;max-width:none}
.pr-source-dialog .pr-zoom-toggle{position:absolute;left:1rem;top:.65rem;min-height:42px;color:#664225;font-weight:600}
.pr-source-dialog .pr-caption{font-size:.95rem;text-align:center;padding-top:.4rem}
.bi-link{display:flex;gap:.6rem;min-height:44px;font-size:1rem;font-weight:700;color:#fff;margin-top:.7rem;text-shadow:0 1px 6px #241608}
.bi-link span{border-bottom:1px solid #ffffff98}
.bi-link svg,.pr-lead svg{width:1.02rem;height:1.02rem}
.pr-view-sketch .ap-drawing svg{max-height:500px}
@media(max-width:1180px){.pr-grid{grid-template-columns:repeat(5,minmax(0,1fr))}}
@media(max-width:990px){.pr-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.pr-nav{width:100%}.pr-nav select{flex:1;max-width:none}}
@media(max-width:800px){
 .hero-copy:has(.bi-link){padding-top:clamp(6.75rem,18svh,12rem);padding-bottom:1.25rem}
 .bi-link{font-size:.94rem;margin-top:.5rem}
 #nrg-projects{margin-top:1rem}
 .pr-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:.36rem}
 .pr-grid button{min-height:64px;padding:.52rem .25rem}
 .pr-grid button strong{font-size:.91rem}
 .pr-grid button span{font-size:.8rem}
 .pr-filters label{max-width:none;flex-basis:100%}
 .pr-filters span{display:block;font-size:.82rem}
 .pr-lead button,#nrg-plan .ap-copy{font-size:.88rem}
 .pr-rooms button{min-width:39px;min-height:41px;padding:.35rem .52rem}
 .pr-rooms span{flex-basis:100%;font-size:.9rem}
 .pr-rooms{gap:.32rem}
 .pr-choice{margin-top:.6rem}
 #nrg-plan.ap-line{margin:.8rem 0 1rem;padding-top:.18rem}
 #nrg-plan .pr-lead{margin-bottom:.45rem;gap:.2rem}
 .pr-id{gap:.35rem .68rem}
 .pr-id h3{font-size:2rem;flex-basis:100%}
 .pr-zone .ap-stage{min-height:200px;padding:.75rem 0}
 .pr-zone .pr-frame img{max-height:420px}
 .pr-grid button span{font-size:.815rem}
 .pr-frame .ap-pin{height:27px}
 .pr-source-dialog{padding-inline:.4rem}
 .pr-filters{margin-bottom:.7rem}
 .pr-more{padding-top:.4rem;gap:.5rem}
 .pr-lead svg{display:none}
 .pr-kit summary{font-size:.93rem}
}
@media(max-width:365px){.pr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pr-rooms button{min-width:35px}.pr-lead button,#nrg-plan .ap-copy{font-size:.81rem}.ap-copy svg{display:none}}
`;
const make=(tag,cl='',text='')=>{const a=document.createElement(tag);if(cl)a.className=cl;if(text)a.textContent=text;return a};
function action(text,fn,cl=''){const b=make('button',cl,text);b.type='button';b.onclick=fn;return b}
function link(text,url){const a=make('a','',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
const stamp='<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg>';
const filmOffsets={
 "maftun-makon":["01", 51, 232428],
 "t-p720":["01", 232524, 218074],
 "t-p787":["01", 450643, 212192],
 "sanat":["01", 662879, 228926],
 "flagman-tashkent":["01", 891860, 232718],
 "t-p88":["01", 1124622, 223392],
 "t-p90":["01", 1348058, 236150],
 "t-p1114":["01", 1584254, 228608],
 "t-p920":["01", 1812907, 233618],
 "t-p92":["01", 2046569, 237093],
 "t-p1115":["01", 2283708, 239165],
 "t-p921":["01", 2522918, 237912],
 "t-p93":["01", 2760874, 240078],
 "t-p94":["01", 3000996, 238972],
 "t-p95":["01", 3240012, 239766],
 "t-p1116":["01", 3479824, 238873],
 "t-p96":["02", 44, 239658],
 "t-p97":["02", 239746, 240024],
 "t-p98":["02", 479814, 239519],
 "t-p99":["02", 719377, 238785],
 "t-p100":["02", 958207, 238820],
 "t-p101":["02", 1197072, 236296],
 "qorasuv":["02", 1433414, 231561],
 "t-p102":["02", 1665020, 215625],
 "t-p104":["02", 1880690, 229981],
 "t-p106":["02", 2110716, 224079],
 "t-p109":["02", 2334840, 227575],
 "t-e001":["02", 2562460, 233040],
 "t-e005":["02", 2795545, 231161],
 "t-e004":["02", 3026751, 232193],
 "t-e006":["02", 3258989, 216630],
 "t-e002":["02", 3475664, 226828],
 "t-e003":["03", 45, 229151],
 "park":["03", 229239, 207956],
 "t-p110":["03", 437240, 241100],
 "t-p111":["03", 678385, 230445],
 "t-p113":["03", 908875, 238235],
 "u-tower":["03", 1147156, 230416],
 "t-p114":["03", 1377617, 212912],
 "t-p115":["03", 1590574, 227152],
 "t-p116":["03", 1817771, 228063],
 "t-p117":["03", 2045879, 206616],
 "t-p119":["03", 2252540, 215461],
 "t-p120":["03", 2468046, 235449],
 "t-p122":["03", 2703540, 197006],
 "hayot":["03", 2900590, 223891],
 "oybek":["03", 3124525, 222906],
 "t-m073":["03", 3347476, 224827],
 "t-p556":["04", 45, 196041],
 "t-m076":["04", 196131, 199247],
 "t-m072":["04", 395423, 201868],
 "t-u2-45":["04", 597337, 199175],
 "t-m074":["04", 796557, 202126],
 "t-m075":["04", 998728, 195885],
 "t-p444":["04", 1194658, 207864],
 "t-m077":["04", 1402567, 202463],
 "t-p445":["04", 1605075, 193817],
 "t-p557":["04", 1798937, 231101],
 "t-p418":["04", 2030083, 228489],
 "t-m071":["04", 2258617, 217068],
 "t-p558":["04", 2475730, 219963],
 "t-p417":["04", 2695738, 218626],
 "t-p559":["04", 2914409, 236818],
 "t-u2-47":["04", 3151273, 228359],
 "t-u2-46":["05", 46, 219969],
 "mb-kislorod-200-69":["05", 220072, 240156],
 "t-p634":["05", 460273, 234865],
 "t-p635":["05", 695183, 229910],
 "t-p717":["05", 925138, 226457],
 "t-p774":["05", 1151640, 217193],
 "t-p775":["05", 1368878, 207586],
 "t-p718":["05", 1576509, 228654],
 "t-p539":["05", 1805208, 228014],
 "t-p550":["05", 2033267, 217331],
 "t-p543":["05", 2250643, 211608],
 "t-p540":["05", 2462296, 230684],
 "t-p549":["05", 2693025, 208854],
 "t-e019":["05", 2901924, 231213],
 "t-e020":["05", 3133182, 228030],
 "t-e021":["05", 3361257, 228372],
 "t-p541":["06", 45, 230744],
 "t-p538":["06", 230834, 206051],
 "t-e012":["06", 436930, 206243],
 "t-e013":["06", 643218, 225460],
 "t-e014":["06", 868723, 220412],
 "t-p544":["06", 1089180, 220398],
 "t-e015":["06", 1309623, 223851],
 "t-e016":["06", 1533519, 245999],
 "t-e017":["06", 1779563, 220347],
 "t-p584":["06", 1999955, 241139],
 "t-p585":["06", 2241139, 225849],
 "t-p753":["06", 2467033, 226331],
 "t-p812":["06", 2693409, 236838],
 "t-p754":["06", 2930292, 243032],
 "t-p586":["06", 3173369, 214955],
 "t-e023":["06", 3388369, 218957],
 "t-e024":["07", 45, 222122],
 "t-e025":["07", 222212, 217476],
 "t-e032":["07", 439733, 229881],
 "t-e028":["07", 669659, 230788],
 "t-e029":["07", 900492, 199524],
 "t-e026":["07", 1100061, 236607],
 "t-e033":["07", 1336713, 202097],
 "t-e027":["07", 1538855, 226596],
 "t-e030":["07", 1765496, 245565],
 "t-e034":["07", 2011106, 250368],
 "t-e031":["07", 2261519, 230681],
 "t-e035":["07", 2492245, 214630],
 "t-e036":["07", 2706920, 217526],
 "a-assalom-maxtumquli-35-57":["07", 2924511, 207533],
 "a-assalom-maxtumquli-36-52":["07", 3132109, 208057],
 "a-assalom-maxtumquli-36-86":["07", 3340231, 216098],
 "a-assalom-maxtumquli-37-81":["08", 65, 217026],
 "a-assalom-maxtumquli-47-13":["08", 217156, 229477],
 "a-assalom-maxtumquli-72-25":["08", 446698, 217777],
 "a-assalom-maxtumquli-73-54":["08", 664540, 219072],
 "a-assalom-maxtumquli-75-35":["08", 883677, 218204],
 "boulevard":["08", 1101929, 227281],
 "t-p306":["08", 1329255, 229638],
 "t-p307":["08", 1558938, 227939],
 "t-p308":["08", 1786922, 217590],
 "t-p309":["08", 2004557, 223223],
 "t-d67":["08", 2227824, 234376],
 "t-d72":["08", 2462244, 234062],
 "t-d91":["08", 2696350, 229969],
 "t-d100":["08", 2926364, 219395],
 "dc-gardens-g2-13":["08", 3145814, 219289],
 "t-p686":["08", 3365148, 224997],
 "t-p687":["09", 45, 222494],
 "t-p1121":["09", 222585, 228268],
 "t-p773":["09", 450898, 229987],
 "t-p688":["09", 680930, 231306],
 "t-p766":["09", 912281, 228527],
 "t-arc-sayram-30":["09", 1140862, 224836],
 "t-arc-sayram-31":["09", 1365752, 232221],
 "t-arc-sayram-32":["09", 1598027, 241060],
 "t-arc-sayram-33":["09", 1839141, 222857],
 "t-arc-sayram-34":["09", 2062052, 224246],
 "t-arc-sayram-35":["09", 2286352, 237321],
 "t-arc-sayram-36":["09", 2523727, 222384],
 "t-arc-diplomat-28":["09", 2746167, 216451],
 "t-arc-diplomat-31":["09", 2962674, 236297],
 "t-arc-diplomat-32":["09", 3199027, 217722],
 "t-arc-diplomat-33":["09", 3416805, 230569],
 "t-arc-diplomat-34":["10", 56, 236791],
 "t-arc-diplomat-35":["10", 236903, 227169],
 "t-arc-diplomat-29":["10", 464128, 235282],
 "t-arc-diplomat-27":["10", 699466, 247315],
 "t-arc-diplomat-30":["10", 946837, 225967],
 "a-pandora-42-6":["10", 1172857, 210165],
 "a-pandora-54-8":["10", 1383075, 237913],
 "a-mega-tower-35-9":["10", 1621044, 220682],
 "a-mega-tower-44-4":["10", 1841782, 220468],
 "a-mega-tower-57-1":["10", 2062306, 239764],
 "a-mega-tower-111-5":["10", 2302127, 236194],
 "a-ayvon-44":["10", 2538370, 226871],
 "a-ayvon-69-3":["10", 2765292, 239602],
 "a-ayvon-125-4":["10", 3004946, 228661],
 "a-ayvon-132-3":["10", 3233659, 229725],
 "t-p767":["10", 3463429, 223736],
 "t-p741":["11", 45, 222177],
 "t-p755":["11", 222267, 231082],
 "t-p595":["11", 453394, 241398],
 "t-orzular-69-8":["11", 694845, 233529],
 "t-p689":["11", 928419, 233687],
 "t-p690":["11", 1162151, 235373],
 "t-p691":["11", 1397569, 238959],
 "t-p692":["11", 1636573, 235562],
 "t-p693":["11", 1872180, 236216],
 "t-p694":["11", 2108441, 199939],
 "t-ocean-82-5":["11", 2308431, 234805],
 "t-ocean-95-6":["11", 2543287, 221832],
 "celebrity-66-4":["11", 2765172, 220785],
 "celebrity-33-a":["11", 2986010, 195082],
 "celebrity-33-b":["11", 3181145, 195752],
 "celebrity-34-3":["11", 3376950, 195006],
 "celebrity-35-8":["12", 53, 193783],
 "celebrity-38-1":["12", 193889, 189324],
 "celebrity-38-2-a":["12", 383268, 196313],
 "celebrity-38-2-b":["12", 579636, 194080],
 "celebrity-50-8":["12", 773769, 221117],
 "celebrity-60":["12", 994937, 238966],
 "celebrity-64-7":["12", 1233956, 224627],
 "celebrity-65-7":["12", 1458636, 209026],
 "celebrity-68":["12", 1667713, 216451],
 "celebrity-73":["12", 1884215, 215651],
 "celebrity-73-6":["12", 2099919, 211696],
 "celebrity-74-8":["12", 2311668, 217955],
 "celebrity-75-6":["12", 2529676, 215836],
 "celebrity-75":["12", 2745563, 228426],
 "celebrity-79-4":["12", 2974042, 222454],
 "celebrity-92-5":["12", 3196549, 232321],
 "celebrity-146-1":["13", 54, 218166],
 "celebrity-172-7":["13", 218274, 226301],
 "celebrity-98-9":["13", 444628, 231675],
 "celebrity-105-4":["13", 676357, 218682],
 "celebrity-119-9":["13", 895093, 227275],
 "celebrity-122-3":["13", 1122422, 232503],
 "celebrity-119-7":["13", 1354979, 221996],
 "celebrity-131-3":["13", 1577029, 221378],
 "celebrity-164-8":["13", 1798461, 216877],
 "celebrity-199-5":["13", 2015392, 247221],
 "celebrity-199-6":["13", 2262667, 217435],
 "celebrity-228-7":["13", 2480156, 252643],
 "celebrity-273-8":["13", 2732853, 245563],
 "oz-makon-56-31":["13", 2978469, 216740],
 "oz-makon-28-97":["13", 3195262, 204256],
 "oz-makon-29-16":["13", 3399571, 211760],
 "oz-makon-31-97":["14", 53, 214501],
 "oz-makon-33-05":["14", 214607, 212001],
 "oz-makon-37-44":["14", 426661, 221337],
 "oz-makon-36-38":["14", 648051, 221211],
 "oz-makon-37-56":["14", 869315, 218189],
 "oz-makon-39-82":["14", 1087557, 220797],
 "oz-makon-45-37":["14", 1308407, 223201],
 "oz-makon-50-41":["14", 1531661, 213437],
 "oz-makon-51-22":["14", 1745151, 229011],
 "oz-makon-61-39":["14", 1974215, 198116],
 "oz-makon-62-1":["14", 2172383, 201983],
 "oz-makon-75-09":["14", 2374419, 210854],
 "oz-makon-78-28":["14", 2585326, 211440],
 "oz-makon-36-41":["14", 2796819, 207475],
 "oz-makon-50-44":["14", 3004347, 218669],
 "gh-assalom-jomiy-56-14":["14", 3223077, 201887],
 "gh-assalom-jomiy-35-36":["15", 61, 208492],
 "gh-assalom-jomiy-41-21":["15", 208614, 225272],
 "gh-assalom-jomiy-64-33":["15", 433947, 230857],
 "gh-assalom-jomiy-68-72":["15", 664865, 198711],
 "gh-assalom-jomiy-82-38":["15", 863637, 217340],
 "gh-assalom-jomiy-84-5":["15", 1081037, 202706],
 "gh-assalom-jomiy-88-95":["15", 1283804, 249059],
 "gh-assalom-boglar-54-33":["15", 1532925, 209969],
 "gh-assalom-boglar-36-3":["15", 1742955, 222052],
 "gh-assalom-boglar-39-1":["15", 1965068, 213808],
 "gh-assalom-boglar-40-1":["15", 2178937, 212303],
 "gh-assalom-boglar-50-7":["15", 2391301, 214533],
 "gh-assalom-boglar-51-8":["15", 2605895, 223420],
 "gh-assalom-boglar-76-67":["15", 2829377, 204605],
 "gh-assalom-boglar-82-75":["15", 3034044, 208837],
 "gh-oz-zamin-59-75":["15", 3242937, 217862],
 "gh-oz-zamin-43-41":["16", 56, 219587],
 "gh-oz-zamin-44-18":["16", 219699, 220274],
 "gh-oz-zamin-51-55":["16", 440029, 221286],
 "gh-oz-zamin-56-6":["16", 661370, 232840],
 "gh-oz-zamin-58-67":["16", 894266, 208053],
 "gh-oz-zamin-59-46":["16", 1102375, 205296],
 "gh-oz-zamin-59-84":["16", 1307727, 238655],
 "gh-oz-mahal-63-17":["16", 1546438, 207938],
 "gh-oz-mahal-44-91":["16", 1754432, 229006],
 "gh-oz-mahal-52-73":["16", 1983494, 233390],
 "gh-oz-mahal-59-13":["16", 2216940, 212814],
 "gh-oz-mahal-65-04":["16", 2429810, 205524],
 "gh-oz-mahal-65-68":["16", 2635390, 192356],
 "gh-oz-mahal-75-77":["16", 2827802, 202940],
 "gh-oz-mahal-81-99":["16", 3030798, 202731],
 "gh-oz-mahal-85-02":["16", 3233585, 205300],
 "gh-oz-mahal-106-18":["17", 57, 211404],
 "gh-oz-mahal-110-87":["17", 211518, 212719],
 "gh-assalom-sohil-49-16":["17", 424298, 214974],
 "gh-assalom-sohil-28-79":["17", 639333, 211501],
 "gh-assalom-sohil-30-14":["17", 850895, 207493],
 "gh-assalom-sohil-31-51":["17", 1058449, 218198],
 "gh-assalom-sohil-33-51":["17", 1276708, 207756],
 "gh-assalom-sohil-40-87":["17", 1484525, 221422],
 "gh-assalom-sohil-42-78":["17", 1706008, 227223],
 "gh-assalom-sohil-53-9":["17", 1933291, 224150],
 "gh-assalom-havo-49-12":["17", 2157501, 217159],
 "gh-assalom-havo-40-78":["17", 2374720, 223737],
 "gh-assalom-havo-49-17":["17", 2598517, 219241],
 "gh-infinity-87-87":["17", 2817814, 229330],
 "gh-infinity-64-05":["17", 3047200, 243441],
 "gh-infinity-71-44":["17", 3290697, 223879],
 "gh-infinity-93-13":["18", 56, 229714],
 "gh-infinity-105-97":["18", 229827, 258441],
 "gh-dynasty-74-9":["18", 488322, 219277],
 "gh-dynasty-31-91":["18", 707654, 210103],
 "gh-dynasty-49":["18", 917809, 232261],
 "gh-dynasty-50-53":["18", 1150125, 213691],
 "gh-dynasty-51-61":["18", 1363871, 216413],
 "gh-dynasty-57-32":["18", 1580339, 221066],
 "gh-dynasty-58-4":["18", 1801459, 209821],
 "gh-dynasty-61-57":["18", 2011335, 209290],
 "gh-dynasty-62-65":["18", 2220680, 209972],
 "gh-dynasty-64-74":["18", 2430707, 226015],
 "gh-dynasty-65-82":["18", 2656777, 221474],
 "gh-dynasty-75-07":["18", 2878306, 210346],
 "gh-dynasty-92-85":["18", 3088707, 215342]
};
export function bindNrg({$,local:L,choose,chooseBuilder,ask,label,goToSection,showDialog,icons,selectRoom,signal}){
 const line=$('.ap-line'),content=$('.ap-interior'),below=$('.ap-below'),devs=$('.ap-devs');
 line.id='nrg-plan'; const box=make('div');box.id='nrg-projects';devs.before(make('style','',css),box);const message=make('div','pr-unavailable'),ready=make('p','pr-delivered');
 message.id='ap-unavailable';message.hidden=true;message.setAttribute('role','status');
 box.append(message,ready,devs);
 const filters=make('div','pr-filters'),searchBox=make('label'),search=make('input'),grid=make('div','pr-grid'),sub=make('div','pr-more'),total=make('span');
 search.type='search';search.autocomplete='off';searchBox.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';searchBox.append(search);filters.append(searchBox,total);devs.after(filters,grid,sub);filters.style.marginTop='1rem';
 const id=make('div','pr-id'),top=make('div','pr-lead'),ctrl=make('div','pr-choice'),rooms=make('div','pr-rooms'),nav=make('div','pr-nav'),linehint=make('div','pr-line');
 const back=action('',()=>goToSection('#nrg-projects',true));back.innerHTML=stamp+'<span></span>';top.append(back,$('.ap-copy'));line.replaceChildren(top,id,ctrl,linehint);ctrl.append(rooms,nav);
 const select=make('select'),skip=(delta)=>{let idx=(select.selectedIndex+select.length+delta)%select.length;select.selectedIndex=idx;select.onchange()};
 const prev=action('',()=>skip(-1)),next=action('',()=>skip(1));prev.innerHTML='<svg aria-hidden="true"><use href="#prev"/></svg>';next.innerHTML='<svg aria-hidden="true"><use href="#next"/></svg>';nav.append(prev,select,next);
 const shortcut=action('',()=>goToSection('#nrg-projects',true),'bi-link');shortcut.innerHTML=stamp+'<span></span>';$('.hero-copy').append(shortcut);
 const credit=make('div','pr-credit'),empty=make('section','pr-above'),example=make('div','pr-image-label'),kit=make('details','pr-kit');
 const tip=make('div','pr-specific');tip.hidden=true;$('.ap-help').after(credit,tip);line.after(empty);$('.ap-image').after(example);$('.ap-details p').after(kit);
 // Vite emits a separate, cacheable URL for each film. Node catalogue tests use no media.
 const tours=import.meta.env ? import.meta.glob('./tour-*.mp4',{eager:true,query:'?url',import:'default'}) : {};
 // Keep films independently playable. The range index is generated with the stored ZIPs.
 const packed=import.meta.env ? import.meta.glob('./reels-*.zip',{eager:true,query:'?url',import:'default'}) : {};
 async function movieURL([part,start,size],signal){
  const pack=packed['./reels-'+part+'.zip'];
  const response=await fetch(pack,{headers:{Range:'bytes='+start+'-'+(start+size-1)},signal});
  if(!response.ok)throw new Error('Tour download failed');
  const body=await response.blob();
  const offset=response.status===206?0:start;
  const film=body.slice(offset,offset+size,'video/mp4');
  if(film.size!==size||await film.slice(4,8).text()!=='ftyp')throw new Error('Invalid tour data');
  return URL.createObjectURL(film);
 }
 const tour=make('section','pr-tour');
 tour.id='flat-tour';tour.hidden=true;tip.after(tour);
 let releaseFilm;
 signal?.addEventListener('abort',()=>releaseFilm?.(),{once:true});
 function setTour(f){
  releaseFilm?.();releaseFilm=null;tour.hidden=true;tour.replaceChildren();
  const src=f&&tours['./tour-'+f.id+'.mp4'];
  const item=f&&filmOffsets[f.id];
  if(!src&&(!item||!packed['./reels-'+item[0]+'.zip']))return;
  const clip=make('video'),title=L(['Videotur','Видеотур'])+' · '+f.project+' · '+label(f);
  const heading=make('strong','',title);
  const note=make('p','',L(['Interyer tasvirlari mebel uslubini körsatadi.','Интерьеры показывают пример оформления.']));
  const exampleText=note.textContent;
  const button=action('▷  '+L(['Videotur','Видеотур'])+' · 14 '+L(['s','с']),()=>{
   goToSection('#flat-tour',true);
   loadFilm(true);
  },'pr-play');
  linehint.append(button);
  clip.muted=true;clip.defaultMuted=true;clip.playsInline=true;clip.loop=true;clip.controls=true;
  clip.preload='none';clip.setAttribute('aria-label',title);
  tour.setAttribute('aria-label',title);
  tour.append(heading,clip,note);tour.hidden=false;
  const auto=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
  const request=new AbortController();
  let io,resume=auto,pending=null,objectURL=null;
  function loadFilm(play){
   resume=play;
   if(clip.hasAttribute('src')){
    if(play)clip.play().catch(()=>{});
    return;
   }
   if(pending)return;
   tour.setAttribute('aria-busy','true');
   pending=(src?Promise.resolve(src):movieURL(item,request.signal)).then(url=>{
    if(request.signal.aborted){if(!src)URL.revokeObjectURL(url);return}
    if(!src)objectURL=url;
    clip.preload='metadata';clip.src=url;
    note.textContent=exampleText;
    if(resume)clip.play().catch(()=>{});
   }).catch(()=>{
    if(!request.signal.aborted)note.replaceChildren(action(L(['Videoni qayta yuklaş','Загрузить видео снова']),()=>loadFilm(true)));
   }).finally(()=>{if(!request.signal.aborted)tour.removeAttribute('aria-busy');pending=null});
  }
  if('IntersectionObserver' in window){
   io=new IntersectionObserver(([e])=>{
    if(!clip.isConnected)return;
    if(e.isIntersecting)loadFilm(resume);
    else if(clip.hasAttribute('src')){resume=!clip.paused;clip.pause()}
    else if(pending)resume=false;
   });
   io.observe(clip);
   if(location.hash==="#flat-tour"&&new URLSearchParams(location.search).get("flat")===f.id)loadFilm(auto);
  }else loadFilm(false);
  releaseFilm=()=>{
   request.abort();io?.disconnect();clip.pause();clip.removeAttribute('src');clip.load();
   if(objectURL)URL.revokeObjectURL(objectURL);
   tour.removeAttribute('aria-busy');button.remove();
  };
 }
 const showSketch=sketchPanel({$,L,showDialog,label,signal,selectRoom,openPlan});
 const dialog=make('dialog','pr-source-dialog'),close=make('button','circle dismiss'),zoom=make('button','pr-zoom-toggle'),wrap=make('div','pr-zoom-wrap'),big=make('img'),caption=make('div','pr-caption');
 close.type='button';close.dataset.close='';close.dataset.aria='close';close.innerHTML='<svg aria-hidden="true"><use href="#close"/></svg>';
 dialog.append(close,zoom,wrap,caption);wrap.append(big);below.after(dialog);big.referrerPolicy='no-referrer';
 function zoomed(on){wrap.classList.toggle('large',on);zoom.textContent=on?L(['Asl holat','Вписать']):L(['Kattalaştiriş','Увеличить']);zoom.setAttribute('aria-pressed',String(on))}
 function openPlan(url,text){
  zoomed(false);
  big.alt=caption.textContent=text;
  dialog.setAttribute('aria-label',text);
  big.src=url;
  showDialog(dialog);
 }
 zoom.onclick=()=>zoomed(!wrap.classList.contains('large'));big.onclick=zoom.onclick;
 const personal=make('div','pr-personal');
 personal.hidden=true;
 personal.setAttribute('aria-live','polite');
 sub.after(personal);
 let current,developer,filter='*',expanded=false;
 const count=p=>p.list.filter(f=>!f.empty&&!f.external).length;
 const numbers=n=>L([n+' ta çizma',n+' '+(n%10===1&&n%100!==11?'планировка':n%10>1&&n%10<5&&(n%100<11||n%100>14)?'планировки':'планировок')]);
 const fmtRooms=r=>r?L([r+' xonali',r+'-комн.']):L(['Maydon böyiça','По площади']);
 const coverage=group=>{
  const plans=group.reduce((sum,p)=>sum+count(p),0);
  return numbers(plans);
 };
 const own=()=>L(['Öz çizmangiz','Свой план']);
 const homeName=p=>p.name+(p.phase?' · '+L(p.phase):'');
 function renderGrid(){
  const query=matchKey(search.value),all=projects.filter(p=>p.developer===developer);
  const shown=query?projects.filter(p=>matchKey([homeName(p),p.developer,p.developer==='Golden House'?'Голден Хаус Голден Хоус':'',...p.district,p.aliases||''].join(' ')).includes(query)):all;
  const matches=query?byRequest.filter(d=>matchKey(d+' '+(searchAliases[d]||'')).includes(query)):[];
  const first=innerWidth<801?9:18,active=shown.indexOf(current?.group);
  let items=expanded||query?shown:shown.slice(0,first);
  if(active>=first&&!expanded&&!query)items[items.length-1]=current.group;
  const heading=query?L(['Qidiruv natijasi','Результаты поиска']):developer==='NRG-BI'?'BI Group':developer;
  line.hidden=content.hidden=below.hidden=!current||!message.hidden||active===-1;
  personal.hidden=!!current||!!query;
  ready.hidden=!shown.length;
  grid.hidden=!shown.length&&!matches.length;
  total.hidden=grid.hidden||!shown.length;
  const brief=shown.length?heading+' · '+shown.length+L([' ta majmua',' ЖК']):heading;
  $('.ap-count').textContent=brief;total.textContent=coverage(shown);
  grid.setAttribute('role','group');grid.setAttribute('aria-label',brief);
  grid.replaceChildren(...items.map(p=>{
   const b=action('',()=>{search.value='';filter='*';choose(p.selected);goToSection('#nrg-plan',true)});
   const hint=p.region!=='city'?L(p.district).split(' · ').pop():p.list[0].empty?own():coverage([p]);
   b.append(make('strong','',homeName(p)),make('span','',hint));
   b.setAttribute('aria-pressed',String(p===current?.group));b.title=homeName(p)+' · '+L(p.district);b.setAttribute('aria-label',homeName(p)+' · '+hint+(query?' · '+p.developer:''));return b;
  }));
  for(const d of matches){
   const b=action('',()=>chooseBuilder(d));
   b.append(make('strong','',d),make('span','',L(['Öz çizmangiz böyiça','По вашему плану'])));
   grid.append(b);
  }
  sub.replaceChildren();sub.hidden=false;
  if(query){sub.append(make('span','pr-count',grid.hidden?L(['Majmua topilmadi','Комплекс не найден']):brief),action(L(['Tozalaş','Сбросить']),()=>{search.value='';renderGrid();search.focus()}))}
  else if(shown.length>first){
   sub.append(action(expanded?L(['Kamroq körsatiş','Свернуть']):L(['Barça majmualar','Показать все ЖК'])+' ('+shown.length+')',()=>{expanded=!expanded;renderGrid();if(!expanded)goToSection('#nrg-projects',true)}),make('span','pr-count',L(['Tanlangan majmua','Выбран ЖК'])+' · '+current.project));
  }else sub.hidden=true;
 }
 search.oninput=renderGrid;
 function refresh(f,builder=f.developer){
  if(current?.group!==f?.group||search.value){filter='*';search.value='';if(developer!==builder)expanded=false}
  current=f;developer=builder;
  ready.textContent=developer==='Golden House'||f?.golden?L(['Topşirilgan uylardagi xonadonlar uçun mebel namunalari. Blok va rejani kadastr çizmasi bilan soliştiring.','Примеры меблировки для жильцов сданных домов. Сверьте корпус и планировку с кадастровым планом.']):L(['Katalogda faqat foydalanişga topşirilgan uylar va quriliş bosqiçlari körsatilgan.','В каталоге только сданные дома и очереди жилых комплексов.']);
  message.textContent=L(['Bu havoladagi xonadon katalogda yöq. Quyidan uyingizni tanlang.','Планировки по этой ссылке больше нет в каталоге. Выберите свой дом ниже.']);
  search.placeholder=L(['Majmua yoki tuman nomi','Название ЖК или района']);search.setAttribute('aria-label',search.placeholder);
  shortcut.lastChild.textContent=developerCount+L([' ta quruvçi · ',' застройщиков · '])+projects.length+L([' ta majmua',' ЖК']);
  back.lastChild.textContent=L(['Majmualar','Все ЖК']);renderGrid();
  if(!f){
   setTour(null);
   empty.hidden=true;
   const copy=make('div');
   copy.append(make('h3','',L(['Xonadoningiz çizmasi böyiça mebel','Мебель по вашему плану'])),
    make('p','',L(['Bu kompaniya uylarining tasdiqlangan çizmalari hozirça katalogda yöq. Majmua nomi va blok raqamini yozing, Telegramda xonadon çizmasini yuboring. Mebel narxini hisoblab beramiz.','Подтверждённых планировок этого застройщика пока нет в каталоге. Укажите название ЖК и номер блока, затем приложите план квартиры в Telegram. Мы рассчитаем стоимость мебели.'])));
   personal.replaceChildren(copy,action(L(['Narxni biliş','Получить расчёт']),()=>ask(null),'btn dark'));
   return;
  }
  const p=f.group;p.selected=f;
  tip.hidden=!f.planTip;
  tip.textContent=f.planTip?L(f.planTip):'';
  const status=link(L(['Topşirilgan ↗','Сдано ↗']),p.delivery);
  status.className='pr-status';
  status.title=L(['Uy topşirilgani haqida ma’lumot','Сведения о сдаче дома']);
  status.setAttribute('aria-label',status.textContent+' · '+status.title);
  id.replaceChildren(make('h3','',homeName(p)),make('span','pr-location',L(p.district)),...(f.celebrity||f.makon||f.golden?[]:[status]));
  empty.hidden=!f.empty;content.hidden=below.hidden=!!f.empty;ctrl.hidden=linehint.hidden=!!f.empty;
  const custom=!!(f.catalog||f.sketch);
  content.classList.toggle('pr-zone',!!f.catalog);content.classList.toggle('pr-view-sketch',!!f.sketch);credit.replaceChildren();example.hidden=!custom;kit.hidden=!f.span;
  example.textContent=L(['GIOMETRIE · Uslub namunasi','GIOMETRIE · Пример оформления']);
  if(f.empty){
    const b=action(L(['Çizmani yuboriş','Отправить свой план']),()=>ask(f,'all'),'btn dark');
    empty.replaceChildren(make('h3','',own()),make('p','',L(['Bu majmua uçun tasdiqlangan xonadon rejasi hozirça yöq. Telegram orqali çizma yoki ölçamli surat yuboring.','Для этого комплекса пока нет подтверждённой планировки. Пришлите чертёж или фото с размерами в Telegram.'])),b);return;
  }
  empty.replaceChildren();
  const list=p.list,all=[...list].sort((a,b)=>quantity(a)-quantity(b));
  if(filter!=='*'&&f.rooms!==filter)filter='*';
  const base=all;
  const choices=base.filter(x=>filter==='*'||x.rooms===filter);
  const counts=[...new Set(base.map(x=>x.rooms))].sort((a,b)=>(a||99)-(b||99));
  rooms.replaceChildren(make('span','',L(['Xonalar','Комнаты'])));
  for(const num of ['*',...counts]){
   const b=action(num==='*'?L(['Barçasi','Все']):num?String(num):L(['Soni noma’lum','Число не указано']),()=>{
     filter=num;const group=base.filter(x=>filter==='*'||x.rooms===filter);
     choose(group.includes(f)?f:group.find(x=>!x.external)||group[0]);
   });
   b.setAttribute('aria-pressed',String(num===filter));b.setAttribute('aria-label',num==='*'?L(['Barça xonalar','Все комнаты']):fmtRooms(num));rooms.append(b);
  }
  rooms.hidden=counts.length<2;
  prev.setAttribute('aria-label',L(['Oldingi xonadon','Предыдущая квартира']));next.setAttribute('aria-label',L(['Keyingi xonadon','Следующая квартира']));
  prev.disabled=next.disabled=choices.length<2;
  select.setAttribute('aria-label',L(['Maydon va xonalar','Площадь и комнаты']));
  select.replaceChildren(...choices.map(x=>new Option((x.unmeasured?L(['Maydon körsatilmagan','Площадь не указана']):x.area+L([' m²',' м²']))+(x.variant||'')+' · '+(x.studio?L(['Studiya','Студия']):(x.suite||x.overhead)&&!x.rooms?L(['Mebel','Мебель']):fmtRooms(x.rooms)),x.id)));
  select.value=f.id;select.onchange=()=>choose(choices[select.selectedIndex]);
  linehint.replaceChildren(make('span','',L(['Variant ','Вариант '])+(select.selectedIndex+1)+' / '+choices.length+' · '+numbers(count(p))));
  if(f.span)linehint.append(action(L(housePlans[f.id].part?['Qavat 3D','Этаж в 3D']:['Butun xonadon 3D','Вся квартира в 3D']),()=>{selectRoom(-1);goToSection('#furniture-sketches',true)},'pr-home3d'));
  setTour(f);
  if(f.span)linehint.append(action(L(['Xonalar böyiça','По зонам'])+' ('+(5+(f.extraPieces?.length||0))+')',()=>{selectRoom(0);goToSection('#furniture-sketches',true)}));
  if(f.span)linehint.append(action(L(['Mebel tarkibi','Состав мебели']),()=>{kit.open=true;goToSection('#pr-kit',true)}));
  if(f.celebrity||f.makon||f.golden)linehint.append(action(L(['Öz çizmamni yuboriş','Отправить свой план']),()=>ask(f,'all')));
  if(f.dims?.read&&f.dims.open&&f.dims.l) f.sizes[3]=String(f.dims.l).replace('.',',');
 }
 function draw(f){
  const canvas=$('.ap-drawing'),help=$('.ap-help');
  help.textContent=L(['Mebelni köriş uçun xonani tanlang.','Выберите зону, чтобы посмотреть мебель.']);
  canvas.replaceChildren();canvas.style.removeProperty('--ar');
  const text=f.project+' · '+label(f);
  if(f.sketch){
   canvas.innerHTML=f.svg;
   const svg=$('svg',canvas),bb=svg.viewBox.baseVal;canvas.style.setProperty('--ar',bb.width/bb.height);
   const legend=[0,3,1,2];
   svg.querySelectorAll('text').forEach(t=>{
    const i=legend[Number(t.textContent)-1];if(i===undefined)return;
    for(const m of [t,t.previousElementSibling].filter(Boolean)){m.style.cursor='pointer';m.onclick=()=>selectRoom(i,true)}
   });
   if(f.wardrobePoint){
    const pt=f.wardrobePoint,b=action('',()=>selectRoom(4,true),'ap-pin');
    b.dataset.pin=4;b.innerHTML=icons[4];b.style.left=pt[0]+'%';b.style.top=pt[1]+'%';
    b.setAttribute('aria-label',text+' · '+$('[data-zone="4"]').textContent);
    canvas.append(b);
   }
   help.textContent=L(f.notes);return;
  }
  const foot=[],info=captions[f.credit||f.conflict];
  if(info)foot.push(L(info)+(f.terrace?' · '+String(f.terrace).replace('.',',')+L([' m²',' м²']):''));
  if(f.planCode)foot.push(f.planCode,L(f.planCaption));
  // Keep apartment identifiers separate from the catalogue's verification notes.
  if(f.id==='dc-gardens-g2-13')foot.push(L(['G2 · 5-qavat · 13-xonadon','G2 · 5-й этаж · кв. 13']));
  if(f.id==='park')foot.push(L(['Çizmada 3 xona','На плане 3 комнаты']));
  if(f.diff)foot.push(L(['Çizmada 23 m², saytdagi kartada 28,1 m². Maydonni aniqlashtiramiz.','На плане 23 м², в карточке 28,1 м². Площадь требует уточнения.']));
  if(f.project==='Mufarrah')foot.push(L(['Nilufar Pulatova · 2019 yilgi interyer loyihasi.','Интерьерный проект Нилуфар Пулатовой, 2019 г.']));
  if(f.project==='Highland'&&!f.verified)foot.push(L(['Qavat rejasi','План этажа']));
  
  if(f.euro)foot.push(L(['Yevro reja','Европланировка']));
  credit.textContent=foot.join(' · ');
  function instead(){
   if(current!==f)return;
   const tabs=Array.from($('.ap-right').querySelectorAll('[data-zone]'));
   const study=proposalGrid(f,L,icons,tabs.map(t=>t.textContent),selectRoom);
   study.append(action(L(['Öz çizmamni yuboriş','Отправить свой план']),()=>ask(f,'all'),'pr-my-plan'));
   canvas.replaceChildren(study);
   help.textContent=L(['Mebel tafsilotlari uçun zonani tanlang.','Выберите зону, чтобы посмотреть мебель подробнее.']);
   study.querySelectorAll('[data-study]').forEach(b=>b.setAttribute('aria-pressed',tabs[Number(b.dataset.study)].getAttribute('aria-pressed')||'false'));
  }

  const frame=make('div','pr-frame'),img=make('img'),open=action('',()=>openPlan(img.src,text),'pr-enlarge');
  open.setAttribute('aria-label',L(['Çizmani kattalaştiriş','Увеличить план'])+' · '+text);img.alt=text;img.referrerPolicy='no-referrer';img.decoding='async';open.append(img);frame.append(open);canvas.append(frame);
  let retried=false;
  img.onerror=()=>{if(f.altImage&&!retried){retried=true;img.src=f.altImage}else instead()};
  img.onload=()=>{
   if(current!==f)return;
   frame.style.width='min(100%, '+(img.naturalWidth/img.naturalHeight*510)+'px)';
   img.style.width='100%';img.style.height='auto';img.style.maxHeight='none';
   const points=frame.dataset.model==='true'?[]:Object.assign([...(f.pins||[])],f.extraAnchors||{});
   if(frame.dataset.model!=='true'){
    const corrected={'t-e032':{1:[85,76]},'t-e028':{3:[81,80]},'t-e033':{2:[23,80]},
     't-m073':{1:[31,60],2:[52,29]},'t-d67':{0:[49,52],2:[52,30],1:[69,59]}};
    Object.assign(points,corrected[f.id]||{});
   }
   for(const [idx,pt] of points.entries()){
     if(!pt)continue;
     if(points.slice(0,idx).some(q=>q&&Math.hypot((q[0]-pt[0])*frame.clientWidth/100,(q[1]-pt[1])*frame.clientHeight/100)<34))continue;
     const b=action('',()=>selectRoom(idx,true),'ap-pin');b.dataset.pin=idx;b.innerHTML=icons[idx]||icons[1];b.style.left=pt[0]+'%';b.style.top=pt[1]+'%';
     const tab=$('[data-zone="'+idx+'"]');if(!tab)continue;b.setAttribute('aria-pressed',tab.getAttribute('aria-pressed'));b.setAttribute('aria-label',text+' · '+tab.textContent);frame.append(b);
   }
   help.textContent=L(['Çizmani kattalaştiriş uçun rasmni bosing.','Нажмите на план, чтобы увеличить.']);
  };
  if(f.pack){
    const saved=()=>{if(current===f&&frame.isConnected){if(f.image)img.src=f.image;else instead()}};
    packs[f.pack]().then(m=>{
      if(current!==f||!frame.isConnected)return;
      if(!m.default[f.id]){saved();return}
      img.src=m.default[f.id];
      if(f.otherView&&m.default[f.id+'-3d']){
        const controls=make('div','pr-replace');
        const swap=action('3D',()=>{
          const show3D=swap.textContent==='3D';
          swap.textContent=show3D?'2D':'3D';
          frame.querySelectorAll('.ap-pin').forEach(el=>el.remove());
          frame.dataset.model=String(show3D);
          img.src=m.default[f.id+(show3D?'-3d':'')];
        });controls.append(swap);credit.append(controls);
      }
    }).catch(saved);
  }
  else img.src=f.image;
 }
 kit.id='pr-kit';
 function updateKit(f,zone,name){
   if(!f.span)return;
   $('.ap-drawing').querySelectorAll('[data-study]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.study===zone)));
   showSketch(f,zone,name);
   const units=L(['mm','мм']),head=make('summary','',L(['Mebel tarkibi va ölçamlari','Состав и размеры мебели']));
   const ul=make('ul');
   f.span.forEach((mods,i)=>{
     const li=make('li',zone===i?'sk-current':'');
     li.append(make('strong','',name(i)+' · '),document.createTextNode(mods.join(' + ')+' '+units));
     ul.append(li);
   });
   const specs=f.suite||f.overhead;
   const table=specs[7],places=specs[8];
   const kind=f.kitchenShape==='island'?L(['Orol','Остров']):f.kitchenShape==='peninsula'?L(['Yarim orol','Полуостров']):L(['Stol','Стол']);
   const tableSize=(f.roundTable?'Ø '+table:table+' × '+(table>=1600?900:800))+' '+units;
   const dining=make('li');
   dining.append(make('strong','',kind+' · '),document.createTextNode(tableSize+' · '+places+L([' kişi',' чел.'])));
   ul.append(dining);
   const supplement=[];
   if(f.extraPieces){
    const extra=make('div','pr-extra');
    extra.append(make('strong','',L(['Qöşimça xonalar uçun taklif','Предложение для дополнительных комнат'])));
    for(const [j,[title,items]]of f.extraPieces.entries()){
     const names=[];
     for(let i=0;i<items.length;i+=2)names.push(L(items[i])+' — '+items[i+1].join(' × ')+' '+units);
     const open=action(L(title)+' · '+names.join(', '),()=>{selectRoom(j+5);goToSection('#furniture-sketches',true)});
     open.setAttribute('aria-pressed',String(j+5===zone));
     extra.append(open);
    }
    supplement.push(extra);
   }
   kit.replaceChildren(head,ul,...supplement,make('p','',L(['Modullar eni taxminiy. Devorlar, eşiklar va texnika joyini ölçab, yakuniy çizmani kelişamiz.','Размеры модулей ориентировочные. После замера стен, проёмов и техники согласуем итоговый чертёж.'])));
 }
 return {refresh,draw,updateKit};
}
