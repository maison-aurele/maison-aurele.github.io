/* النواة: الحالة، الترجمة، السلة، النوافذ، الأحداث */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEY = 'aurele-demo-v1';
const ENGRAVE = 12, GIFT = 6, EXPRESS = 9, BOX_PRICE = 29;

const DEFAULTS = () => ({
  lang: 'ar', cur: 'EUR', theme: 'light', cart: [], wish: [], compare: [], recent: [], reviews: {},
  coupon: '', gift: false, giftMsg: '', samples: [], usePoints: false, points: 120, orders: seedOrders(), stockEdit: {}, priceEdit: {}, newsSeen: false
});

function seedOrders() {
  const names = ['Camille D.', 'Lukas M.', 'Giulia R.', 'Sofia P.', 'Oliver T.', 'Emma V.', 'Mateo G.'];
  const totals = [184, 98, 262, 147, 79, 315, 128];
  return names.map((n, i) => ({
    id: 'AU-' + (1001 + i), name: n, total: totals[i], status: i < 3 ? 3 : i < 5 ? 2 : 1,
    date: Date.now() - (6 - i) * 864e5, items: 1 + (i % 3), mine: false
  }));
}

let S;
try { S = Object.assign(DEFAULTS(), JSON.parse(localStorage.getItem(KEY) || '{}')); }
catch (e) { S = DEFAULTS(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* التخزين مقفول */ } };

const li = () => LANGS.indexOf(S.lang);
const L = arr => arr[li()];
const t = (k, vars = {}) => {
  let s = T[k] ? T[k][li()] : k;
  for (const v in vars) s = s.replace('{' + v + '}', vars[v]);
  return s;
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = eur => {
  const c = CURRENCIES[S.cur];
  return `<bdi>${c.sym} ${(eur * c.rate).toFixed(2).replace(/\.00$/, '')}</bdi>`;
};
const moneyText = eur => money(eur).replace(/<\/?bdi>/g, '');

const P = id => PRODUCTS.find(p => p.id === id);
const stockOf = p => S.stockEdit[p.id] ?? p.stock;
const basePrice = p => S.priceEdit[p.id] ?? p.price;
const priceOf = (p, ml = 50) => {
  const f = SIZES.find(s => s.ml === ml).f;
  const v = basePrice(p) * f * (p.badge === 'sale' ? 0.85 : 1);
  return Math.round(v * 100) / 100;
};

/* رسم الزجاجة SVG */
let uid = 0;
function bottle(p, label = true) {
  const g = 'g' + (++uid);
  const bodies = [
    '<rect x="45" y="78" width="110" height="145" rx="18"/>',
    '<path d="M68 78h64l18 30v103a14 14 0 0 1-14 14H64a14 14 0 0 1-14-14V108z"/>',
    '<path d="M55 80h90l14 143H41z"/>',
    '<circle cx="100" cy="152" r="73"/>'
  ];
  return `<svg viewBox="0 0 200 250" class="bottle" aria-hidden="true">
  <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.c1}"/><stop offset="1" stop-color="${p.c2}"/></linearGradient></defs>
  <ellipse cx="100" cy="232" rx="68" ry="8" fill="#000" opacity=".13"/>
  <rect x="78" y="22" width="44" height="40" rx="${p.shape === 3 ? 20 : 5}" fill="#2a2118"/>
  <rect x="86" y="58" width="28" height="24" fill="#c9a45c"/>
  <g fill="url(#${g})">${bodies[p.shape]}</g>
  <path d="M65 100v100" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".28"/>
  ${label ? `<rect x="70" y="128" width="60" height="48" rx="2" fill="#fbf6ec" opacity=".93"/>
  <text x="100" y="150" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="17" font-weight="700" fill="#2a2118">A</text>
  <text x="100" y="166" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="8" letter-spacing="1" fill="#2a2118">${esc(p.city.toUpperCase())}</text>` : ''}
  </svg>`;
}

const stars = r => `<span class="stars" aria-label="${r}/5">${'★'.repeat(Math.round(r))}${'☆'.repeat(5 - Math.round(r))}</span>`;

function card(p, extra = '') {
  const out = stockOf(p) <= 0, w = S.wish.includes(p.id), c = S.compare.includes(p.id);
  return `<article class="card">
    <div class="card-img" style="--tint:${p.c1}">
      ${out ? `<span class="badge out">${t('out')}</span>` : p.badge ? `<span class="badge ${p.badge}">${t('b_' + p.badge)}</span>` : ''}
      <button class="heart ${w ? 'on' : ''}" data-act="wish" data-id="${p.id}" aria-label="${t('wishlist')}">${w ? '♥' : '♡'}</button>
      <a href="#/product/${p.id}" aria-label="${esc(p.name)}">${bottle(p)}</a>
      <button class="quick" data-act="quick" data-id="${p.id}">${t('quick')}</button>
    </div>
    <div class="card-body">
      <small>${L(FAMILIES[p.family])} · ${L(GENDERS[p.gender])}</small>
      <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
      <div class="rate">${stars(p.rating)} <small>(${p.count})</small></div>
      ${extra}
      <div class="price">${p.badge === 'sale' ? `<s>${money(basePrice(p))}</s> ` : ''}<b>${money(priceOf(p))}</b></div>
      <div class="card-actions">
        <button class="btn sm" data-act="add" data-id="${p.id}" ${out ? 'disabled' : ''}>${out ? t('out') : t('add')}</button>
        <button class="btn sm ghost ${c ? 'on' : ''}" data-act="compare" data-id="${p.id}" title="${t('compare')}">⇄</button>
      </div>
    </div>
  </article>`;
}
const grid = list => `<div class="grid">${list.map(p => card(p)).join('')}</div>`;

function toast(msg) {
  const el = $('#toast');
  el.innerHTML = msg;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2400);
}

