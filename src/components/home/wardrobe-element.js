// Standalone element shared by the home page and the portable preview.
const names = ['walnut', 'olive', 'graphite'];
const translations = {
  uz: {
    category: 'Shkaf · Vizualizatsiya', title: 'Bronza oynali shkaf',
    finish: 'Fasad rangi', walnut: 'Yong‘oq', olive: 'Zaytun', graphite: 'Grafit',
    open: 'Eshiklarni ochish', close: 'Eshiklarni yopish', exit: 'Yopish', expand: 'Rasmni kattalashtirish',
    openAlt: 'Shisha eshiklar ochiq. Ichkarida tokcha, kiyim ilgich va tortmalar bor.',
    shutAlt: 'O‘rtadagi shisha eshiklar yopiq.',
    ask: 'Shu rangda narxini so‘rash', intro: 'Assalomu alaykum, GIOMETRIE! Bronza oynali shkaf narxini bilmoqchiman.',
    dimensions: 'Taxminiy o‘lchamlar', hint: 'Masalan, eni 3 m, balandligi 2,7 m', optional: 'Ixtiyoriy',
    confirm: 'Telegramda davom etish', note: 'Telegramda xabar matnini tekshirib, xona suratini qo‘shishingiz mumkin.',
    problem: 'Rasm yuklanmadi. Rangni yana bir marta tanlang.', phone: 'Qo‘ng‘iroq qilish'
  },
  ru: {
    category: 'Шкаф · Визуализация', title: 'Шкаф с бронзовым стеклом',
    finish: 'Цвет фасадов', walnut: 'Орех', olive: 'Оливковый', graphite: 'Графит',
    open: 'Открыть дверцы', close: 'Закрыть дверцы', exit: 'Закрыть', expand: 'Увеличить изображение',
    openAlt: 'Стеклянные дверцы открыты. Внутри видны полка, штанга для одежды и выдвижные ящики.',
    shutAlt: 'Стеклянные дверцы в центре закрыты.',
    ask: 'Узнать цену в этом цвете', intro: 'Здравствуйте, GIOMETRIE! Хочу узнать стоимость шкафа с бронзовым стеклом.',
    dimensions: 'Примерные размеры', hint: 'Например, ширина 3 м, высота 2,7 м', optional: 'Необязательно',
    confirm: 'Продолжить в Telegram', note: 'В Telegram можно проверить сообщение и прикрепить фотографию комнаты.',
    problem: 'Не удалось загрузить изображение. Выберите цвет ещё раз.', phone: 'Позвонить'
  }
};
const paths = {
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close: 'M5 5l14 14M19 5 5 19',
  check: 'M4 13l5 5L20 6',
  shut: 'M4 3h16v18H4zM12 3v18M9 11v2m6-2v2',
  open: 'M7 4h10v16H7zM7 4 2 1.8v20.4L7 20m10-16 5-2.2v20.4L17 20M4 11v2m16-2v2'
};
const icon = id => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>';
const pathFor = (color, open) => (color === 'walnut' ? color : 'closet-'+color)+(open ? '-open' : '')+'.webp';
const resource = file => '/giometrie-wardrobe/'+file;
const styles = '<link rel="stylesheet" href="/giometrie-wardrobe/panel.css">';
const imageButton = '<button class="scene" type="button" data-action="toggle"><img alt="" width="1536" height="1024" loading="lazy"></button>';
const controls = '<div class="controls"><div class="choices" role="group" data-label="finish">'+
  names.map(n=>'<button type="button" data-color="'+n+'"><i>'+icon('check')+'</i><span data-text="'+n+'"></span></button>').join('')+
  '</div><button type="button" class="door" data-action="toggle"></button><span class="status" role="status"></span></div>';
const dismiss = '<button class="round dismiss" type="button" data-action="close" data-label="exit">'+icon('close')+'</button>';
const template = styles+`
<section aria-labelledby="name">
  <div class="stage">${imageButton}
    <button type="button" class="round expand" data-label="expand" data-action="zoom" aria-haspopup="dialog">${icon('expand')}</button>
  </div>
  <div class="panel">
    <p class="eyebrow" data-text="category"></p><h2 id="name" data-text="title"></h2>
    ${controls}
    <button type="button" class="cta" data-action="ask" aria-haspopup="dialog" data-text="ask"></button>
  </div>
</section>
<dialog class="zoom" data-label="title">${dismiss}${imageButton}${controls}</dialog>
<dialog class="quote" data-label="ask">
  ${dismiss}
  <p class="eyebrow" data-text="finish"></p><h2 class="chosen"></h2>
  <p class="model" data-text="title"></p>
  <label for="size" data-text="dimensions"></label>
  <input id="size" maxlength="90" autocomplete="off">
  <small data-text="optional"></small>
  <p class="note" data-text="note"></p>
  <a class="cta" data-text="confirm" target="_blank" rel="noopener noreferrer"></a>
  <a class="phone" href="tel:+998920248636">+998 92 024 86 36</a>
</dialog>`;

