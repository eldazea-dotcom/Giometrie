// Furniture sized by the same clear module widths as the elevations in cabinet.js.
// All coordinates are in millimetres. The cabinet fronts face +Z.
export function storage(s, f, z) {
  const {box,cyl,ball,rod,at,tilt,plant,books}=s
  const parts=f.span[z], width=parts.reduce((sum,b)=>sum+b,0)
  const left=-width/2, right=width/2, id=f.id
  const trim='#463831', leather='#92573b', dark='#27282a'
  s.yaw=.45
  s.pitch=.19

  function pull(x,y,z,h) {
    for(const yy of [y-h*.4,y+h*.4])
      rod([x,yy,z],[x,yy,z+29],7,'brass')
    rod([x,y-h*.5,z+29],[x,y+h*.5,z+29],10,'brass')
  }
  function satchel(x,y,z,w,h,d) {
    const body=h*.72
    box(x,y+body*.5,z,w,body,d,leather,Math.min(17,d*.25))
    box(x,y+body*.72,z+d*.5,w*.96,body*.46,10,'#a66c48')
    for (let k of [-1,1])
      rod([x+k*w*.23,y+body*.88,z],[x+k*w*.14,y+h-6,z],6,trim)
    rod([x-w*.14,y+h-6,z],[x+w*.14,y+h-6,z],6,trim)
    box(x,y+body*.52,z+d*.5+8,29,37,8,'brass')
  }
  function flutes(x,y,z,w,h,step=36) {
    const n=Math.max(1,Math.round(w/step)), pitch=w/n
    for(let i=0;i<n;i++) box(x+(i+.5-n/2)*pitch,y,z,pitch*.73,h,15,'wood')
  }
  // A capsule mirror, with the brass edge visible even along the semicircular ends.
  function mirror(x,y,z,w,h) {
    const len=h-w
    for(const [offset,mat] of [[0,'brass'],[9,'mirror']]){
      box(x,y,z+offset,w-2*offset,len,9,mat)
      for(const a of [-1,1])
        tilt(x,y+a*len*.5,z+offset,Math.PI/2,0,0,()=>{
          cyl(0,0,0,w/2-offset,8.9,mat,w/2-offset,48)
        })
    }
  }
  if(z===2) {
    const shoe=parts.length===1, b=parts.at(-1), tall=width-b
    const soft=!shoe||['oybek','boulevard','zamon'].includes(id)
    const H=shoe?1850:2350, top=shoe&&!soft?670:470, depth=shoe?300:540
    const x=right-b/2, rear=-depth/2, bench=shoe?300:445
    const center=rear+bench/2
    s.yaw=shoe?.48:.43
    if(tall) {
      const num=Math.ceil(tall/600), span=tall/num, cx=left+tall/2
      box(cx,40,-12,tall-36,80,depth-58,trim)
      box(cx,(H+80)/2,-11,tall,H-80,depth-22,'wood')
      box(cx,(H+80)/2,depth/2-21,tall-5,H-83,2,trim)
      for(let j=0;j<num;j++){
        const dx=left+span*(j+.5)
        box(dx,2138,depth/2-10,span-5,418,20,'oak',3)
        box(dx,1003,depth/2-10,span-5,1840,20,'oak',3)
        pull(dx+(j?-1:1)*(span*.5-51),1128,depth/2,548)
      }
      box(x,H-210,rear+204,b,420,408,'wood')
      box(x,H-210,rear+419,b-5,414,22,'cream',4)
      box(x,H-424,rear+356,b-55,8,12,'light')
    }
    const cap=shoe?H:H-420
    box(x,(cap+top)/2,rear+13,b,cap-top,26,'paint')
    const slats=shoe&&b===900?305:164
    box(right-slats/2,(cap+top)/2,rear+29,slats,cap-top,6,'walnut')
    flutes(right-slats/2,(cap+top)/2,rear+39.5,slats,cap-top,32)
    const mw=Math.min(396,b-slats-60)
    const mx=x-slats/2, mh=cap-top-(shoe?186:264)
    mirror(mx,(cap+top)/2+20,rear+30.5,mw,mh)
    const pegX=right-slats/2
    for(let j=0;j<3;j++) {
      const y=cap-234-j*217
      rod([pegX,y,rear+44],[pegX,y+14,rear+105],12,trim)
      rod([pegX,y+14,rear+104],[pegX,y+14,rear+119],29,'brass')
    }
    box(x,42,center-10,b-34,84,bench-48,trim)
    box(x,(top+84)/2,center-10,b,top-84,bench-20,'wood')
    const dh=(top-84)/2
    for(let j=0;j<2;j++){
      const y=84+dh*(j+.5)
      box(x,y,center+bench/2-10,b-5,dh-5,20,'oak',3)
      box(x,y+dh*.28,center+bench/2+4,b*.30,11,8,'brass',3)
    }
    const cw=b-(shoe&&b===900?300:0)
    if(soft){
      box(right-b+cw*.5,top+35,center+26,cw-14,70,bench-74,'fabric',30)
      box(right-b+cw*.5,top+27,center+bench/2-10,cw-62,4,4,'linen',1.8)
    }
    if(shoe&&b===900){
      const ty=top+298
      box(pegX,ty,rear+164,slats-12,22,240,'walnut',3)
      satchel(pegX,ty+11,rear+165,213,175,99)
    } else if(shoe) {
      // A shallow valet dish for keys.
      cyl(x-103,top+13,center+32,60,26,'ceramic',86)
      cyl(x-103,top+26,center+32,75,2,'stone')
      box(x-108,top+31,center+28,58,8,24,trim,3)
      box(x-70,top+31,center+28,21,5,10,'brass')
    }
    return
  }
  if(z===3) {
    s.yaw=.40
    s.pitch=.21
    const vitrine=id==='boulevard', openShelf=id==='qorasuv'
    const screenW=Math.min(1500,width*.84), screenH=screenW*9/16
    const tvX=vitrine?-135:0, tvY=1400-screenH/2
    const oakWidth=width*.29, cx=left+oakWidth/2
    box(0,1040,-193,width,1360,36,id==='zamon'?'walnut':'stone')
    box(cx,1070,-171,oakWidth,1300,8,'walnut')
    flutes(cx,1070,-159.5,oakWidth,1300,39)
    box(left+oakWidth+6,1070,-170,9,1294,10,'light')
    // Ventilated central equipment bay and two side drawers.
    box(0,77,0,width,22,350,'wood')
    box(0,409,0,width,22,350,'wood',3)
    box(0,243,-166,width,310,18,trim)
    let edge=left
    for(const [i,b] of parts.entries()) {
      const mid=edge+b/2
      if(i!==1){
        box(mid,243,-1,b,310,312,'wood')
        box(mid,243,165,b-5,303,20,'oak',3)
        box(mid,358,176,b*.43,14,4,trim)
        box(mid,355,181,b*.43,6,8,'brass')
      } else {
        for (const d of [-1,1]) box(mid+d*(b/2-9),243,9,18,310,332,'walnut')
        box(mid,248,9,b-36,17,332,'walnut')
        const w=Math.min(438,b-72)
        box(mid,159,0,w,104,280,dark,7)
        for(const d of [-1,1]) box(mid+d*w*.36,97.5,0,38,19,208,'metal')
        box(mid,159,141,w-6,96,5,'glass')
        rod([mid+w*.37,159,143],[mid+w*.37,159,158],29,'metal')
        box(mid,159,145,w*.26,7,4,'light')
        for(let n=0;n<9;n++)box(mid-w*.43+n*8,159,145,4,44,3,'metal')
        box(mid,283,33,w*.7,53,205,'metal',7)
        box(mid,284,136,w*.49,5,2,dark)
        box(mid,390,128,b-68,16,11,'light')
      }
      edge+=b
    }
    box(0,62,-8,width-100,8,13,'light')
    box(tvX,tvY,-126,screenW*.38,screenH*.6,98,'metal')
    box(tvX,tvY,-58,screenW,screenH,38,'#171a1a',9)
    box(tvX,tvY+3,-37,screenW-22,screenH-28,5,'screen',2)
    box(tvX,tvY-screenH/2+7,-38,47,4,3,'brass')
    const sound=Math.min(width*.52,865)
    box(tvX,463,69,sound,86,104,'#30302e',16)
    box(tvX,463,120,sound-22,62,5,'#444442',2)
    box(tvX,461,123,14,4,2,'light')
    if(vitrine){
      box(right-124,1060,-145,248,1280,60,'walnut')
      for(const a of [right-237,right-11]) box(a,1060,5,22,1280,240,'wood')
      for(let j=0;j<4;j++) {
        const y=736+318*j
        box(right-124,y,5,204,18,240,'oak')
        box(right-124,y-12,101,182,6,8,'light')
        if(j===0)books(right-124,y+9,4,140,190)
        if(j===1)ball(right-124,y+85,4,70,76,70,'ceramic')
        if(j===2)plant(right-124,y+9,6,181)
      }
    } else {
      plant(right-width*.098,420,51,Math.min(290,width*.16))
      if(openShelf){
        box(-148,1572,-99,841,21,106,'oak')
        books(-310,1582.5,-104,239,116)
      }
    }
    const bx=left+width*.11, bw=Math.min(width*.17,300)
    box(bx,440,47,bw,40,181,'accent',3)
    box(bx,476,47,bw*.89,32,161,'linen',2)
    cyl(bx,512,47,34,40,'brass',64)
    cyl(bx,533,47,57,2,trim)
    return
  }
  // Full-height wardrobes. Keep the carcass, lighting and plinth in both views.
  const corner=id==='qorasuv', sliding=id==='u-tower', mirrored=id==='boulevard'
  s.yaw=corner?.76:s.open?.33:.44
  s.pitch=corner?.28:.17
  function linenBox(x,y,w,m) {
    box(x,y+114,15,w,228,412,m,15)
    box(x,y+226,15,w+8,27,420,'linen')
    box(x,y+134,223,100,42,5,leather)
    box(x,y+134,226,72,22,2,'cream')
  }
  function coat(x,h,mat) {
    // Side view of a garment on a wooden hanger, with hook and sleeve.
    rod([x,1810,-8],[x,1730,-8],5,'brass')
    for(const sign of [-1,1]) {
      rod([x,1732,-8],[x,1657,-8+sign*198],11,'oak')
      rod([x,1649,-8+sign*158],[x,1607-h*.44,-8+sign*188],29,mat)
    }
    box(x,1654-h*.5,-8,71,h,351,mat,32)
    ball(x,1646,-8,36,58,159,mat)
    box(x,1637-h*.5,168,6,h-76,4,'#998878')
  }
  function folded(x,y,w,n,offset) {
    const colors=['fabric','linen','#857b6d','#eef0e9','accent']
    for(let j=0;j<n;j++){
      box(x+(j%2)*7,y+35+j*70,28,w-j*11,70,376,colors[(offset+j)%colors.length],22)
      box(x+(j%2)*7,y+21+j*70,216,w-j*11-50,3,2,'#a69887')
    }
  }
  function shoes(x,y){
    for(let sign of [-1,1]){
      const p=x+68*sign
      box(p,y+12,26,114,24,298,'#d2b79c')
      ball(p,y+53,27,56,42,147,trim)
      ball(p,y+75,-48,57,56,86,trim)
      ball(p,y+121,-58,38,11,46,'#191918')
    }
  }
  function run(indices,width) {
    const n=indices.length
    box(0,35,-15,width-50,70,498,trim)
    box(0,80,-12,width,20,576,'wood')
    box(0,2390,-12,width,20,576,'wood')
    box(0,1235,-291,width,2290,18,'walnut')
    for(const side of [-1,1])box(side*(width/2-10),1235,-3,20,2290,558,'wood')
    let start=-width/2
    for (const [j,i] of indices.entries()){
      const w=parts[i], cx=start+w/2
      const lo=start+(j===0?20:10), hi=start+w-(j===n-1?20:10)
      const span=hi-lo, x=(hi+lo)/2
      if(j>0)box(start,1235,-3,20,2290,558,'wood')
      start+=w
      if(!s.open) {
        const oak=j===n-1||n>=4&&j===0, front=sliding&&j%2?302:276
        const face=mirrored?'mirror':oak?'oak':'cream'
        box(cx,1235,front+12,w-5,2326,24,face,3)
        if(mirrored||sliding){
          for(let sign of [-1,1])box(cx+sign*(w/2-12),1235,front+26,19,2326,5,'brass')
          for(let y of [83,2387])box(cx,y,front+26,w-39,21,5,'brass')
        } else {
          const sign=(j%2===1||j===n-1)?-1:1
          pull(cx+sign*(w/2-55),1090,front+24,738)
          if(oak){
            const flutedWidth=w*.63
            flutes(cx-sign*(w*.5-flutedWidth*.5-19),1235,front+31.5,flutedWidth,2292,28)
          }
        }
        continue
      }
      const shelf=y=>box(x,y,-11,span,22,542,'oak')
      shelf(1965)
      linenBox(x,1976,span-78,i%2?'fabric':'#c8b49a')
      box(x,1949,219,span-36,10,14,'light')
      const hanging=i===0||i===3
      if(hanging) {
        rod([lo,1810,-8],[hi,1810,-8],15,'metal')
        for(let sign of [-1,1]){
          const a=x+sign*(span/2-12)
          rod([a,1810,-8],[a,1954,-8],9,'brass')
        }
        const colors=i===0?['accent','linen','#9e7658','fabric','cream']:['linen','fabric','accent','#97775d','cream']
        const count=span>495?5:4
        for(let k=0;k<count;k++)coat(x+(k-(count-1)/2)*96,(i?695:1120)+62*(k%3),colors[k])
        if(i===0){
          shelf(338)
          shoes(x,90)
        } else {
          shelf(537)
          linenBox(x,90,span-86,'fabric')
          folded(x,548,span-123,2,0)
        }
      } else {
        const drawers=i===1
        const levels=drawers?[849,1214,1579]:[119,484,849,1214,1579]
        levels.forEach((yy,k)=>{
          shelf(yy)
          if(k===0&&!drawers)shoes(x,yy+11)
          else if(yy===1214)satchel(x,yy+11,-6,span*.66,259,173)
          else if(yy===484)linenBox(x,yy+11,span-107,'fabric')
          else folded(x,yy+11,span*.71,yy===849?3:2,(i+k)%5)
        })
        if(drawers){
          const num=parts.length===2?2:3, dh=748/num
          for(let j=0;j<num;j++){
            const y=90+dh*(j+.5)
            box(x,y,-11,span-5,dh-6,510,'wood')
            box(x,y,253,span-6,dh-6,18,'cream')
            box(x,y+dh*.26,263,141,25,3,trim)
            box(x,y+dh*.26+9,269,141,7,9,'brass')
          }
        }
      }
    }
    if(sliding&&!s.open) for(let yy of [79,2391])box(0,yy,303,width,17,56,'metal')
  }
  if(corner) {
    // Separate the two returns by the cabinet depth to keep access to every bay.
    const a=parts[0]+parts[3], b=parts[1]+parts[2]
    at(300,0,-a/2,0,()=>run([1,2],b))
    at(-b/2,0,300,Math.PI/2,()=>run([0,3],a))
  } else run(parts.map((_,i)=>i),width)
}
