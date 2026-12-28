// Dimensions are furniture proposals, never measured wall lengths.
const originals = {
  "zamon":{"span":[[600,600,800,600,600],[400,1600,400],[900],[600,600,600],[600,600,600]],"overhead":[3200,1600,400,900,1800,3,600,1000,4],"roundTable":true,"sofa":false},
  "four":{"span":[[600,600,600,600,600],[300,1400,300],[600,600],[500,500,500],[550,550,550]],"overhead":[3000,1400,300,1200,1500,3,550,1100,4],"roundTable":false,"sofa":false},
  "family":{"span":[[600,600,450,600],[300,1600,300],[750],[500,500,500],[500,500,500]],"overhead":[2250,1600,300,750,1500,3,500,1100,4],"roundTable":false,"sofa":false},
  "sohil":{"span":[[600,600,600,600],[300,1400,300],[900],[600,600,600],[550,550,550]],"overhead":[2400,1400,300,900,1800,3,550,1100,4],"roundTable":false,"sofa":false},
  "regnum":{"span":[[600,600,800,600,600],[350,1400,350],[900],[600,600,600],[500,500,500]],"overhead":[3200,1400,350,900,1800,3,500,1100,4],"roundTable":false,"sofa":false},
  "ramazon":{"span":[[600,600,450,600],[300,1600,300],[800],[600,600,600],[550,550,550]],"overhead":[2250,1600,300,800,1800,3,550,760,2],"roundTable":true,"sofa":false},
  "boulevard":{"span":[[600,600,600,600,300],[250,1400,250],[900],[700,700,700],[550,550,550]],"overhead":[2700,1400,250,900,2100,3,550,760,2],"roundTable":true,"sofa":false},
  "bayterak":{"span":[[600,600,600,600,300],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[2700,1600,350,1200,1800,4,550,1100,4],"roundTable":false,"sofa":false},
  "botanika-saroyi":{"span":[[600,600,600,600,300],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[2700,1600,350,1200,1800,4,550,1100,4],"roundTable":false,"sofa":false},
  "flagman-tashkent":{"span":[[600,600,450,600],[350,1600,350],[600,600],[600,600,600],[550,550,550,550,550]],"overhead":[2250,1600,350,1200,1800,5,550,1100,4],"roundTable":false,"sofa":false},
  "jomiy":{"span":[[600,600,800,600,600],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[3200,1600,350,1200,1800,4,550,1100,4],"roundTable":false,"sofa":false},
  "maftun-makon":{"span":[[600,600,600,600,300],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[2700,1600,350,1200,1800,4,550,1100,4],"roundTable":false,"sofa":false},
  "meros":{"span":[[600,600,600,600,300],[350,1600,350],[900],[500,500,500],[600,600,600]],"overhead":[2700,1600,350,900,1500,3,600,950,4],"roundTable":true,"sofa":false},
  "park":{"span":[[600,600,900,600,300,600],[450,1800,450],[900,600],[700,700,700],[550,550,550,550,550]],"overhead":[3600,1800,450,1500,2100,5,550,1200,4],"roundTable":false,"sofa":false},
  "sanat":{"span":[[600,600,800,600,600],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[3200,1600,350,1200,1800,4,550,980,4],"roundTable":true,"sofa":false},
  "sado":{"span":[[600,600,600,600,300],[350,1400,350],[900],[500,500,500],[600,600,600]],"overhead":[2700,1400,350,900,1500,3,600,1100,4],"roundTable":false,"sofa":false},
  "voha":{"span":[[600,600,800,600,600],[350,1600,350],[600,600],[600,600,600],[550,550,550,550]],"overhead":[3200,1600,350,1200,1800,4,550,1100,4],"roundTable":false,"sofa":false},
  "yangi-baxt":{"span":[[600,600,600,600,300],[350,1600,350],[900],[500,500,500],[600,600,600]],"overhead":[2700,1600,350,900,1500,3,600,950,4],"roundTable":true,"sofa":false},
  "yunusobod":{"span":[[600,600,900,600,300,600],[450,1800,450],[900,600],[700,700,700],[550,550,550,550,550]],"overhead":[3600,1800,450,1500,2100,5,550,1200,4],"roundTable":false,"sofa":false},
  "oybek":{"span":[[600,600,800,600,600],[350,1600,350],[900],[700,700,700],[550,550,550,550]],"overhead":[3200,1600,350,900,2100,4,550,760,2],"roundTable":true,"sofa":false},
  "qorasuv":{"span":[[600,600,800,600,600],[350,1600,350],[900,600],[600,600,600],[500,500,500,500]],"overhead":[3200,1600,350,1500,1800,4,500,1150,4],"roundTable":false,"sofa":false},
  "hayot":{"span":[[600,600,600,600,600],[350,1600,350],[600,600],[500,500,500],[600,600,600]],"overhead":[3000,1600,350,1200,1500,3,600,980,4],"roundTable":true,"sofa":false},
  "mirzo-ulugbek":{"span":[[600,600,900,600,300,600],[350,1600,350],[600,600],[700,700,700],[500,500,500,500]],"overhead":[3600,1600,350,1200,2100,4,500,1600,6],"roundTable":false,"sofa":false},
  "u-tower":{"span":[[600,600,450,600],[350,1600,350],[600,600],[700,700,700],[600,600,600]],"overhead":[2250,1600,350,1200,2100,3,600,1600,6],"roundTable":false,"sofa":false},
  "highland":{"span":[[600,600,600,600,300],[350,1600,350],[600,600],[500,500,500],[600,600,600]],"overhead":[2700,1600,350,1200,1500,3,600,950,4],"roundTable":true,"sofa":false},
  "nigorxonim":{"span":[[600,600,800,600,600],[1400],[600,600],[600,600,600],[600,600,600]],"overhead":[3200,1400,0,1200,1800,3,600,1100,4],"roundTable":false,"sofa":true},
};
const counterAxis={"U01":"left","U02":"left","U03":"left","U04":"right","U05":"right","U06":"right","U07":"right","U08":"left","U09":"left","U10":"left","U11":"right","U12":"left","U13":"left","U14":"left","Y01":"left","Y02":"left","Y03":"left","Y04":"right","Y05":"left","Y06":"right","Y07":"left","Y08":"left","Y09":"left","Y10":"right","Y11":"left","Y12":"left","Y13":"right","Y14":"left","Y15":"left","Y16":"left","Y17":"left","Y18":"right","Y19":"left","Y20":"left","Y21":"left","Y22":"left","Y23":"right","Y24":"right","Y25":"right","Y26":"right","Y27":"right","Y28":"right","M01":"top","M02":"top","M03":"bottom","M04":"left","M05":"left","M06":"left","M07":"left","M08":"top","M09":"bottom","M10":"left","M11":"left","M12":"left","M13":"right","M14":"left","M15":"right","M18":"right","M19":"left","M20":"right","M21":"left","M22":"left","M23":"left","M24":"bottom","M25":"right","M26":"right","H01":"tl","H02":"tl","H03":"left","H04":"br","H05":"tr","H06":"tr","H07":"tr","H08":"br","H09":"top","H10":"br","H11":"tl","H12":"bl","H13":"bl","H14":"bl","H15":"br","H16":"tl","H17":"left","H18":"right","H19":"right","H20":"bl","H21":"left","t-e004":"left","t-e005":"right","t-e006":"right","t-p111":"left","t-p112":"top","t-p113":"top","t-p115":"br","t-p116":"tr","t-p120":"right","t-p1189":"right","t-p1208":"bl","t-p1209":"tr","t-p1211":"tr","t-p1212":"br","t-p1221":"top","t-p133":"left","t-p1222":"top","t-p1224":"left","t-p1225":"right","t-p1226":"left","t-p1227":"left","t-p1228":"left","t-p1229":"bottom","t-p17":"left","t-p35":"right","t-p37":"right","t-p38":"left","t-p136":"right","t-p137":"left","t-p138":"left","t-p141":"left","t-p41":"right","t-p42":"right","t-p43":"left","t-p44":"right","t-p45":"right","t-p526":"left","t-p527":"left","t-p528":"left","t-p532":"right","t-p534":"tr","t-p539":"right","t-p64":"left","t-p66":"left","t-p540":"right","t-p541":"right","t-p543":"bl","t-p547":"right","t-p548":"right","t-p549":"tl","t-p550":"br","t-p592":"tr","t-p67":"left","t-p71":"right","t-p73":"right","t-p74":"left","t-p77":"left","t-p78":"bl","t-p79":"left","t-p88":"bottom","t-p89":"bottom","t-p92":"left","t-p720":"left","t-p787":"right","t-p39":"bottom","t-p40":"left","t-p110":"left","t-p117":"tr","t-p121":"tl","t-p122":"br","t-p134":"left","t-p135":"left","t-p538":"bottom","t-p544":"right","t-p119":"bl","zamon":"tr","four":"br","ramazon":"bl","jomiy":"tr","park":"tr","oybek":"tr","D01":"tr","D02":"left","D03":"right","D04":"left","D05":"right","D06":"tl","D07":"tr","D08":"tl","D09":"tr","D10":"tl","D11":"right","D12":"right","yangi-baxt":"tr","u-tower":"tl"};
const wardrobePoints={"bayterak":[72,90],"botanika-saroyi":[69,83],"flagman-tashkent":[36,82],"jomiy":[56,49],"maftun-makon":[59,77],"meros":[64,52],"sanat":[86,51],"sado":[16,38],"voha":[60,83],"yangi-baxt":[60,78],"yunusobod":[72,29]};
const corners=['zamon','four','ramazon','jomiy','park','yangi-baxt','oybek','u-tower','D02','D03','D04','D05','H01'];
const rounds=['zamon','meros','M09','M11','Y03','Y04','Y05','Y06','Y09','Y10','Y11','H09','H11'];
const rightRun=['regnum','sohil','D03','D05','D07','D09','U04','U07','U11','M13','M15','M18'];
const leftRun=['mirzo-ulugbek','nigorxonim','ramazon','D02','D04','D08','D10','U03','U08','U12','M10','M12','M14','M19'];
const sum=ns=>ns.reduce((a,n)=>a+n,0);
const twinsAt={"D06": [38, 18], "D07": [27, 19], "D08": [70, 19], "D09": [28, 19], "D10": [69, 19], "D11": [13, 28], "D12": [10, 25], "M24": [36, 52], "M25": [71, 86], "M26": [25, 64], "Y19": [63, 24], "Y20": [62, 20], "Y21": [64, 25], "Y22": [61, 25], "Y23": [35, 22], "Y24": [29, 34], "Y25": [27, 31], "Y26": [28, 30], "Y27": [24, 36], "U09": [28, 84], "U10": [28, 84], "U11": [30, 24], "U12": [74, 23], "U13": [75, 71], "U14": [74, 70]};
const extraPins={...twinsAt,Y28:[16,30]};
const doubles={D12:[8,79],Y24:[26,85],Y25:[26,79],Y26:[25,85],Y27:[23,81],Y28:[32,30],H18:[45,63],H19:[45,70],H20:[45,36],H21:[41,77]};
const millimetres=x=>Math.round(x/50)*50;
export function refine(f){
 if(f.empty)return;
 const {id,tip,planCode:code,dims={}}=f, key=code||id;
 const area=Number(f.area.replace(',','.'));
 if(Object.hasOwn(originals,id))Object.assign(f,originals[id]);
 f.wardrobePoint=wardrobePoints[id];
 if(!f.suite) {
   const p=f.overhead;
   if(['U09','U10'].includes(code))f.dims={...dims,open:true};
   if(['U07','U08'].includes(code)){
     f.planTip=code==='U07'
       ?['Garnitur öngda, stol çapda. Balkonga ötiş joyini böş qoldiring.','Гарнитур справа, обеденный стол слева. Оставьте проход на балкон свободным.']
       :['Garnitur çapda, stol öngda. Balkonga ötiş joyini böş qoldiring.','Гарнитур слева, обеденный стол справа. Оставьте проход на балкон свободным.'];
   }
   if(!originals[id]){
    if(dims.k===8&&!code){p[7]=950;p[8]=4;f.roundTable=true}
    if(rounds.includes(key)){f.roundTable=true;p[7]=p[8]===2?760:1000}
    if(tip==='wide'){p[7]=1800;p[8]=6;f.roundTable=false}
    if(tip==='island'){p[7]=1800;p[8]=3;f.roundTable=false}
    if(code==='M08'){p[7]=1350;p[8]=2;f.roundTable=false}
    if(id==='t-d72'||code==='H20'){p[7]=1600;p[8]=6;f.roundTable=false}
    if(['M01','D01'].includes(code)){p[7]=740;p[8]=2;f.roundTable=true}
    if(dims.k>8 && dims.k<9.5 && !dims.open && p[8]===4){p[7]=940;f.roundTable=true}
   }
   if(id==='flagman-tashkent') f.ideas[0]=['7,9 m² oşxona uçun bir qatorli garnitur. Tört kişilik stolni mehmonxonaga qöyamiz.','В нише 7,9 м² разместим прямой гарнитур. Стол на четверых поставим в гостиной.'];
   if(tip==='long'){
     f.span[0]=[600,600,900,600,900,600];p[0]=sum(f.span[0]);
     f.ideas[0]=['4 200 mm garnitur bilan balkonga yölni oçiq qoldiramiz.','Гарнитур 4 200 мм расположим вдоль стены, сохранив проход на балкон.'];
   }
 }
 f.kitchenShape=tip==='island'?'island':code==='M08'?'peninsula':
   tip==='wide'||id==='t-d72'?'parallel':tip==='corner'||corners.includes(key)?'corner':'line';
 f.kitchenRight=rightRun.includes(key)||(!leftRun.includes(key)&&(f.pins?.[0]?.[0]??50)>52);
 const axis=counterAxis[key];
 if(axis&&f.kitchenShape!=='peninsula'&&f.kitchenShape!=='island'){
   f.kitchenShape=axis.length===2?'corner':'line';
   f.kitchenRight=axis==='right'||axis.endsWith('r');
   f.upperCorner=axis==='tr'||axis==='tl';
   f.horizontal=axis==='top'||axis==='bottom'?axis:'';
   f.longAcross=['four','park','oybek','u-tower','jomiy'].includes(key);
   f.sharedRun=['park','oybek','ramazon','u-tower'].includes(key);
   f.swapFixtures=key==='zamon';
 }
 if(['M16','M17'].includes(code)){f.kitchenShape='parallel';f.kitchenRight=false;}
 if(code==='D01')f.planTip=['8 m² oşxonada moyka öng devorda, plita esa kiriş yonida. Ikki kişilik stol uçun qarama-qarşi devor mos.','На кухне 8 м² мойка у правой стены, плита рядом со входом. Для стола на двоих подойдёт противоположная стена.'];
 const roomAreas={D06:['14,1'],D07:['14,6'],D08:['14,6'],D09:['15,0'],D10:['15,0'],D11:['13,8'],D12:['13,3','13,4']};
 if(roomAreas[code])f.moreSizes=roomAreas[code];
 if(['D02','D03','D04','D05'].includes(code)){
   f.planTip=f.kitchenRight?
    ['Garnitur öngda. Ikki kişilik buklama stol balkonga ötiş joyini böş qoldiradi.','Гарнитур справа. Складной стол на двоих оставит свободным проход на балкон.']:
    ['Garnitur çapda. Ikki kişilik buklama stol balkonga ötiş joyini böş qoldiradi.','Гарнитур слева. Складной стол на двоих оставит свободным проход на балкон.'];
 }
 if(['D06','D07','D08','D09','D10'].includes(code)){
   f.planTip=f.kitchenRight?
    ['Moyka öng devorda, plita esa yon devorda. Bolalar xonasida har bir bola uçun alohida karavot va yozuv stoli bor.','Мойка у правой стены, плита на соседней стороне. Для каждого ребёнка предусмотрены своя кровать и письменный стол.']:
    ['Moyka çap devorda, plita esa yon devorda. Bolalar xonasida har bir bola uçun alohida karavot va yozuv stoli bor.','Мойка у левой стены, плита на соседней стороне. Для каждого ребёнка предусмотрены своя кровать и письменный стол.'];
 }
 f.dineElsewhere=['flagman-tashkent','u-tower','family','t-d72','M20'].includes(key)||
   ['dining','living','wide'].includes(tip)||!!(dims.k&&!dims.open&&dims.k<6);
 if(f.dims?.open){
   const shared=f.sizes[0]||f.sizes[3];if(shared)f.sizes[0]=f.sizes[3]=shared;
 }
 if(f.bedOnly||f.rooms===1&&!f.sofa&&!dims.l&&!dims.open)f.consoleOnly=true;
 const twins=!!twinsAt[code]||['oybek','mirzo-ulugbek'].includes(id)||tip==='long';
 if(twins){
   const pair=[['Bolalar xonasi','Детская'],[
    ['Karavot 1','Кровать 1'],[900,2000],['Karavot 2','Кровать 2'],[900,2000],
    ['Yozuv stoli','Письменный стол'],[id==='oybek'?2000:area>=70?1600:1400,550],
    ['Şkaf','Шкаф'],[id==='mirzo-ulugbek'||id==='oybek'?2000:area>=78?1200:900,550]]];
   if(/^D(0[6-9]|1[0-2])$/.test(code)||key==='oybek'){
     pair[1][4]=['2 ta yozuv stoli','2 письменных стола'];
     pair[1][5]=[key==='oybek'?1000:900,550];
   }
   (f.extraPieces??=[])[0]=pair;
 }
 if(['H15','H16','H17','H20'].includes(code)){
   f.extraPieces[0]=[['Dam oliş xonasi','Комната отдыха'],[['Divan','Диван'],[1850,900],['Stolça','Столик'],[800,480],['Javon','Стеллаж'],[800,320]]];
 }
 if(doubles[code]&&f.extraPieces){
   const at=['H18','H19'].includes(code)?0:1;
   f.extraAnchors={[5+at]:doubles[code]};
   f.extraPieces[at]=[['Ikkinçi yotoqxona','Вторая спальня'],[['Karavot','Кровать'],[1400,2000],['Şkaf','Шкаф'],[1200,550]]];
 }
 if(tip==='desk'&&f.extraPieces){
   const study=[['Iş xonasi','Кабинет'],[['Iş stoli','Рабочий стол'],[1400,600],['Şkaf','Шкаф'],[900,450]]];
   f.extraPieces[f.extraPieces.length>1?1:0]=study;
 }
 if(f.details?.child)f.moreSizes=[f.details.child];
 if(id==='dc-gardens-g2-13'){
   f.moreSizes=['13,9']; f.sizes[4]='4,54'; f.extraAnchors={3:[33,78],4:[67,84],5:[81,30]};
 }
 if(id==='mb-kislorod-200-69'){
   f.moreSizes=['10,78','17,42','19,37']; f.sizes[4]='4,10';
   f.extraPieces[2][0]=['Ikkinçi yotoqxona','Вторая спальня'];
   f.pins=[[52,43],[80,79],[44,52]];
   f.extraAnchors={3:[68,45],4:[72,66],5:[52,74],6:[83,46],7:[62,77]};
 }
 const darvoza={D06:{3:[19,88],4:[44,64]},D07:{3:[84,84],4:[16,56]},D08:{3:[17,84],4:[85,56]},D09:{3:[81,84],4:[15,56]},D10:{3:[19,84],4:[84,56]},D11:{3:[41,77],4:[13,71]},D12:{3:[48,72],4:[31,41]}};
 if(darvoza[code])f.extraAnchors={...f.extraAnchors,...darvoza[code]};
 if(extraPins[code]&&f.pins&&f.extraPieces){
   f.extraAnchors={...f.extraAnchors,5:extraPins[code]};
   if(code==='M25'||code==='M26')f.pins=[f.pins[0],code==='M25'?[71,33]:[25,26],f.pins[2]];
 }
 // The numbers in the brief, quote and illustration must always be identical.
 if(f.extraPieces)for(const [title,items] of f.extraPieces){
   if(title[1]==='Детская'&&!twins){
     const size=Number(f.moreSizes?.[0]?.replace(',','.'))||area/f.rooms;
     const desk=size<12?1000:size<15?1150:Math.min(1550,Math.max(1000,millimetres(size*48)))||1200;
     const deskIndex=items.findIndex(item=>item[1]==='Письменный стол');
     if(deskIndex!==-1)items[deskIndex+1]=[desk,550];
     if(id==='t-d100')items[deskIndex+1]=[1600,550];
   }
 }
}