/* السلة */
const cartCount = () => S.cart.reduce((n, i) => n + i.qty, 0);
const unitPrice = i => i.box ? BOX_PRICE : priceOf(P(i.id), i.ml) + (i.engrave ? ENGRAVE : 0);
const qtyInCart = id => S.cart.filter(i => i.id === id).reduce((n, i) => n + i.qty, 0);

function addToCart(id, ml = 50, engrave = '') {
  const p = P(id);
  if (qtyInCart(id) >= stockOf(p)) { toast(t('low', { x: Math.max(stockOf(p), 0) })); return false; }
  const key = [id, ml, engrave].join('|');
  const found = S.cart.find(i => i.key === key);
  if (found) found.qty++; else S.cart.push({ key, id, ml, engrave, qty: 1 });
  save(); renderChrome(); toast('✓ ' + t('added'));
  return true;
}

function totals(country = 'FR', express = false) {
  const sub = S.cart.reduce((n, i) => n + unitPrice(i) * i.qty, 0);
  const c = COUPONS[S.coupon];
  const valid = c && sub >= (c.min || 0);
  const discount = valid && c.pct ? sub * c.pct / 100 : 0;
  const gift = S.gift ? GIFT : 0;
  const free = sub >= FREE_SHIP || (valid && c.freeShip);
  const shipping = !S.cart.length ? 0 : (free ? 0 : COUNTRIES[country].ship) + (express ? EXPRESS : 0);
  /* 100 نقطة = 5 يورو */
  const maxBlocks = Math.min(Math.floor(S.points / 100), Math.floor((sub - discount) / 5));
  const pointsOff = S.usePoints ? Math.max(maxBlocks, 0) * 5 : 0;
  const total = sub - discount - pointsOff + gift + shipping;
  const vatRate = COUNTRIES[country].vat;
  return { sub, discount, gift, shipping, pointsOff, total, vatRate, vat: total - total / (1 + vatRate / 100), maxBlocks };
}

function summaryRows(x) {
  const row = (a, b, cls = '') => `<div class="row ${cls}"><span>${a}</span><span>${b}</span></div>`;
  return row(t('subtotal'), money(x.sub))
    + (x.discount ? row(t('discount') + ' (' + S.coupon + ')', '− ' + money(x.discount), 'good') : '')
    + (x.pointsOff ? row(t('points'), '− ' + money(x.pointsOff), 'good') : '')
    + (x.gift ? row(t('gift', { x: moneyText(GIFT) }).replace(/\s*\(.*\)/, ''), money(x.gift)) : '')
    + row(t('shipping'), x.shipping ? money(x.shipping) : t('free'))
    + row(t('total'), money(x.total), 'total')
    + `<small class="muted">${t('vatIncl', { p: x.vatRate, x: moneyText(x.vat) })}</small>`;
}

