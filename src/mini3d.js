// Apartment furniture, modelled in millimetres. All placements use the centre
// of the reserved footprint, with the back of each piece towards negative Z.
export function miniature(s,type,w,d){
  const {box,cyl,tilt,at}=s
  const {min,max,round,PI}=Math
  const X=w/2,Z=d/2
  const ink='#303333',snow='#f8f4ea',fog='#dfd9ce',slate='#52686a'
  const rust='#b57655',moss='#768265',sand='#c6aa88',water='#abcbca'
  const sides=[-1,1]
  const disc=(x,y,z,r,h,m,top=r,n=10)=>cyl(x,y,z,r,h,m,top,n)
  const legs=(x,y,z,a,b,t,m)=>{
    for(const i of sides)for(const j of sides)
      box(x+i*(a-t)/2,y/2,z+j*(b-t)/2,t,y,t,m)
  }
  function vessel(x,y,z,r,m){
    disc(x,y+.64*r,z,r*.7,1.28*r,m,r)
    disc(x,y+1.5*r,z,r,.44*r,m,r*.46)
    disc(x,y+1.92*r,z,r*.46,.4*r,m)
  }
  function stack(x,y,z,a,b){
    box(x,y+19,z,a,38,b,'accent')
    box(x,y+51,z,a*.92,26,b*.95,'linen')
    box(x,y+91,z,a*.83,54,b*.91,rust)
  }
  function faucet(x,y,z,h){
    box(x,y+h/2,z,26,h,26,'metal')
    box(x,y+h-13,z+h*.27,26,26,h*.56,'metal')
    box(x,y+h-32,z+h*.54,26,45,26,'metal')
  }
  function chair(a,b,mat){
    legs(0,389,0,a*.87,b*.84,32,'walnut')
    box(0,420,0,a,62,b,mat)
    box(0,609,-b*.425,a*.94,394,b*.15,'wood')
    box(0,663,-b*.33,a*.88,245,b*.06,mat)
  }

  if(type==='K'||type==='k'){
    const full=type==='K', high=full?min(w*.27,600):0, run=w-high
    const start=-X+high, c=high/2
    const modules=full?max(2,round(run/570)):max(1,round(run/520))
    const bw=run/modules, sink=start+bw/2, hob=X-bw/2
    box(0,46,-15,w-42,92,d-66,'metal')
    if(full){
      const fx=-X+high/2
      box(fx,916,-19,high,1648,d-38,'wood')
      for(const [cy,h] of [[407,616],[1231,1008]]){
        box(fx,cy,Z-28,high-10,h,20,'oak')
        box(fx+high*.38,cy,Z-10,18,h*.49,19,'metal')
      }
      box(c,1110,-Z+11,run,520,22,'stone')
      const u=d*.375
      box(c,1540,-Z+u*.5,run,400,u,'wood')
      box(c,1334,-Z+u*.83,run-34,12,18,'light')
      for(let j=0;j<modules;j++){
        box(start+(j+.5)*bw,1540,-Z+u+8,bw-7,392,16,'cream')
      }
      box(hob,1314,-Z+u*.57,bw*.86,52,u*1.14,'metal')
    }
    box(c,466,-23,run,748,d-46,'wood')
    for(let j=0;j<modules;j++){
      const x=start+(j+.5)*bw
      box(x,465,Z-37,bw-7,736,18,j===1&&modules>2?'oak':'paint')
      box(x,793,Z-23,bw*.46,17,11,'metal')
      if(full&&j===modules-1){
        box(x,469,Z-19,bw*.9,580,17,'metal')
        box(x,435,Z-9,bw*.78,367,5,'glass')
        box(x,674,Z-6,bw*.76,24,12,'brass')
      }else if(!full||j>0){
        for(const y of [346,593])box(x,y,Z-27,bw-8,9,3,'walnut')
      }
    }
    box(c,862,0,run,44,d,'stone')
    if(full){
      const t=min(520,bw*.87)
      box(sink,888,d*.14,t,8,d*.52,'metal')
      box(sink,892,d*.14,t-33,5,d*.46,slate)
      disc(sink,896,d*.14,25,3,ink)
      faucet(sink,884,-d*.18,224)
      box(hob,891,d*.14,t,14,d*.54,'screen')
      const r=min(t*.19,d*.106)
      for(const i of sides)for(const j of sides){
        const x=hob+i*t*.231,z=d*(.14+j*.125)
        disc(x,900,z,r,4,'#99a1a0')
        disc(x,903,z,r*.79,3,ink)
      }
      if(modules>2){
        box(c,898,d*.12,bw*.56,28,d*.42,'oak')
        disc(c,944,d*.12,77,64,'ceramic',115)
      }
    }else if(run>390){
      box(c,901,0,min(380,run*.77),34,d*.65,'walnut')
      vessel(c-57,918,-27,55,'ceramic')
      vessel(c+59,918,31,40,'accent')
    }
    return
  }
  if(type==='B'||type==='b'||type==='C'){
    const both=type==='B', crib=type==='C'&&d<1600
    const side=both?min(480,w*.154):0,a=w-2*side
    const fabric=both?'accent':type==='C'?rust:slate
    if(crib){
      box(0,251,0,w,102,d,'oak')
      box(0,349,0,w-92,100,d-110,'linen',12)
      for(const i of sides){
        box(0,399,i*(Z-24),w,798,48,'wood')
        box(i*(X-19),765,0,38,55,d-96,'oak')
        for(let j=1;j<10;j++) box(i*(X-19),519,(j/10-.5)*(d-96),30,439,29,'cream')
      }
      box(0,435,-d*.29,w*.62,88,d*.21,'fabric',12)
      box(0,417,d*.17,w-105,42,d*.46,rust)
      box(0,448,0,w-107,20,d*.097,'linen')
      return
    }
    box(0,147,0,a*.87,294,d*.88,'walnut')
    box(0,245,30,a-12,226,d-60,'oak')
    box(0,484,-Z+55,a,968,110,'wood')
    const pads=both?4:2
    for(let j=0;j<pads;j++)box(a*((j+.5)/pads-.5),652,-Z+132,a/pads-9,559,50,'fabric',12)
    box(0,438,89,a-56,200,d-184,'linen',12)
    for(let i=0;i<(both?2:1);i++){
      const x=both?(i-.5)*a*.46:0
      tilt(x,616,-Z+398,-.18,0,0,()=>{
        box(0,0,0,a*(both?.41:.71),132,374,snow,13)
      })
      box(x,601,-Z+639,a*(both?.35:.58),122,199,i===0?fabric:sand,12)
    }
    box(0,548,d*.17,a-36,45,d*.61,fog)
    box(0,587,-d*.086,a-30,41,d*.08,'linen')
    box(0,589,d*.282,a-20,44,d*.245,fabric)
    for(let i=0;i<3;i++)box(0,614,d*(.18+i*.026),a-20,6,17,i===1?sand:'linen')
    for(let i of sides){
      box(i*(a/2-19),459,d*.282,18,266,d*.245,fabric)
      if(!both)continue
      const x=i*(X-side/2),z=-Z+246
      box(x,205,z,side*.74,410,328,'walnut')
      box(x,338,z,side-30,272,419,'wood')
      box(x,339,z+214,side-42,247,12,'oak')
      box(x,405,z+224,side*.41,15,9,'metal')
      box(x,489,z,side-15,30,435,'stone')
      if(i<0){
        disc(x,529,z,79,50,'brass')
        box(x,629,z,19,170,19,'brass')
        disc(x,736,z,119,144,'cream',82)
      }else stack(x,504,z,side*.62,176)
    }
    return
  }
  if(type==='S'||type==='A'){
    const single=type==='A', shade=single?'accent':'fabric'
    const arm=min(157,w*.16), center=w-2*arm, n=single?1:w>=2350?3:2
    box(0,91,0,w*.85,182,d*.79,'walnut')
    box(0,225,0,w,230,d,shade,12)
    box(0,502,-d*.398,w,528,d*.204,shade,12)
    for(const i of sides)box(i*(X-arm/2),418,d*.102,arm,417,d*.792,shade,12)
    for(let j=0;j<n;j++){
      const x=center*((j+.5)/n-.5)
      box(x,416,d*.132,center/n-12,156,d*.713,single?'accent':'#d5cabb',12)
      tilt(x,643,-d*.168,-.175,0,0,()=>{
        box(0,0,0,center/n-11,489,d*.202,shade,12)
      })
    }
    for(const i of single?[1]:sides){
      const b=min(331,center*.59)
      tilt(i*(center/2-b*.59),659,d*.07,-.23,0,i*.16,()=>{
        box(0,0,0,b,b,146,i===1?rust:'linen',12)
      })
    }
    return
  }
  if(type==='T'){
    const t=min(w*.8,1510), h=t*.5625
    box(0,69,0,w*.875,138,d*.77,'walnut')
    box(0,253,-7,w,334,d-14,'wood')
    for(let i of sides){
      box(i*w*.336,246,Z-10,w*.315,292,8,'cream')
      box(i*w*.336,337,Z-3,w*.122,17,6,'brass')
    }
    box(0,241,Z-10,w*.338,267,8,'metal')
    box(0,261,Z-3,w*.319,17,6,'oak')
    box(0,187,Z-3,w*.196,49,6,'glass')
    box(0,437,-d*.14,t*.51,34,d*.36,ink)
    box(0,531,-d*.176,101,154,38,ink)
    box(0,550+h/2,-d*.176,t,h,50,ink)
    box(0,550+h/2,-d*.176+27,t-28,h-31,7,'screen')
    box(0,455,d*.3,t*.56,70,d*.21,'metal')
    if(w>1200)vessel(-w*.431,420,d*.16,min(73,w*.055),'ceramic')
    return
  }
  if(type==='W'||type==='H'){
    const entry=type==='H', b=entry?min(w,w<970?w:600):0
    const a=w-b, h=entry?1560:1730
    if(a){
      const n=max(1,round(a/540)), span=a/n
      box(-b/2,49,-16,a-38,98,d-66,'walnut')
      box(-b/2,44+h/2,-20,a,h-88,d-40,'wood')
      for(let j=0;j<n;j++){
        const x=-X+(j+.5)*span
        box(x,h/2+29,Z-31,span-7,h-147,18,j===n-1?'oak':'cream')
        box(x+(j%2?-1:1)*(span/2-46),816,Z-13,18,521,26,'brass')
      }
    }
    if(entry){
      const x=X-b/2
      box(x,h/2,-Z+21,b,h,42,'oak')
      box(x-b*.107,993,-Z+49,b*.583,882,16,'brass')
      box(x-b*.107,993,-Z+61,b*.54,853,10,'mirror')
      for(let j=0;j<3;j++)box(x+b*.332,1290-j*205,-Z+103,44,44,122,'metal')
      box(x,207,-6,b,414,d-12,'wood')
      box(x,216,Z-9,b-20,336,6,'cream')
      box(x,307,Z-3,b*.33,18,6,'brass')
      box(x,450,22,b-9,72,d-57,'fabric',12)
    }
    return
  }
  if(type==='D'){
    const long=max(w,d), cross=min(w,d), pairs=long>=2250?3:2
    at(0,0,0,d>w?PI/2:0,()=>{
      const pitch=min(614,long/pairs), a=pitch*pairs-52, b=min(945,cross*.586)
      const roundTop=long<1630&&cross>long*.88
      disc(0,31,0,b*.34,62,'walnut',b*.31)
      disc(0,388,0,b*.245,652,'wood',b*.175)
      if(roundTop)disc(0,741,0,min(a,cross)*.34,54,'oak',min(a,cross)*.34,24)
      else box(0,741,0,a,54,b,'oak',13)
      const depth=min(486,cross*.32), size=min(451,pitch*.79)
      if(roundTop){
        for(let j=0;j<4;j++)at(0,0,0,j*PI/2,()=>{
          at(0,0,-(cross-depth)/2,0,()=>chair(size,depth,'fabric'))
        })
      }else{
        for(let i of sides)for(let j=0;j<pairs;j++){
          at((j-(pairs-1)/2)*pitch,0,i*(cross-depth)/2,i>0?PI:0,()=>{
            chair(size,depth,'fabric')
          })
        }
      }
      disc(0,778,0,142,20,'walnut',159)
      vessel(-39,788,0,80,'ceramic')
      disc(66,839,24,38,102,'brass')
    })
    return
  }
  if(type==='P'){
    const top=min(635,d*.56), depth=min(500,d*.44)
    const z=-Z+top/2,draw=min(w*.29,360)
    legs(0,712,z,w-82,top-80,51,'metal')
    box(0,735,z,w,46,top,'oak')
    box(X-draw*.5-64,491,z,draw,442,top-70,'wood')
    for(const i of sides)box(X-draw*.5-64,491+i*109,z+top/2-35,draw-9,209,15,'cream')
    const x=-draw*.38
    box(x,770,z+top*.12,min(w*.41,415),24,top*.45,'metal')
    tilt(x,899,z-top*.14,-.15,0,0,()=>{
      box(0,0,0,min(w*.41,415),273,17,'metal')
      box(0,0,11,min(w*.39,391),250,6,'screen')
    })
    if(w>730)stack(X-draw*.47,758,z,draw*.71,top*.34)
    at(-draw*.41,0,Z-depth/2,PI,()=>chair(min(467,w*.56),depth,'accent'))
    return
  }
  if(type==='L'){
    const r=min(d*.333,w*.218)
    box(0,8,0,w,16,d,'fabric')
    box(0,17,0,w-55,5,d-55,'#e3dacc')
    for(let i of sides){
      box(i*(X-83),21,0,13,4,d-82,'accent')
      box(i*(X-114),21,0,6,4,d-82,sand)
    }
    disc(-r*.46,200,0,r*.58,360,'wood',r*.51)
    disc(-r*.46,399,0,r,38,'stone',r,18)
    disc(r*1.015,143,r*.24,r*.47,246,'walnut',r*.42)
    disc(r*1.015,282,r*.24,r*.672,32,'wood',r*.672,14)
    stack(-r*.53,418,0,r*1.04,r*.73)
    disc(r*1.11,319,r*.27,r*.147,42,'ceramic',r*.265)
    return
  }
  if(type==='V'){
    const r=min(X,Z), h=min(r*3.55,1260)
    disc(0,h*.151,0,r*.385,h*.302,'ceramic',r*.51,12)
    disc(0,h*.303,0,r*.47,6,'walnut')
    box(0,h*.51,0,21,h*.42,21,'leaf')
    for(let i=0;i<11;i++) {
      const k=i/11, len=.92*r*(1-.28*k)
      at(0,h*(.358+k*.42),0,i*2.4,()=>{
        tilt(0,0,0,1.11-k*.72,0,0,()=>{
          disc(0,len*.23,0,6,len*.46,i%2?'leaf':moss,len*.18,6)
          disc(0,len*.73,0,len*.18,len*.54,['#819166','leaf','#57704a'][i%3],2,6)
        })
      })
    }
    return
  }
  if(type==='F'){
    const r=min(w*.447,d*.30),z=d*.161
    box(0,350,-d*.341,r*1.86,700,d*.318,'ceramic')
    box(0,708,-d*.341,r*1.92,16,d*.318,snow)
    disc(0,721,-d*.341,r*.18,11,'metal')
    disc(0,179,z-r*.32,r*.71,358,'ceramic',r*.61,16)
    box(0,323,z-r*.5,r*1.94,122,r*1.08,'ceramic')
    disc(0,348,z,r*.93,132,'ceramic',r,16)
    disc(0,428,z,r,28,snow,r,16)
    disc(0,443,z,r*.69,4,fog,r*.69,16)
    disc(0,447,z,r*.54,5,water,r*.54,16)
    return
  }
  if(type==='U'){
    box(0,424,0,w-33,699,d-50,'oak')
    box(0,804,0,w,60,d,'stone')
    for(const i of sides)box(0,429+i*164,Z-16,w-49,316,19,'wood')
    const r=min(w*.335,d*.334)
    disc(0,877,d*.081,r*.82,86,'ceramic',r,16)
    disc(0,921,d*.081,r*.81,5,'#d5d6ce',r*.81,16)
    disc(0,924,d*.081,20,4,'metal')
    faucet(0,834,-d*.34,230)
    box(0,1308,-Z+18,w*.86,727,36,'wood')
    box(0,1308,-Z+38,w*.8,681,11,'mirror')
    return
  }
  if(type==='X'){
    const a=min(w,d), b=max(w,d), bath=b>a*1.3
    at(0,0,0,w>d?PI/2:0,()=>{
      if(bath){
        box(0,227,0,a-48,454,b-48,'ceramic')
        box(0,454,0,a,63,b,snow,12)
        box(0,486,0,a*.82,9,b*.89,fog)
        box(0,492,0,a*.736,8,b*.822,water)
        box(0,527,b*.34,a*.51,62,b*.082,'fabric',12)
        faucet(0,485,-b*.46,216)
      }else{
        box(0,68,0,a,136,b,'stone')
        box(0,138,0,a-87,9,b-87,'ceramic')
        box(0,144,-b*.238,a*.54,6,37,'metal')
        box(0,814,-b*.408,25,1410,25,'metal')
        box(0,1507,-b*.267,27,27,b*.308,'metal')
        disc(0,1485,-b*.109,min(140,a*.18),25,'metal')
        box(0,821,-b*.385,202,65,64,'brass')
        for(const i of sides)box(-a/2+14,792,i*(b/2-15),28,1312,28,'metal')
        box(-a/2+14,1444,0,26,26,b,'metal')
        box(-a/2+14,179,0,26,86,b,'mirror')
      }
    })
  }
}
