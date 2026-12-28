// Furniture studies in millimetres. The back edge of each local group is at z=0.
export function sleep(s, f, z) {
  const {box, cyl, ball, rod, at, tilt, books, plant} = s;
  const both = [-1,1];
  const clay = '#bd8265', sand = '#dec5a6', sage = '#728d81';
  const flax = '#d3c4b3', piping = '#c7b69f', moss = '#44635d';
  s.yaw = .49;
  s.pitch = .38;

  function rug(x,cz,w,d) {
    box(x,5,cz,w,10,d,'#c6b69f',4);
    box(x,11,cz,w-24,4,d-24,'#e1d4bd');
    for (const dir of both) {
      for (const i of [0,1]) {
        const offset = 58+i*21, ink = i ? '#f6ebd9' : '#ae9884';
        box(x,14,cz+dir*(d/2-offset),w-2*offset,2,i?10:5,ink);
        box(x+dir*(w/2-offset),14,cz,i?10:5,2,d-2*offset,ink);
      }
    }
  }

  // Wrapped runner, with the stitched borders continuing around both sides.
  function linen(w, start, end, top, tone, compact=false) {
    box(0,top-44,(end+start)/2,w-12,88,end-start,'linen',42);
    box(0,top+10,start+54,w-22,56,155,'white',26);
    box(0,top+39,start+88,w-89,3,5,piping);
    const center = end-402;
    box(0,top+18,center,w+8,38,354,tone,18);
    for (const side of both) {
      box(side*(w/2-8),top-78,center,24,191,350,tone,10);
      if (!compact) {
        for (let k=-4;k<=4;k++)
          rod([side*(w/2-8),top-170,center+33*k],
              [side*(w/2-9),top-202-(k%2)*6,center+33*k+5],4,piping);
      }
      for (const [offset,width,color] of [[121,6,sand],[142,13,'cream']]) {
        const z0=center+side*offset;
        box(0,top+38,z0,w-30,3,width,color);
        if(!compact) for(const edge of both)
          box(edge*(w/2+5),top-78,z0,3,164,width,color);
      }
    }
  }

  function pillows(w,base,tone) {
    const n=w<1250?1:2, pw=(w-70)/n;
    for(let i=0;i<n;i++) {
      const dir=i===0?-1:1, x=(i-(n-1)/2)*pw;
      tilt(x,base+142,246,-.39,dir*.035,dir*.027,()=>{
        box(0,0,0,pw-29,343,182,'white',87);
        box(0,0,0,pw-21,354,9,'cream',4);
      });
      tilt(x*.91,base+112,420,-.31,-dir*.11,dir*.043,()=>{
        box(0,0,0,pw*.75,258,147, n===1?sand:'fabric',70);
      });
    }
    if(n===2) {
      tilt(0,base+92,526,-.18,0,0,()=>{
        box(0,0,0,w*.33,195,132,tone,64);
        for(const edge of both) box(edge*w*.115,0,67,6,142,3,sand);
      });
    }
  }

  function sideUnit(x,w,side) {
    at(x,0,0,0,()=>{
      // Narrow oak battens behind suspended two-drawer cabinets.
      box(0,722,14,w,1076,28,'walnut');
      const count=Math.floor(w/31);
      for(let k=0;k<count;k++)
        box((k-(count-1)/2)*w/count,720,34,w/count-6,1068,14,'oak');
      box(0,383,209,w-6,304,350,'walnut',7);
      for(let i=0;i<2;i++){
        const y=306+149*i;
        box(0,y,381,w-14,143,18,'oak',6);
        rod([-46,y+27,399],[46,y+27,399],6,'brass');
        for (const u of both) rod([42*u,y+27,390],[42*u,y+27,399],5,'brass');
      }
      box(0,544,214,w-3,18,358,'stone',6);
      // Cantilevered globe light.
      box(0,1215,52,50,55,24,'brass',5);
      rod([0,1215,62],[0,1215,217],7,'brass');
      rod([0,1215,217],[0,912,217],4,'metal');
      cyl(0,904,217,20,43,'brass');
      ball(0,813,217,74,76,74,'light');
      if (side===1) {
        cyl(22,559,231,83,12,'walnut');
        cyl(22,612,231,50,95,'ceramic',40);
        cyl(22,660,231,36,4,'cream');
        rod([22,662,231],[22,672,231],2,'metal');
      } else {
        at(0,553,202,-.12,()=>{
          box(0,13,0,150,26,205,moss);
          box(4,13,3,146,17,202,'cream');
          box(0,37,0,134,21,182,clay);
          box(4,37,3,129,15,179,'white');
        });
      }
    });
  }

  function bed(w,d,side=0,tone='accent') {
    const main=side>0, head=main?1260:w<1250?895:1070;
    const surface=main?499:464;
    box(0,58,d/2+8,w-156,116,d-196,'metal',14);
    box(0,226,d/2+24,w,230,d-48,'oak',28);
    box(0,341,d/2+29,w-48,9,d-90,'walnut');
    box(0,head/2+75,29,w,head-150,58,'wood',24);
    const count = main?6:3;
    const panel=(w-74)/count;
    for(let j=0;j<count;j++)
      box((j-(count-1)/2)*panel,(head+330)/2,78,panel-5,head-406,78,
          w<1250?tone:'fabric',32);
    box(0,(surface+345)/2,(d+88)/2,w-40,surface-345,d-140,'white',43);
    pillows(w,surface,tone);
    linen(w,654,d+2,surface+85,tone,!main);
    if (main) {
      for (const dir of both) sideUnit(dir*(w+side)/2,side,dir);
      box(0,head-20,60,w-94,6,5,'brass');
      box(0,195,d+1,w-84,5,4,'walnut');
    }
  }

  function couch(w,d,opened=false) {
    const depth=opened?910:d, a=opened?144:158, count=opened?2:3;
    const seat=(w-2*a)/count;
    const upholstery=opened?'fabric':'accent';
    for (const side of both) for (const loc of [80,depth-80])
      cyl(side*(w/2-90),62,loc,22,124,'metal',29);
    box(0,162,depth/2,w-53,117,depth-21,'walnut',27);
    box(0,256,depth/2,w-18,168,depth-10,upholstery,56);
    box(0,486,91,w-94,697,182,upholstery,75);
    for (const side of both) {
      box(side*(w-a)/2,399,depth/2+24,a,461,depth-58,upholstery,63);
      box(side*(w-a)/2,624,depth/2+23,a-58,12,depth-180,upholstery,6);
    }
    for (let i=0;i<count;i++) {
      let x=(i-(count-1)/2)*seat;
      box(x,387,(depth+183)/2,seat-5,161,depth-184,opened?'linen':sage,55);
      tilt(x,669,246,-.19,0,0,()=>{
        box(0,0,0,seat-7,518,185,upholstery,86);
      });
    }
    for(const side of both){
      tilt(side*(w/2-a-181),589,446,-.30,-side*.21,side*.18,()=>{
        box(0,0,0,304,297,157,side>0?'cream':clay,72);
        box(0,0,0,309,302,8,side>0?sand:flax,4);
      });
    }
    if(opened){
      box(0,127,1441,w-164,230,980,'metal',10);
      box(0,264,1452,w-26,167,1083,'oak',32);
      box(0,384,1454,w-20,121,1086,'cream',45);
      linen(w,874,d,478,'accent');
    }
  }

  function storage(w,d,open) {
    const h = open?1840:2190;
    box(0,52,d/2,w-70,103,d-77,'walnut');
    box(0,(h+90)/2,12,w,h-90,24,'wood');
    for(const edge of both) box(edge*(w/2-11),(h+90)/2,d/2,22,h-90,d,'oak');
    for(const y of [101,h-11]) box(0,y,d/2,w-44,22,d,'oak');
    if(!open) {
      const n = w>1450?4:2, width=(w-44)/n;
      box(0,(h+90)/2,d-25,w-44,h-135,8,'walnut');
      for(let i=0;i<n;i++) {
        const x=(i-(n-1)/2)*width, hand=x+(i%2?-1:1)*(width/2-44);
        box(x,(h+90)/2,d-10,width-5,h-140,20,'paint',5);
        box(x,1824,d+1,width-5,6,3,'walnut');
        for(const y of [738,1338]) rod([hand,y,d],[hand,y,d+28],8,'brass');
        rod([hand,724,d+28],[hand,1352,d+28],9,'brass');
      }
      return;
    }
    const n=w>1400?3:2, cell=(w-22)/n;
    for(let k=1;k<n;k++)
      box(-w/2+11+cell*k,965,d/2,22,h-134,d,'oak');
    for(let i=1;i<=4;i++)
      box(0,102+i*343,d/2,w-44,22,d-2,'oak');
    for(let k=0;k<n;k++) {
      const x=(k-(n-1)/2)*cell;
      box(x,273,d-9,cell-27,318,18,'wood',5);
      box(x,387,d+3,84,9,10,'brass');
      for (let i=1;i<=4;i++) {
        const y=113+i*343;
        if((k+i)%2===1) books(x,y,d*.62,cell*.70,247);
        else if(i===4 && k===0) plant(x,y,d*.58,245);
        else if((i+k)%4===0) {
          ball(x,y+84,d*.55,87,88,87,'ceramic');
          cyl(x,y+173,d*.55,42,56,'ceramic',33);
          cyl(x,y+202,d*.55,24,2,'walnut');
        } else {
          for(let j=0;j<4;j++)
            box(x+(j%2?9:-6),y+17+34*j,d*.57,cell*.56-j*8,33,d*.61,[clay,'cream',moss,'linen'][j]);
        }
      }
    }
  }

  function desk(w,d) {
    const pc=Math.min(516,w*.48);
    box(0,737,d/2,w,36,d,'oak',12);
    for(const i of both) {
      const x=i*(w/2-44);
      box(x,368,d/2,37,701,d-55,'wood');
      box(x,10,d/2,46,20,d-20,'metal');
    }
    box(0,600,46,w-112,189,21,'wood');
    box(0,675,d-89,w-152,83,116,'paint');
    box(0,710,d-28,w-166,8,6,'walnut');
    box(0,762,121,156,14,120,'metal',6);
    box(0,875,110,42,214,28,'metal');
    box(0,1007,131,pc,pc*.625,35,'metal',15);
    box(0,1010,150,pc-23,pc*.625-27,4,'screen');
    box(0,949,153,pc*.61,7,3,'#8b9c9b');
    box(0,764,d*.61,322,18,114,'ceramic',8);
    for(let i=0;i<4;i++) box(0,774,d*.61-32+i*20,i===3?156:292,3,10,'#bcb5aa');
    ball(227,767,d*.62,30,18,47,'white');
    at(151-w/2,755,d*.63,-.14,()=>{
      box(0,10,0,157,20,212,sage);
      box(1,10,4,151,13,210,'cream');
      box(-50,21,0,5,3,206,'walnut');
      rod([47,25,-71],[47,25,72],5,'brass');
    });
    cyl(w/2-103,819,114,43,128,'ceramic',54);
    for (let i=-1;i<=1;i++) rod([w/2-103,844,114],[w/2-103+i*32,969-19*i,135],6,[clay,moss,'oak'][i+1]);
    // Splayed legs and a pair of brass back supports.
    at(0,0,d+248,-.12,()=>{
      for(const side of both) {
        for(const dk of both)
          rod([side*203,10,dk*184],[side*150,405,dk*141],17,'walnut');
        rod([side*149,398,151],[side*149,763,236],12,'brass');
      }
      box(0,410,0,429,36,418,'oak',17);
      box(0,457,0,424,66,409,'fabric',30);
      tilt(0,698,218,.13,0,0,()=>{
        box(0,0,0,431,230,58,'accent',27);
      });
    });
  }

  function table(w,d) {
    for(const dir of both) {
      cyl(dir*w*.31,175,0,86,330,'walnut',64);
      cyl(dir*w*.31,29,0,99,34,'wood');
    }
    box(0,357,0,w,46,d,'oak',22);
    cyl(w*.22,395,0,98,30,'ceramic',112);
    cyl(w*.22,410,0,96,4,'linen');
    for (let i=-1;i<=1;i++) ball(w*.22+i*47,438,i===0?-28:24,31,30,31,i===1?sage:clay);
    at(-w*.23,380,0,-.18,()=>{
      box(0,11,0,152,22,209,clay);
      box(3,11,0,151,15,202,'cream');
    });
  }

  if(z===1) {
    const [a,w]=f.span[1];
    rug(0,390,(f.sofa?a:w)+745,1940);
    at(0,0,-1030,0,()=>f.sofa?couch(a,2000,true):bed(w,2065,a));
    return;
  }

  const data=f.extraPieces?.[z-5]?.[1] || [];
  const beds=[], desks=[];
  let cupboard, seat, coffee;
  for(let i=0;i<data.length;i+=2) {
    const label=data[i][1], dims=data[i+1];
    if(label.startsWith('Кровать')) beds.push(dims);
    else if(label==='Диван') seat=dims;
    else if(label==='Столик') coffee=dims;
    else if(label==='2 письменных стола') desks.push(dims,dims);
    else if(/стол$/i.test(label)) desks.push(dims);
    else cupboard=[...dims,label!=='Шкаф'];
  }
  const span=items=>items.reduce((a,p)=>a+p[0],0);
  const dw=span(desks)+Math.max(0,desks.length-1)*60;
  const bw=span(beds)+Math.max(0,beds.length-1)*540;
  const twins=beds.length>1;
  const wing=twins ? 760 : (cupboard?.[0]||0)+110;
  const W=wing+dw+bw+(dw&&bw?190:0)+(seat?.[0]||0);
  const back=beds.length?-1000:seat?-910:-700;
  s.yaw=twins?.57:.39;
  s.pitch=twins?.5:.38;
  let x=-W/2;
  if(cupboard) {
    if(twins) at(x,0,back+cupboard[0]/2+.5,Math.PI/2,()=>storage(...cupboard));
    else at(x+cupboard[0]/2,0,back,0,()=>storage(...cupboard));
    x+=wing;
  }
  if(desks.length) {
    if(!beds.length) rug(x+dw/2,355,dw+150,1320);
    for(const [w,d] of desks) {
      at(x+w/2,0,back,0,()=>desk(w,d));
      x+=w+60;
    }
    x+=130;
  }
  if(beds.length) {
    rug(x+bw/2,441,bw+(twins?390:490),1550);
    for(const [idx,[w,d]] of beds.entries()) {
      at(x+w/2,0,back,0,()=>bed(w,d,0,idx?clay:'accent'));
      x+=w+540;
    }
  }
  if(seat) {
    const cx=x+seat[0]/2;
    at(cx,0,back,0,()=>couch(...seat));
    rug(cx,290,seat[0]+180,1320);
    if(coffee) at(cx,0,back+seat[1]+389+coffee[1]/2,0,()=>table(...coffee));
  }
}