function cartLine(i) {
  const p = i.box ? null : P(i.id);
  const name = i.box ? t('box') : esc(p.name);
  const meta = i.box ? i.box.map(id => esc(P(id).name)).join('، ') : `<bdi dir="ltr">${i.ml} ml</bdi>${i.engrave ? ' · ✎ ' + esc(i.engrave) : ''}`;
  return `<div class="line">
    <div class="thumb">${bottle(p || P(i.box[0]), false)}</div>
    <div class="grow"><b>${name}</b><small>${meta}</small>
      <div class="qty"><button data-act="qty" data-key="${esc(i.key)}" data-d="-1">−</button><span>${i.qty}</span><button data-act="qty" data-key="${esc(i.key)}" data-d="1">+</button></div>
    </div>
    <div class="end"><b>${money(unitPrice(i) * i.qty)}</b><button class="link" data-act="remove" data-key="${esc(i.key)}">✕</button></div>
  </div>`;
}

function renderDrawer() {
  const x = totals();
  const left = FREE_SHIP - x.sub;
  const body = !S.cart.length
    ? `<p class="empty">${t('emptyCart')}</p><a class="btn" href="#/shop" data-act="close">${t('shopNow')}</a>`
    : `<div class="freebar"><span>${left > 0 ? t('toFree', { x: moneyText(left) }) : t('gotFree')}</span><i style="width:${Math.min(100, x.sub / FREE_SHIP * 100)}%"></i></div>
      ${S.cart.map(cartLine).join('')}
      <fieldset><legend>${t('pickSamples')}</legend><div class="chips">${PRODUCTS.slice(0, 6).map(p => `<button class="chip ${S.samples.includes(p.id) ? 'on' : ''}" data-act="sample" data-id="${p.id}">${esc(p.name)}</button>`).join('')}</div></fieldset>
      <label class="check"><input type="checkbox" data-change="gift" ${S.gift ? 'checked' : ''}> ${t('gift', { x: moneyText(GIFT) })}</label>
      ${S.gift ? `<textarea data-input="giftMsg" maxlength="140" placeholder="${t('giftMsg')}">${esc(S.giftMsg)}</textarea>` : ''}
      ${x.maxBlocks > 0 ? `<label class="check"><input type="checkbox" data-change="usePoints" ${S.usePoints ? 'checked' : ''}> ${t('usePoints', { n: x.maxBlocks * 100, x: moneyText(x.maxBlocks * 5) })}</label>` : ''}
      <form class="inline" data-form="coupon"><input name="code" placeholder="${t('coupon')}" value="${esc(S.coupon)}"><button class="btn sm ghost">${t('apply')}</button></form>
      ${summaryRows(x)}
      <a class="btn block" href="#/checkout" data-act="close">${t('checkout')}</a>`;
  const d = $('#drawer'), pos = d.scrollTop;
  d.innerHTML = `<div class="drawer-head"><h2>${t('cart')} (${cartCount()})</h2><button class="x" data-act="close">✕</button></div>${body}`;
  d.scrollTop = pos;
}

function openDrawer() { closeAll(); renderDrawer(); $('#drawer').classList.add('open'); $('#overlay').classList.add('show'); }
function openModal(html) {
  const m = $('#modal');
  m.innerHTML = `<button class="x" data-act="close">✕</button>${html}`;
  m.classList.add('open'); $('#overlay').classList.add('show');
}
function closeAll() { $('#drawer').classList.remove('open'); $('#modal').classList.remove('open'); $('#overlay').classList.remove('show'); }

function quickView(id) {
  const p = P(id), out = stockOf(p) <= 0;
  openModal(`<div class="qv"><div class="card-img" style="--tint:${p.c1}">${bottle(p)}</div>
    <div><small>${L(FAMILIES[p.family])}</small><h2>${esc(p.name)}</h2>${stars(p.rating)}<p>${L(p.desc)}</p>
    <p class="price"><b>${money(priceOf(p))}</b> · 50 ml</p>
    <button class="btn" data-act="add" data-id="${p.id}" ${out ? 'disabled' : ''}>${out ? t('out') : t('add')}</button>
    <a class="link" href="#/product/${p.id}" data-act="close">${t('notes')} ←</a></div></div>`);
}

function renderCompareBar() {
  const el = $('#compareBar');
  const hide = !S.compare.length || location.hash.startsWith('#/compare');
  el.classList.toggle('show', !hide);
  if (hide) return;
  el.innerHTML = `<span>${S.compare.map(id => esc(P(id).name)).join(' · ')}</span>
    <a class="btn sm" href="#/compare">${t('compareNow')} (${S.compare.length})</a>
    <button class="link" data-act="clearCompare">${t('clear')}</button>`;
}

