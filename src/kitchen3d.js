// All dimensions are in millimetres. Each cabinet has its own local front (+Z).
export function kitchen(s, f) {
  const {box, at, tilt, cyl, ball, rod, plant} = s;
  const widths = f.span[0], count = widths.length;
  const [, , , , , , , table, seats] = f.overhead || f.suite;
  const kind = f.kitchenShape, parallel = kind === 'parallel';
  const island = kind === 'island', peninsula = kind === 'peninsula';
  const corner = kind === 'corner' || island, bar = island || peninsula;
  const round = !!f.roundTable && !bar;
  const depth = round ? table : table >= 1600 ? 900 : 800;
  const ids = widths.map((_,i) => i);
  if (f.sharedRun && count === 4) ids.reverse();
  const split = corner || parallel ? (f.sharedRun ? Math.min(4,count-1) : Math.ceil(count/2)) : count;
  const sum = a => a.reduce((v,i) => v + widths[i], 0);
  const first = sum(ids.slice(0,split)), last = sum(ids.slice(split));
  const tower = count >= 5 && widths[count-1] === 600;
  const dark = '#333532', steel = '#95a09f', honey = '#d3ad75', clay = '#af6743';
  const quarter = Math.PI / 2;

  // Rotate or reflect the floor-plan axes before placing any cabinets.
  // In the untransformed plan the first run is at the left, the return below.
  function map(u,v) {
    if (corner && f.longAcross) [u,v] = [-v,-u];
    if (corner && f.upperCorner) v = -v;
    if (f.horizontal || peninsula) [u,v] = [v,f.horizontal === 'bottom' ? -u : u];
    return [f.kitchenRight ? -u : u,v];
  }
  function frame(u,v,du,dv,fn) {
    const [x,z] = map(u,v), [dx,dz] = map(du,dv);
    at(x,0,z,Math.atan2(dx,dz),fn);
  }
  const [cx,cz] = parallel ? map(.1,-1) : map(1,corner ? -.91 : -.41);
  s.yaw = Math.atan2(cx,cz);
  s.pitch = parallel ? .65 : corner ? .41 : .36;

  function oven(w,y,h,small=false) {
    box(0,y,584,w-8,h,28,'screen',7);
    box(0,y-54,599,w-86,h-167,5,'glass',2);
    if (small) {
      box(w/2-54,y,605,56,h-56,10,dark);
      cylDial(w/2-54,y-59,17);
    } else {
      for(const sign of [-1,1]) cylDial(sign*(w/2-80),y+h/2-51,24);
      box(0,y+h/2-50,603,74,21,8,'light');
    }
    box(0,y+h/2-102,620,w-104,20,39,'metal',5);
  }
  function cylDial(x,y,r) {
    tilt(x,y,611,quarter,0,0,()=>cyl(0,0,0,r,24,'brass'));
  }
  function tall(w,fridge) {
    box(0,1245,285,w-2,2310,570,'wood');
    const panel = (bottom,top) => box(0,(bottom+top)/2,584,w-7,top-bottom-5,28,'oak');
    panel(1985,2400);
    if(fridge) {
      panel(90,715);
      panel(715,1985);
      const x = w/2-56;
      for (const [y,h] of [[488,320],[1056,510]]) {
        box(x,y,627,17,h,18,'brass',6);
        for(const d of [-1,1]) box(x,y+d*(h/2-26),609,15,15,24,'brass');
      }
    } else {
      panel(90,586);
      oven(w,886,590);
      oven(w,1392,406,true);
      panel(1599,1985);
    }
  }

  // Stone cutout, inset metal sink and a swan-neck mixer.
  function sink(w) {
    const bw=w-120;
    for(const j of [-1,1]) {
      box(j*(w/2-30),882,300,60,36,600,'stone');
      box(j*(bw/2-8),880,335,16,32,390,steel);
    }
    box(0,882,70,bw,36,140,'stone');
    box(0,882,565,bw,36,70,'stone');
    for(const z of [148,522]) box(0,880,z,bw-32,32,16,steel);
    box(0,865,335,bw-32,2,358,'#647473');
    cyl(0,867,391,28,3,'metal');
    cyl(0,916,92,31,32,'brass');
    cyl(0,1035,92,15,212,'brass');
    let prev=[0,1140,92];
    for(let i=1;i<=8;i++) {
      const a=Math.PI*i/8;
      const next=[0,1140+106*Math.sin(a),198-106*Math.cos(a)];
      rod(prev,next,15,'brass');
      prev=next;
    }
    cyl(0,1116,304,18,55,'brass');
    rod([0,962,92],[69,988,92],9,'brass');
    cyl(-w*.33,971,110,38,142,'ceramic');
    cyl(-w*.33,1055,110,17,26,'metal');
    box(-w*.33+17,1071,110,58,8,13,'metal');
  }
  function stove(w) {
    box(0,906,296,w-46,12,485,'screen',5);
    const wide=w>440;
    for (const x of wide?[-w*.216,w*.216]:[0]) for(const z of [172,384]) {
      const radius=(x<=0)===(z===172) ? 96 : 78;
      cyl(x,913,z,radius,2,steel,radius,32);
      cyl(x,915,z,radius-4,2,'screen',radius-4,32);
    }
    for(let i=-1;i<=1;i++) cyl(i*33,914,508,6,3,i===1?clay:steel);
    const x=wide?w*.216:0;
    cyl(x,973,172,78,114,'metal',93,32);
    cyl(x,1036,172,96,14,'cream',89,32);
    cyl(x,1054,172,17,26,'brass');
    rod([x-69,979,172],[x-(wide?212:115),1034,216],14,'walnut');
  }
  function shelves(w) {
    box(0,1741,14,w,474,28,'walnut');
    for(const j of [-1,1])box(j*(w/2-10),1741,176,20,474,316,'wood');
    for(const y of [1515,1744])box(0,y,175,w-40,22,318,'wood');
    for(const [x,h] of [[-92,143],[45,110]]){
      cyl(x,1526+h/2,200,50,h,'ceramic');
      cyl(x,1536+h,200,51,20,'oak');
    }
    for(let i=0;i<3;i++)cyl(34,1783+i*31,170,62,56,i===1?'cream':'ceramic',110);
  }
  function prep(w) {
    box(-w*.17,1056,55,Math.min(250,w*.51),312,35,'oak',16);
    box(-w*.17,1232,55,52,66,28,'oak',11);
    box(-w*.17,918,241,Math.min(300,w*.54),36,230,'wood',15);
    cyl(-w*.17,986,242,56,100,'ceramic',67);
    cyl(-w*.17,1037,242,56,3,'#72513c');
    plant(w*.25,900,146,Math.min(330,w*.56));
  }
  function module(i) {
    const w=widths[i];
    box(0,45,254,w-2,90,508,dark);
    if(i===0 || (tower && i===count-1)) return tall(w,i===0);
    const basin=i===(f.swapFixtures?3:1), hob=i===(f.swapFixtures?1:3);
    box(0,477,283,w-2,774,566,'wood');
    box(0,1200,8,w-1,600,16,'stone');
    if(basin) sink(w);
    else {
      box(0,882,300,w,36,600,'stone');
      if(hob) stove(w);
      else if(i===2) prep(w);
      else {
        cyl(0,931,210,86,62,'ceramic',117);
        for(let j=-1;j<=1;j++)ball(j*51,968,211+j*j*35,38,39,38,j?'#b9a249':'#9b4534');
      }
    }
    const door=(x,y,b,h,m)=>box(x,y,580,b-6,h-7,28,m);
    const face=i===2?'oak':'paint';
    if(hob && !tower && w>=550) {
      oven(w,539,592);
      door(0,165,w,148,face);
    } else if(basin || w<430) {
      const n=w>500?2:1;
      for(let j=0;j<n;j++)door((j-(n-1)/2)*w/n,465,w/n,750,face);
    } else {
      for(const [y,h] of [[255,330],[548,256],[758,164]])door(0,y,w,h,face);
    }
    box(0,848,582,w-6,14,26,dark);
    box(0,833,600,w-34,11,15,'brass');
    box(0,2193,267,w-2,414,534,'wood');
    const n=w>640?2:1;
    for(let j=0;j<n;j++)doorUpper((j-(n-1)/2)*w/n,w/n);
    function doorUpper(x,width) {
      box(x,2193,547,width-6,406,26,'cream');
    }
    if(i===2) shelves(w);
    else {
      box(0,1741,154,w-2,478,308,'wood');
      box(0,1741,321,w-6,471,26,'cream');
      if(hob) box(0,1484,196,w-18,36,384,'metal');
    }
    box(0,hob?1460:1496,292,w-18,12,23,'light');
  }
  let offset=0;
  ids.forEach((i,j)=>{
    if(j===split)offset=0;
    const center=offset+widths[i]/2;
    if(j<split) frame(0,center,1,0,()=>module(i));
    else if(parallel) frame(2300,center,-1,0,()=>module(i));
    else frame(600+center,first+600,0,-1,()=>module(i));
    offset+=widths[i];
  });
  if(corner) {
    frame(0,first+300,1,0,()=>{
      box(0,432,300,600,864,600,'wood');
      box(0,882,300,600,36,600,'stone');
      box(0,1200,8,600,600,16,'stone');
      box(0,1740,166,600,480,332,'oak');
      box(0,2190,280,600,420,560,'cream');
      plant(0,900,265,375);
    });
    frame(300,first+600,0,-1,()=>box(0,1200,8,568,600,16,'stone'));
  }

  function chair(x,z,a) {
    at(x,0,z,a,()=>{
      const h=bar?628:420;
      for(const i of [-1,1])for(const j of [-1,1])
        rod([i*166,5,j*163],[i*127,h,j*120],19,'walnut');
      if(bar) {
        cyl(0,h+28,0,181,64,'fabric',180,32);
        rod([-156,218,-154],[156,218,-154],12,'brass');
        return;
      }
      box(0,406,0,366,45,357,'wood',19);
      box(0,451,-8,399,74,387,'fabric',35);
      for(const i of [-1,1])rod([i*156,407,148],[i*167,767,211],16,'walnut');
      tilt(0,717,193,-.155,0,0,()=>{
        box(0,0,0,418,211,68,'accent',32);
        box(0,0,-31,385,193,36,'fabric',17);
      });
    });
  }
  function dining() {
    const y=bar?900:750;
    if(bar){
      box(0,430,-125,table-110,860,depth-320,'oak');
      box(0,880,0,table,40,depth,'stone',12);
      for(let j=0;j<seats;j++)chair(table*((j+.5)/seats-.5),depth/2+145,0);
    }else if(round){
      cyl(0,730,0,table/2,40,'oak',table/2,54);
      cyl(0,355,0,table*.25,710,'walnut',table*.126,36);
      cyl(0,13,0,table*.255,26,'brass',table*.255,36);
      for(let i=0;i<seats;i++){
        const a=i*Math.PI*2/seats;
        chair(Math.sin(a)*(table/2+155),Math.cos(a)*(table/2+155),a);
      }
    }else{
      box(0,726,0,table,48,depth,'oak',23);
      for(const j of [-1,1]){
        box(j*table*.29,351,0,96,702,depth*.62,'walnut',14);
        for(const i of [-1,1])chair(table*.25*i,j*(depth/2+155),j===1?0:Math.PI);
        if(seats>4)chair(j*(table/2+155),0,quarter*j);
      }
      box(0,326,0,table*.58-96,63,65,'wood');
    }
    if(!round) box(0,y+2,0,table-158,4,248,'linen');
    cyl(0,y+16,0,135,23,'walnut',144,32);
    cyl(-50,y+98,0,61,142,'ceramic',46);
    cyl(-50,y+185,0,27,34,'ceramic');
    for(const j of [-1,0,1]){
      const tip=[-50+j*70,y+351-Math.abs(j)*28,j*38];
      rod([-50,y+193,0],tip,4,'leaf');
      ball(...tip,30,42,31,j?'#b88350':'#b56740');
    }
    cyl(72,y+74,12,37,91,'cream');
    cyl(72,y+121,12,30,4,clay);
  }
  const gap=f.dineElsewhere?1070:720;
  if(peninsula) frame(table/2,first+depth/2,0,1,dining);
  else if(parallel) frame(1150,Math.max(first,last)+gap+depth/2+360,0,1,dining);
  else if(f.horizontal) frame(600+gap+depth/2+350,first/2,1,0,dining);
  else {
    const x=600+gap+table/2+(round||seats>4?350:0);
    const z=corner ? Math.min(first/2,first-gap-depth/2-(island?0:350)) : first/2;
    frame(x,z,0,1,dining);
  }
}
