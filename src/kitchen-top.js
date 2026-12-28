// Kitchen studies. Coordinates inside the drawing are millimetres of furniture.
// The drawing deliberately has no assumed room perimeter or door positions.
const ink = '#453a31', timber = '#d5aa7d', paper = '#fbfaf6', trim = '#80674e';
const stone = '#eee8dd', sage = '#96a99a', sageInk = '#486154';
const round = n => Math.round(n * 100) / 100;
const rect = (x, y, w, h, fill, r = 0, stroke = ink) =>
  `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line = (d, stroke = ink) => `<path d="${d}" stroke="${stroke}" fill="none"/>`;
const ring = (x, y, r, fill, stroke = ink) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
const total = a => a.reduce((sum, n) => sum + n, 0);

// Modules in a local frame. Positive X follows the run. Fronts face down.
function cabinet(width, index, tallEnd) {
  const tall = index === 0 || tallEnd;
  const x = width / 2;
  let svg = rect(0, 0, width, 600, tall ? timber : stone, 9);
  if (tall) {
    svg += line(`M25 28L${width - 25} 559M25 559L${width - 25} 28`, trim);
    svg += rect(5, 561, width - 10, 39, '#b58b62', 8);
  } else if (index === 1) {
    svg += rect(44, 62, width - 88, 467, '#c2cdc8', 58);
    svg += rect(78, 134, width - 156, 342, '#eef4ef', 62, sageInk);
    svg += ring(x, 363, 31, '#c2cdc8', sageInk);
    svg += ring(x, 95, 36, paper);
    svg += rect(x - 20, 88, 40, 149, paper, 19);
  } else if (index === 3) {
    svg += rect(30, 45, width - 60, 480, ink, 26);
    const xs = width < 450 ? [x] : [x - 122, x + 122];
    for (const px of xs) {
      for (const py of [170, 391]) {
        const big = (py === 170) === (px <= x);
        svg += ring(px, py, big ? 89 : 69, '#675f55', '#f5eddf');
        if (big) svg += ring(px, py, 56, 'none', '#c6bcac');
      }
    }
  }
  if (!tall) svg += line(`M10 564H${width - 10}`, trim);
  svg += rect(x - 66, 590, 132, 22, ink, 9, 'none');
  return svg;
}

function chair(x, y, angle, stool) {
  const seat = stool
    ? ring(0, 0, 175, sage, sageInk) + ring(0, 0, 137, 'none', '#e3e9e1')
    : rect(-190, -180, 380, 357, sage, 86, sageInk)
      + rect(-150, -129, 300, 245, 'none', 62, '#dce6de')
      + rect(-208, 130, 416, 69, '#698071', 32, sageInk);
  return group(`translate(${round(x)} ${round(y)}) rotate(${round(angle)})`, seat);
}

function dining(w, d, seats, circular, island, peninsula) {
  let svg = '';
  const row = (count, side) => {
    for (let i = 0; i < count; i++) {
      const cx = -w / 2 + w * (i + 0.5) / count;
      svg += chair(cx, side * (d / 2 + 166), side < 0 ? 180 : 0, island || peninsula);
    }
  };
  if (circular) {
    for (let i = 0; i < seats; i++) {
      const angle = 360 * i / seats;
      const a = angle * Math.PI / 180;
      const radius = w / 2 + 167;
      svg += chair(-Math.sin(a) * radius, Math.cos(a) * radius, angle, false);
    }
  } else if (peninsula || island && seats <= 4) {
    row(seats, 1);
  } else {
    const ends = !peninsula && seats > 4 ? 2 : 0;
    row(Math.ceil((seats - ends) / 2), 1);
    row(Math.floor((seats - ends) / 2), -1);
    if (ends) {
      for (const side of [-1, 1]) svg += chair(side * (w / 2 + 166), 0, -90 * side, island);
    }
  }
  const radius = circular ? w / 2 : island || peninsula ? 28 : 90;
  svg += rect(-w / 2, -d / 2, w, d, timber, radius);
  svg += rect(36 - w / 2, 36 - d / 2, w - 72, d - 72, 'none', Math.max(12, radius - 36), '#f6dcc2');
  if (island || peninsula) svg += line(`M${60 - w / 2} ${-d / 2 + 190}h${w - 120}`, trim);
  // A shallow serving bowl gives a visual centre independent of orientation.
  svg += ring(0, 0, 119, paper, trim) + ring(0, 0, 84, '#e0e5d8', 'none');
  svg += ring(-31, -20, 36, sageInk, 'none') + ring(29, 12, 32, '#ae7241', 'none');
  return svg;
}

export function kitchenTop(f, units = 'mm') {
  const ru = units === 'мм';
  const tr = (uz, russian) => ru ? russian : uz;
  const ids=f.sharedRun&&f.span[0].length===4?[3,2,1,0]:f.span[0].map((_,i)=>i);
  const modules = ids.map(i=>f.span[0][i]);
  const length = total(modules);
  const [, , , , , , , table, seats] = f.overhead || f.suite;
  const kind = f.kitchenShape || 'line';
  const parallel = kind === 'parallel', island = kind === 'island';
  const corner = kind === 'corner' || island, peninsula = kind === 'peninsula';
  const circular = !!f.roundTable && !island && !peninsula;
  const depth = circular ? table : table >= 1600 ? 900 : 800;
  const separate = !!f.dineElsewhere && !island && !peninsula;
  const mirror = !!f.kitchenRight;
  const run = (first, end) => {
    let x = 0, svg = '';
    for (let i = first; i < end; i++) {
      const n = modules[i];
      const tall = i === modules.length - 1 && modules.length >= 5 && n === 600;
      svg += group(`translate(${x} 0)`, cabinet(n, f.swapFixtures?(i===1?3:i===3?1:i):ids[i], tall));
      x += n;
    }
    return svg;
  };
  const split = f.sharedRun?Math.min(4,modules.length-1):Math.ceil(modules.length / 2);
  const first = total(modules.slice(0, split)), last = length - first;
  // The blind return behind the fronts is countertop, not an extra measured module.
  let h = corner ? first + 600 : parallel ? Math.max(first, last) : length;
  let w = corner ? 600 + last : parallel ? 2300 : 600;
  const sideRun = content => group('matrix(0 1 1 0 0 0)', content);
  let cabinets = sideRun(run(0, corner || parallel ? split : modules.length));
  if (corner) {
    cabinets += rect(0, first, 600, 600, stone, 10);
    cabinets += line(`M5 ${h - 5}l590 -590`, '#bdac96');
    cabinets += group(`translate(600 ${h}) scale(1 -1)`, run(split, modules.length));
  } else if (parallel) {
    cabinets += group(`matrix(0 1 -1 0 ${w} 0)`, run(split, modules.length));
  }
  if(corner&&f.longAcross){
    cabinets=group(`matrix(0 -1 -1 0 ${h} ${w})`,cabinets);
    [w,h]=[h,w];
  }
  if(corner&&f.upperCorner)cabinets=group(`translate(0 ${h}) scale(1 -1)`,cabinets);
  if(f.horizontal){
    cabinets=run(0,modules.length);
    w=length;h=600;
    if(f.horizontal==='bottom')cabinets=group('translate(0 600) scale(1 -1)',cabinets);
  }
  const occupiedW = table + (circular || seats > 4 && !peninsula ? 730 : 0);
  const occupiedH = depth + 730;
  const gap = f.horizontal?550:separate ? 750 : parallel ? 650 : corner ? 850 : 1000;
  // Attach the peninsula at the end of the run so the hob remains accessible.
  // Its two stools face the kitchen from the outer side.
  const tableX = peninsula ? table / 2 : w + gap + occupiedW / 2;
  const tableY = peninsula ? h + depth / 2 : h / 2;
  const boundsW = peninsula ? h + depth + 365 : tableX + occupiedW / 2;
  const minY = peninsula ? 0 : Math.min(0, tableY - occupiedH / 2);
  const maxY = peninsula ? table : Math.max(h, tableY + occupiedH / 2);
  const scale = Math.min(636 / boundsW, 341 / (maxY - minY));
  const from = (720 - boundsW * scale) / 2;
  const top = 271 - (maxY + minY) * scale / 2;
  const actualX = x => mirror ? 720 - from - x * scale : from + x * scale;
  let art = cabinets + group(`translate(${tableX} ${tableY})`, dining(table, depth, seats, circular, island, peninsula));
  if (peninsula) art = sideRun(art);
  art = group(`translate(${round(actualX(0))} ${round(top)}) scale(${mirror ? -scale : scale} ${scale})`, art);
  // Use one measurement style for the cabinet sum, and a separate table footprint.
  const kitchenName = parallel ? tr('Ikki qator', 'В два ряда')
    : corner ? tr('Burçakli garnitur', 'Угловая кухня') : tr('Garnitur', 'Гарнитур');
  const tableName = island ? tr('Orol', 'Остров') : peninsula ? tr('Yarim orol', 'Полуостров')
    : separate ? tr('Alohida stol', 'Стол отдельно') : tr('Stol', 'Стол');
  const kitchenWidth = (parallel || corner ? 'Σ ' : '') + length + ' ' + units;
  const tableWidth = (circular ? 'Ø ' + table : table + ' × ' + depth) + ' ' + units;
  const header = (cx, name, size) =>
    `<text x="${cx}" y="32" font-size="25" fill="${sageInk}">${name}</text>`
    + `<text x="${cx}" y="70" font-size="32" font-weight="600" fill="${ink}">${size}</text>`;
  let guides = line('M360 15V73M23 86H697', '#d9d0c2');
  if (separate) guides += `<path d="M${round(actualX(w + gap / 2))} 107V440" stroke="#a79c8b" stroke-dasharray="6 7"/>`;
  const marks = (x1, x2, y) => {
    const a = round(actualX(x1)), b = round(actualX(x2)), yy = round(top + y * scale + 15);
    return line(`M${a} ${yy}H${b}M${a - 5} ${yy + 5}l10 -10M${b - 5} ${yy + 5}l10 -10`, trim);
  };
  const edge = mirror ? 1 : -1;
  const vertical = (x, length, direction) => {
    const gx = round(actualX(x) + direction * 15), y1 = round(top), y2 = round(top + scale * length);
    return line(`M${gx} ${y1}V${y2}M${gx - 5} ${y1 + 5}l10 -10M${gx - 5} ${y2 + 5}l10 -10`, trim);
  };
  if(corner){
    guides += vertical(0,h,edge);
    guides += marks(0,w,f.upperCorner?-25/scale:h);
  } else guides += peninsula||f.horizontal ? marks(0, length, 600) : vertical(0, parallel ? first : h, edge);
  if (parallel) guides += vertical(w, last, -edge);
  guides += peninsula ? vertical(boundsW, table, -edge)
    : marks(tableX - table / 2, tableX + table / 2, tableY + occupiedH / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="474" viewBox="0 0 720 474" aria-hidden="true" style="display:block;width:100%;height:auto;stroke:none">`
    + rect(0, 0, 720, 474, paper, 10, 'none')
    + `<g font-family="Arial,sans-serif" text-anchor="middle">${header(mirror ? 540 : 180, kitchenName, kitchenWidth)}${header(mirror ? 180 : 540, tableName, tableWidth)}</g>`
    + `<g fill="none" stroke-width="1.5">${guides}</g>`
    + `<g stroke-width="${round(1.65 / scale)}" stroke-linecap="round" stroke-linejoin="round">${art}</g></svg>`;
}