/* المساعد */
let chatLog = [];
function renderChat(open) {
  const el = $('#chat');
  if (open !== undefined) el.classList.toggle('open', open);
  el.innerHTML = `<div class="chat-head"><b>✦ Aurèle</b><button class="x" data-act="chat">✕</button></div>
    <div class="chat-body"><div class="msg bot">${t('chatHi')}</div>${chatLog.map(m => `<div class="msg ${m.who}">${m.html}</div>`).join('')}</div>
    <form class="inline" data-form="chat"><input name="q" placeholder="${t('chatPh')}" autocomplete="off"><button class="btn sm">➤</button></form>`;
  const b = el.querySelector('.chat-body');
  b.scrollTop = b.scrollHeight;
}
function botReply(q) {
  const s = q.toLowerCase();
  const has = (...w) => w.some(x => s.includes(x));
  const links = list => list.slice(0, 3).map(p => `<a href="#/product/${p.id}">${esc(p.name)} — ${money(priceOf(p))}</a>`).join('');
  const top = f => [...PRODUCTS].filter(p => stockOf(p) > 0 && f(p)).sort((a, b) => b.rating - a.rating);
  if (has('شحن', 'توصيل', 'ship', 'deliver', 'livraison')) return t('chatShip', { x: moneyText(FREE_SHIP) });
  if (has('خصم', 'كود', 'عرض', 'discount', 'code', 'promo', 'remise')) return t('chatDeal');
  if (has('هدية', 'gift', 'cadeau')) return t('chatGift') + links(top(() => true));
  if (has('صيف', 'summer', 'été')) return t('chatTry') + links(top(p => p.seasons.includes('summer')));
  if (has('شتا', 'winter', 'hiver')) return t('chatTry') + links(top(p => p.seasons.includes('winter')));
  if (has('رجال', 'راجل', 'homme') || /\bmen\b/.test(s)) return t('chatTry') + links(top(p => p.gender === 'men'));
  if (has('نسا', 'حريم', 'بنت', 'women', 'femme')) return t('chatTry') + links(top(p => p.gender === 'women'));
  if (has('عود', 'oud')) return t('chatTry') + links(top(p => p.notes.heart.includes('oud')));
  return t('chatIdk');
}

/* الهيدر والفوتر */
function renderChrome() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.theme = S.theme;
  const route = location.hash.split('/')[1] || '';
  const nav = [['', 'home'], ['shop', 'shop'], ['quiz', 'quiz'], ['builder', 'builder'], ['track', 'track'], ['stores', 'stores'], ['admin', 'admin']];
  $('#announce').innerHTML = `<span>${t('announce', { x: moneyText(FREE_SHIP) })}</span><em>${t('demo')}</em>`;
  $('#header').innerHTML = `<div class="bar">
      <button class="icon burger" data-act="menu" aria-label="menu">☰</button>
      <a class="logo" href="#/">Maison <b>Aurèle</b></a>
      <div class="search"><input id="q" type="search" placeholder="${t('search')}" autocomplete="off"><div id="suggest"></div></div>
      <div class="tools">
        <select data-change="lang" aria-label="language">${[['ar', 'العربية'], ['en', 'English'], ['fr', 'Français']].map(([v, n]) => `<option value="${v}" ${S.lang === v ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <select data-change="cur" aria-label="currency">${Object.keys(CURRENCIES).map(c => `<option ${S.cur === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
        <button class="icon" data-act="theme" aria-label="theme">${S.theme === 'dark' ? '☀' : '☾'}</button>
        <a class="icon" href="#/account" aria-label="${t('account')}">☺</a>
        <a class="icon" href="#/wishlist" aria-label="${t('wishlist')}">♡${S.wish.length ? `<i>${S.wish.length}</i>` : ''}</a>
        <button class="icon" data-act="cart" aria-label="${t('cart')}">👜${cartCount() ? `<i>${cartCount()}</i>` : ''}</button>
      </div>
    </div>
    <nav>${nav.map(([r, k]) => `<a href="#/${r}" class="${route === r ? 'on' : ''}">${t(k)}</a>`).join('')}</nav>`;
  $('#footer').innerHTML = `<div><b class="logo">Maison <b>Aurèle</b></b><p>${t('about')}</p></div>
    <div>${nav.slice(1).map(([r, k]) => `<a href="#/${r}">${t(k)}</a>`).join('')}</div>
    <div><b>${t('newsT')}</b><form class="inline" data-form="news"><input type="email" required placeholder="${t('email')}"><button class="btn sm">${t('subscribe')}</button></form></div>`;
  renderCompareBar();
}

/* الأحداث */
const ACTIONS = {
  close: () => closeAll(),
  cart: () => openDrawer(),
  menu: () => $('#header nav').classList.toggle('open'),
  theme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); renderChrome(); },
  chat: () => renderChat(!$('#chat').classList.contains('open')),
  quick: el => quickView(el.dataset.id),
  add: el => addToCart(el.dataset.id),
  wish: el => {
    const id = el.dataset.id, i = S.wish.indexOf(id);
    i < 0 ? S.wish.push(id) : S.wish.splice(i, 1);
    save(); toast(t(i < 0 ? 'wished' : 'unwished')); refresh();
  },
  compare: el => {
    const id = el.dataset.id, i = S.compare.indexOf(id);
    if (i >= 0) S.compare.splice(i, 1);
    else if (S.compare.length >= 3) return toast(t('compareMax'));
    else S.compare.push(id);
    save(); refresh();
  },
  clearCompare: () => { S.compare = []; save(); refresh(); },
  qty: el => {
    const i = S.cart.find(x => x.key === el.dataset.key), d = +el.dataset.d;
    if (!i) return;
    if (d > 0 && !i.box && qtyInCart(i.id) >= stockOf(P(i.id))) return toast(t('low', { x: stockOf(P(i.id)) }));
    i.qty += d;
    if (i.qty < 1) S.cart = S.cart.filter(x => x !== i);
    save(); cartChanged();
  },
  remove: el => { S.cart = S.cart.filter(x => x.key !== el.dataset.key); save(); cartChanged(); },
  sample: el => {
    const id = el.dataset.id, i = S.samples.indexOf(id);
    if (i >= 0) S.samples.splice(i, 1);
    else { S.samples.push(id); if (S.samples.length > 2) S.samples.shift(); }
    save(); renderDrawer();
  }
};