if (typeof window !== 'undefined' && window.customElements && !customElements.get('giometrie-wardrobe')) {
  customElements.define('giometrie-wardrobe', class extends HTMLElement {
    static get observedAttributes() { return ['lang']; }
    constructor() {
      super();
      this.attachShadow({mode: 'open'});
      // Only static, developer-defined markup enters innerHTML.
      this.shadowRoot.innerHTML = template;
      this.color = this.targetColor = 'walnut';
      this.opened = this.targetOpen = false;
      this.sequence = 0;
      this.pending = new Map();
      this.shadowRoot.addEventListener('click', event => {
        const b = event.target.closest('button');
        if (!b) return;
        if (b.dataset.color) this.update(b.dataset.color, this.targetOpen);
        switch (b.dataset.action) {
          case 'toggle': this.update(this.targetColor, !this.targetOpen); break;
          case 'zoom': this.one('.zoom').showModal(); break;
          case 'close': b.closest('dialog').close(); break;
          case 'ask': this.message(); this.one('.quote').showModal(); break;
        }
      });
      this.one('#size').addEventListener('input', () => this.message());
      this.all('dialog').forEach(d => d.addEventListener('click', e => {
        if (e.target !== d) return;
        const r=d.getBoundingClientRect();
        if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close();
      }));
    }
    one(s){return this.shadowRoot.querySelector(s);}
    all(s){return this.shadowRoot.querySelectorAll(s);}
    get t(){return this.lang === 'ru' ? translations.ru : translations.uz;}
    connectedCallback(){
      this.render();
      if (!('IntersectionObserver' in window)) { this.loadSamples(); return; }
      this.observer = new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){
          this.loadSamples();
          this.observer.disconnect();
        }
      }, {rootMargin:'250px'});
      this.observer.observe(this);
    }
    disconnectedCallback(){this.observer?.disconnect();}
    attributeChangedCallback(){if(this.isConnected)this.render();}
    loadSamples(){
      this.all('[data-color]').forEach(b=>{
        b.querySelector('i').style.backgroundImage='url("'+resource(pathFor(b.dataset.color,false))+'")';
      });
      if(!navigator.connection?.saveData) this.load(this.color,!this.opened);
    }
    load(color, open){
      const path=pathFor(color,open);
      if(!this.pending.has(path)){
        const im=new Image();
        im.onerror=()=>this.pending.delete(path);
        im.decoding='async';
        im.src=resource(path);
        this.pending.set(path,im);
      }
      return this.pending.get(path);
    }
    async update(color, open){
      if(!names.includes(color))return;
      const request=++this.sequence;
      this.targetColor=color;this.targetOpen=open;
      const image=this.load(color,open);
      this.all('.scene').forEach(b=>b.setAttribute('aria-busy','true'));
      this.one('[data-action=ask]').disabled=true;
      try{
        await image.decode();
        if(request!==this.sequence)return;
        this.color=color;this.opened=open;
        this.render(true);
        if (!navigator.connection?.saveData)this.load(color,!open);
      } catch{
        if(request!==this.sequence)return;
        this.targetColor=this.color;this.targetOpen=this.opened;
        this.pending.delete(pathFor(color,open));
        this.all('.status').forEach(n=>{n.classList.add('error');n.textContent=this.t.problem;});
      } finally{
        if(request===this.sequence){
          this.all('.scene').forEach(b=>b.removeAttribute('aria-busy'));
          this.one('[data-action=ask]').disabled=false;
        }
      }
    }
    render(animate=false){
      const t=this.t;
      const alt=[t.title,t[this.color],this.opened?t.openAlt:t.shutAlt].join(' · ');
      const label=this.opened?t.close:t.open;
      const url=resource(pathFor(this.color,this.opened));
      this.all('[data-text]').forEach(el=>el.textContent=t[el.dataset.text]);
      this.all('[data-label]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.label]));
      this.all('[data-color]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.color===this.color)));
      this.all('.door').forEach(b=>{
        b.innerHTML=icon(this.opened?'shut':'open');
        b.append(document.createTextNode(label));
      });
      this.all('.scene').forEach(b=>{
        const im=b.querySelector('img');
        b.setAttribute('aria-label',label+' · '+alt);
        if(im.getAttribute('src')!==url){
          b.querySelector('.previous')?.remove();
          if(animate && !matchMedia('(prefers-reduced-motion: reduce)').matches){
            const old=im.cloneNode(false);
            old.alt='';old.className='previous';old.setAttribute('aria-hidden','true');
            b.append(old);setTimeout(()=>old.remove(),320);
          }
          im.src=url;
        }
        im.alt=alt;
      });
      this.all('.status').forEach(n=>{n.classList.remove('error');n.textContent=alt;});
      this.one('.chosen').textContent=t[this.color];
      this.one('#size').placeholder=t.hint;
      if(this.one('.quote').open)this.message();
    }
    message(){
      const t=this.t, size=this.one('#size').value.trim();
      const lines=[t.intro,t.finish+' — '+t[this.color]];
      if(size)lines.push(t.dimensions+' — '+size);
      this.one('.quote a.cta').href='https://t.me/giometrieuz?text='+encodeURIComponent(lines.join('\n'));
    }
  });
}
