import evergreen from './evergreen.webp';

// Limited to this New Year in Tashkent. No seasonal DOM or image requests afterwards.
const start = Date.parse('2026-12-20T00:00:00+05:00');
const end = Date.parse('2027-01-15T00:00:00+05:00');

export function decorateNewYear({ mast, footer, copy, t, signal }) {
  const now = Date.now();
  if (now < start || now >= end) return;

  const header = mast.querySelector('header');
  const kicker = mast.querySelector('[data-t="kicker"]');
  const original = copy.kicker;
  const style = document.createElement('style');
  style.textContent = styles;
  mast.append(style);

  // Fixed positions keep the composition stable when switching languages or slides.
  const accents = [];
  function add(parent, name) {
    const box = document.createElement('div');
    box.setAttribute('aria-hidden', 'true');
    box.className = 'ny-' + name;
    parent.append(box);
    accents.push(box);
    return box;
  }

  for (const parent of [header, footer].filter(Boolean)) {
    const lights = add(parent, 'lights');
    for (let i = 0; i < 37; i++) {
      lights.append(document.createElement('i'));
    }
  }

  if (kicker) {
    copy.kicker = ['Yangi 2027-yil muborak!', 'С Новым 2027 годом!'];
    kicker.classList.add('ny-wish');
    const decor = add(mast, 'decor');
    const branch = new Image();
    branch.alt = '';
    branch.src = evergreen;
    branch.decoding = 'async';
    branch.fetchPriority = 'low';
    decor.append(branch);
    for (let i = 1; i <= 46; i++) {
      const flake = document.createElement('i');
      flake.style.left = (i * 37 % 101) + '%';
      flake.style.top = ((i * 61 + i * i * 3) % 97) + '%';
      flake.style.animationDelay = -(i * 29 % 45) / 10 + 's';
      decor.append(flake);
    }
  }

  let timer;
  function expire() {
    clearTimeout(timer);
    const remaining = end - Date.now();
    if (remaining > 0) {
      timer = setTimeout(expire, Math.min(remaining, 86400000));
      return;
    }
    document.removeEventListener('visibilitychange', expire);
    if (kicker) {
      copy.kicker = original;
      kicker.textContent = t('kicker');
      kicker.classList.remove('ny-wish');
    }
    accents.forEach(node => node.remove());
    style.remove();
  }
  expire();
  document.addEventListener('visibilitychange', expire, { signal });
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
}

const styles = `
.ny-decor,.ny-lights{position:absolute;pointer-events:none;user-select:none}
.ny-lights{display:flex;align-items:center;justify-content:space-between;inset:auto 0 -1px;height:1px;background:linear-gradient(90deg,#eabe7640,#ffe0a459,#deb17329)}
.ny-lights i{width:4px;height:4px;border-radius:50%;background:#fff8ce;box-shadow:0 0 3px 1px #ffe6a6,0 0 10px 3px #fca83cab,0 0 22px 6px #ff971f4f}
.ny-lights i:nth-child(3n+1){opacity:.58;transform:scale(.75)}
.ny-lights i:nth-child(4n+2){opacity:.82}
header.open .ny-lights{visibility:hidden}
footer#contact{position:relative}
footer>.ny-lights{inset:0 var(--g) auto;opacity:.85}
.ny-decor{inset:var(--head) 0 0;z-index:-1;overflow:hidden}
.ny-decor img{position:absolute;top:0;right:0;transform:translateY(-8%);width:min(39vw,590px);height:auto;object-fit:contain}
.ny-decor i{position:absolute;width:2px;height:2px;background:#fff6dc;border-radius:50%;box-shadow:0 0 4px #ffe3af99;opacity:.5}
.ny-decor i:nth-child(3n){width:3px;height:3px;opacity:.65}
.ny-decor i:nth-child(5n){width:5px;height:5px;filter:blur(1px);opacity:.38}
.hero-copy .ny-wish{display:flex;align-items:center;gap:.8em;color:#ffe4ac;letter-spacing:.16em;font-size:clamp(.875rem,1.14vw,1.125rem);text-shadow:0 1px 6px #261202}
.ny-wish::before,.ny-wish::after{content:'';width:1.35em;height:1.35em;flex-shrink:0;background:linear-gradient(125deg,#fffada,#ecb757 60%,#ffe8b3);clip-path:polygon(50% 0,56% 33%,83% 17%,67% 44%,100% 50%,67% 56%,83% 83%,56% 67%,50% 100%,44% 67%,17% 83%,33% 56%,0 50%,33% 44%,17% 17%,44% 33%)}
@media(max-width:990px){
  .ny-lights i:nth-child(even){display:none}
  .hero-copy .ny-wish{letter-spacing:.12em}
}
@media(max-width:740px){
  .ny-decor img{width:min(67vw,37svh,340px)}
  .ny-decor i:nth-child(even){display:none}
  .hero-copy .ny-wish{font-size:clamp(.77rem,3.35vw,.94rem);letter-spacing:.105em;gap:.6em}
}
@media(max-width:480px){
  .ny-lights i{width:3px;height:3px}
  .ny-lights i:nth-child(4n+3){display:none}
}
@media(prefers-reduced-motion:no-preference){
  .ny-decor i{animation:ny-flurry 5s linear both}
  .ny-lights i:nth-child(3n+1){animation:ny-glow 2.3s ease-in-out 2}
  .ny-lights i:nth-child(4n+2){animation:ny-glow 2s .45s ease-in-out 2 reverse}
}
@keyframes ny-flurry{
  from{transform:translate(9px,-90px);opacity:0}
  22%,70%{opacity:.72}
  to{transform:translate(-12px,72px);opacity:0}
}
@keyframes ny-glow{50%{opacity:1;transform:scale(1.28)}}
`;