function cartChanged() {
  renderChrome(); renderDrawer();
  if (location.hash.startsWith('#/checkout')) render(true);
}
/* إعادة رسم بدون ما الصفحة تطلع لفوق */
function refresh() { renderChrome(); render(true); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && ACTIONS[el.dataset.act]) ACTIONS[el.dataset.act](el, e);
  if (!e.target.closest('.search')) { const s = $('#suggest'); if (s) s.innerHTML = ''; }
});

const CHANGES = {
  lang: el => { S.lang = el.value; save(); refresh(); renderChat(); },
  cur: el => { S.cur = el.value; save(); refresh(); },
  gift: el => { S.gift = el.checked; save(); cartChanged(); },
  usePoints: el => { S.usePoints = el.checked; save(); cartChanged(); }
};
document.addEventListener('change', e => {
  const k = e.target.dataset.change;
  if (k && CHANGES[k]) CHANGES[k](e.target);
});

const INPUTS = { giftMsg: el => { S.giftMsg = el.value; save(); } };
document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    const v = e.target.value.trim().toLowerCase();
    const hits = !v ? [] : PRODUCTS.filter(p => {
      const notes = [...p.notes.top, ...p.notes.heart, ...p.notes.base].flatMap(n => NOTES[n]);
      return [p.name, p.city, ...FAMILIES[p.family], ...notes].join(' ').toLowerCase().includes(v);
    }).slice(0, 6);
    $('#suggest').innerHTML = hits.map(p => `<a href="#/product/${p.id}"><span class="thumb">${bottle(p, false)}</span><span>${esc(p.name)}</span><b>${money(priceOf(p))}</b></a>`).join('')
      || (v ? `<p>${t('noResults')}</p>` : '');
  }
  const k = e.target.dataset.input;
  if (k && INPUTS[k]) INPUTS[k](e.target);
});

const FORMS = {
  coupon: f => {
    const code = f.code.value.trim().toUpperCase();
    const c = COUPONS[code];
    if (!code) { S.coupon = ''; }
    else if (!c) { toast(t('badCoupon')); return; }
    else if (totals().sub < (c.min || 0)) { toast(t('minCoupon', { x: moneyText(c.min) })); return; }
    else { S.coupon = code; toast(t('okCoupon')); }
    save(); cartChanged();
  },
  chat: f => {
    const q = f.q.value.trim();
    if (!q) return;
    chatLog.push({ who: 'me', html: esc(q) }, { who: 'bot', html: botReply(q) });
    renderChat();
    $('#chat input').focus();
  },
  news: f => { f.reset(); S.newsSeen = true; save(); openModal(`<div class="center"><h2>🎁</h2><h2>${t('yourCode')}</h2></div>`); }
};
document.addEventListener('submit', e => {
  const k = e.target.dataset.form;
  if (!k) return;
  e.preventDefault();
  if (FORMS[k]) FORMS[k](e.target);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
