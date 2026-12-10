/* الصفحات + الراوتر */
const F = { gender: '', family: '', season: '', max: 270, stock: false, sort: 'sPop' };
let detail = { ml: 50, engrave: false, name: '' };
let quiz = [];
let box = [];
let co = { step: 1, data: { country: 'FR', express: false, pay: 'payCard' } };
let timer;

const section = (title, html) => `<section class="wrap"><h2 class="title">${title}</h2>${html}</section>`;

function homePage() {
  const best = [...PRODUCTS].sort((a, b) => b.count - a.count).slice(0, 4);
  const recent = S.recent.map(P).filter(Boolean).slice(0, 4);
  return `<section class="hero">
      <div><small>${t('heroK')}</small><h1>${t('heroT')}</h1><p>${t('heroS')}</p>
        <a class="btn gold" href="#/shop">${t('shopNow')}</a> <a class="btn outline" href="#/quiz">${t('startQuiz')}</a></div>
      <div class="hero-art">${bottle(P('cuir-florence'))}${bottle(P('nuit-doree'))}${bottle(P('rose-grasse'))}</div>
    </section>
    <div class="wrap perks">${[['✈', 'ship', 'shipS'], ['↺', 'returns', 'returnsS'], ['❀', 'samples', 'samplesS'], ['★', 'points', 'pointsS']].map(([i, a, b]) => `<div><i>${i}</i><b>${t(a)}</b><small>${t(b)}</small></div>`).join('')}</div>
    ${section(t('best'), grid(best))}
    <section class="wrap offer"><div><h2>${t('offer', { x: moneyText(150) })}</h2><code>PARIS20</code></div><div><small>${t('endsIn')}</small><div id="countdown" dir="ltr"></div></div></section>
    ${section(t('families'), `<div class="fams">${Object.entries(FAMILIES).map(([k, n]) => {
      const p = PRODUCTS.find(x => x.family === k);
      return `<button style="--tint:${p.c1}" data-act="fam" data-id="${k}">${bottle(p, false)}<b>${L(n)}</b></button>`;
    }).join('')}</div>`)}
    ${recent.length ? section(t('recent'), grid(recent)) : ''}`;
}

function startCountdown() {
  const end = new Date(); end.setDate(end.getDate() + (7 - end.getDay()) % 7); end.setHours(23, 59, 59, 0);
  const tick = () => {
    const el = $('#countdown');
    if (!el) return;
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    el.textContent = [d, Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(n => String(n).padStart(2, '0')).join(' : ');
  };
  tick(); timer = setInterval(tick, 1000);
}

function filtered() {
  const list = PRODUCTS.filter(p =>
    (!F.gender || p.gender === F.gender) && (!F.family || p.family === F.family) &&
    (!F.season || p.seasons.includes(F.season)) && priceOf(p) <= F.max && (!F.stock || stockOf(p) > 0));
  const by = { sPop: (a, b) => b.count - a.count, sLow: (a, b) => priceOf(a) - priceOf(b), sHigh: (a, b) => priceOf(b) - priceOf(a), sRate: (a, b) => b.rating - a.rating };
  return list.sort(by[F.sort]);
}
function results() {
  const list = filtered();
  return `<p class="muted">${t('results', { x: list.length })}</p>${list.length ? grid(list) : `<p class="empty">${t('noResults')}</p>`}`;
}
function shopPage() {
  const select = (key, label, obj) => `<label>${label}<select data-change="f" data-key="${key}"><option value="">${t('all')}</option>${Object.entries(obj).map(([k, n]) => `<option value="${k}" ${F[key] === k ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label>`;
  return `<section class="wrap shop">
    <aside class="filters"><h3>${t('filters')}</h3>
      ${select('gender', t('gender'), GENDERS)}${select('family', t('family'), FAMILIES)}${select('season', t('season'), SEASONS)}
      <label>${t('maxPrice')}: <b id="maxv">${money(F.max)}</b><input type="range" min="50" max="270" step="5" value="${F.max}" data-input="max"></label>
      <label class="check"><input type="checkbox" data-change="fstock" ${F.stock ? 'checked' : ''}> ${t('inStock')}</label>
      <label>${t('sort')}<select data-change="f" data-key="sort">${['sPop', 'sLow', 'sHigh', 'sRate'].map(k => `<option value="${k}" ${F.sort === k ? 'selected' : ''}>${t(k)}</option>`).join('')}</select></label>
      <button class="btn sm ghost" data-act="resetF">${t('reset')}</button>
    </aside>
    <div id="results">${results()}</div>
  </section>`;
}

function productPage(id) {
  const p = P(id);
  if (!p) return shopPage();
  const stock = stockOf(p), out = stock <= 0;
  const price = priceOf(p, detail.ml) + (detail.engrave ? ENGRAVE : 0);
  const meter = (k, v) => `<div class="meter"><span>${t(k)}</span><div><i style="width:${v * 100 / 12}%"></i></div></div>`;
  const mine = S.reviews[id] || [];
  const samples = [
    { n: 'Camille', r: 5, x: ['ثباته ممتاز والكل سألني عنه.', 'Lasts all day, everyone asked about it.', 'Il tient toute la journée.'] },
    { n: 'Lukas', r: 4, x: ['ريحة راقية والتغليف جميل.', 'Elegant scent, lovely packaging.', 'Élégant, très bel emballage.'] }
  ];
  const similar = PRODUCTS.filter(x => x.id !== id).sort((a, b) => (b.family === p.family) - (a.family === p.family) || (b.gender === p.gender) - (a.gender === p.gender)).slice(0, 4);
  return `<section class="wrap product">
      <div class="card-img big" style="--tint:${p.c1}">${bottle(p)}${detail.engrave && detail.name ? `<span class="engraved">${esc(detail.name)}</span>` : ''}</div>
      <div>
        <small>${esc(p.city)} · ${L(FAMILIES[p.family])} · ${L(GENDERS[p.gender])}</small>
        <h1>${esc(p.name)}</h1>
        <div>${stars(p.rating)} <small>${p.rating} (${p.count + mine.length})</small></div>
        <p>${L(p.desc)}</p>
        <div class="price big">${money(price)}</div>
        <p class="${out || stock < 10 ? 'warn' : 'good'}">${out ? t('out') : stock < 10 ? t('low', { x: stock }) : t('available')}</p>
        <b>${t('size')}</b>
        <div class="chips">${SIZES.map(s => `<button class="chip ${detail.ml === s.ml ? 'on' : ''}" data-act="size" data-ml="${s.ml}"><bdi dir="ltr">${s.ml} ml</bdi> ·${money(priceOf(p, s.ml))}</button>`).join('')}</div>
        <label class="check"><input type="checkbox" data-change="engrave" ${detail.engrave ? 'checked' : ''}> ${t('engrave', { x: moneyText(ENGRAVE) })}</label>
        ${detail.engrave ? `<input data-input="engraveName" maxlength="12" placeholder="${t('engravePh')}" value="${esc(detail.name)}">` : ''}
        <div class="buy">
          ${out ? `<button class="btn" data-act="notify">${t('notify')}</button>` : `<button class="btn" data-act="buy" data-id="${id}">${t('add')}</button>`}
          <button class="btn ghost" data-act="wish" data-id="${id}">${S.wish.includes(id) ? '♥' : '♡'}</button>
          <button class="btn ghost" data-act="compare" data-id="${id}">⇄ ${t('compare')}</button>
          <button class="btn ghost" data-act="share">🔗 ${t('share')}</button>
        </div>
        <h3>${t('pyramid')}</h3>
        <div class="pyramid">${['top', 'heart', 'base'].map(k => `<div class="${k}"><b>${t(k)}</b><span>${p.notes[k].map(n => L(NOTES[n])).join(' · ')}</span></div>`).join('')}</div>
        ${meter('longevity', p.longevity)}${meter('sillage', p.sillage)}
        <div class="chips">${p.seasons.map(s => `<span class="chip">${L(SEASONS[s])}</span>`).join('')}</div>
      </div>
    </section>
    <section class="wrap"><h2 class="title">${t('reviews')}</h2>
      <div class="reviews">
        ${mine.map(r => `<div class="review"><b>${esc(r.n)}</b> ${stars(r.r)}<p>${esc(r.x)}</p></div>`).join('')}
        ${samples.map(r => `<div class="review"><b>${r.n}</b> ${stars(r.r)} <small class="muted">${t('sampleReview')}</small><p>${L(r.x)}</p></div>`).join('')}
      </div>
      <form class="review-form" data-form="review" data-id="${id}"><b>${t('writeReview')}</b>
        <input name="n" required maxlength="30" placeholder="${t('yourName')}">
        <select name="r">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select>
        <textarea name="x" required maxlength="300" placeholder="${t('yourReview')}"></textarea>
        <button class="btn sm">${t('send')}</button>
      </form>
    </section>
    ${section(t('similar'), grid(similar))}`;
}

function wishlistPage() {
  const list = S.wish.map(P).filter(Boolean);
  return section(t('wishlist'), list.length ? grid(list) : `<p class="empty">${t('emptyWish')}</p><a class="btn" href="#/shop">${t('shopNow')}</a>`);
}

function comparePage() {
  const list = S.compare.map(P).filter(Boolean);
  if (!list.length) return section(t('compare'), `<a class="btn" href="#/shop">${t('shopNow')}</a>`);
  const row = (label, fn) => `<tr><th>${label}</th>${list.map(p => `<td>${fn(p)}</td>`).join('')}</tr>`;
  return section(t('compare'), `<div class="scroll"><table class="compare">
    ${row('', p => `<div class="thumb lg">${bottle(p)}</div><a href="#/product/${p.id}"><b>${esc(p.name)}</b></a>`)}
    ${row(t('price'), p => money(priceOf(p)))}
    ${row(t('rating'), p => stars(p.rating) + ' ' + p.rating)}
    ${row(t('family'), p => L(FAMILIES[p.family]))}
    ${row(t('gender'), p => L(GENDERS[p.gender]))}
    ${row(t('longevity'), p => p.longevity + ' h')}
    ${row(t('sillage'), p => p.sillage + ' / 10')}
    ${row(t('season'), p => p.seasons.map(s => L(SEASONS[s])).join(' · '))}
    ${row(t('notes'), p => [...p.notes.top, ...p.notes.heart, ...p.notes.base].map(n => L(NOTES[n])).join(' · '))}
    ${row('', p => `<button class="btn sm" data-act="add" data-id="${p.id}" ${stockOf(p) <= 0 ? 'disabled' : ''}>${t('add')}</button> <button class="link" data-act="compare" data-id="${p.id}">✕</button>`)}
  </table></div>`);
}

/* اختبار العطر */
function quizQuestions() {
  return [
    { q: t('q1'), o: Object.entries(GENDERS).map(([k, n]) => [k, L(n)]) },
    { q: t('q2'), o: Object.entries(FAMILIES).map(([k, n]) => [k, L(n)]) },
    { q: t('q3'), o: Object.entries(SEASONS).map(([k, n]) => [k, L(n)]) },
    { q: t('q4'), o: [['light', t('light')], ['medium', t('medium')], ['strong', t('strong')]] }
  ];
}
function quizPage() {
  const qs = quizQuestions();
  if (quiz.length < qs.length) {
    const cur = qs[quiz.length];
    return section(t('quiz'), `<div class="quiz"><div class="progress"><i style="width:${quiz.length / qs.length * 100}%"></i></div>
      <h3>${cur.q}</h3><div class="options">${cur.o.map(([v, n]) => `<button data-act="answer" data-v="${v}">${n}</button>`).join('')}</div>
      ${quiz.length ? `<button class="link" data-act="quizBack">${t('back')}</button>` : ''}</div>`);
  }
  const [g, fam, season, power] = quiz;
  const want = { light: 5, medium: 7.5, strong: 11 }[power];
  const scored = PRODUCTS.filter(p => stockOf(p) > 0).map(p => {
    let s = 0;
    s += p.gender === g ? 30 : (p.gender === 'unisex' || g === 'unisex') ? 18 : 0;
    s += p.family === fam ? 35 : 0;
    s += p.seasons.includes(season) ? 20 : 0;
    s += Math.max(0, 15 - Math.abs(p.longevity - want) * 3);
    return { p, s: Math.round(s) };
  }).sort((a, b) => b.s - a.s).slice(0, 3);
  return section(t('yourMatch'), `<div class="grid">${scored.map(x => card(x.p, `<div class="match">${t('match', { x: x.s })}</div>`)).join('')}</div><p><button class="btn ghost" data-act="quizReset">${t('again')}</button></p>`);
}

/* علبة العينات */
function builderPage() {
  return section(t('boxT'), `<p>${t('boxS', { x: moneyText(BOX_PRICE) })}</p>
    <div class="box-slots">${[0, 1, 2, 3, 4].map(i => box[i] ? `<button data-act="pick" data-id="${box[i]}">${bottle(P(box[i]), false)}</button>` : `<span>${i + 1}</span>`).join('')}</div>
    <p><b>${t('chosen', { x: box.length })}</b> <button class="btn" data-act="addBox" ${box.length < 5 ? 'disabled' : ''}>${t('boxAdd')}</button></p>
    <div class="picker">${PRODUCTS.map(p => `<button class="${box.includes(p.id) ? 'on' : ''}" data-act="pick" data-id="${p.id}">${bottle(p, false)}<b>${esc(p.name)}</b><small>${L(FAMILIES[p.family])}</small></button>`).join('')}</div>`);
}

/* الدفع */
function checkoutPage() {
  if (!S.cart.length) return section(t('checkout'), `<p class="empty">${t('emptyCart')}</p><a class="btn" href="#/shop">${t('shopNow')}</a>`);
  const d = co.data, x = totals(d.country, d.express);
  const field = (name, type = 'text') => `<label>${t(name)}<input name="${name}" type="${type}" required value="${esc(d[name])}"></label>`;
  let form;
  if (co.step === 1) form = `${field('fullName')}${field('email', 'email')}`;
  if (co.step === 2) form = `<label>${t('country')}<select name="country" data-change="country">${Object.entries(COUNTRIES).map(([k, c]) => `<option value="${k}" ${d.country === k ? 'selected' : ''}>${L(c.n)}</option>`).join('')}</select></label>
    ${field('address')}${field('city')}${field('zip')}
    <label class="check"><input type="radio" name="speed" data-change="speed" value="0" ${!d.express ? 'checked' : ''}> ${t('standard')}</label>
    <label class="check"><input type="radio" name="speed" data-change="speed" value="1" ${d.express ? 'checked' : ''}> ${t('express', { x: moneyText(EXPRESS) })}</label>`;
  if (co.step === 3) form = `${['payCard', 'payPal', 'payCod'].map(k => `<label class="check pay"><input type="radio" name="pay" data-change="pay" value="${k}" ${d.pay === k ? 'checked' : ''}> ${t(k)}</label>`).join('')}<p class="notice">${t('noPay')}</p>`;
  return section(t('checkout'), `<ol class="steps">${[1, 2, 3].map(n => `<li class="${co.step >= n ? 'on' : ''}"><i>${n}</i> ${t('step' + n)}</li>`).join('')}</ol>
    <div class="checkout"><form data-form="checkout">${form}
      <div class="buy">${co.step > 1 ? `<button type="button" class="btn ghost" data-act="coBack">${t('back')}</button>` : ''}<button class="btn">${co.step < 3 ? t('next') : t('placeOrder')}</button></div></form>
    <aside>${S.cart.map(cartLine).join('')}${summaryRows(x)}</aside></div>`);
}

const timeline = st => `<ol class="timeline">${[0, 1, 2, 3].map(i => `<li class="${i <= st ? 'on' : ''}"><i>${i <= st ? '✓' : i + 1}</i>${t('st' + i)}</li>`).join('')}</ol>`;

function successPage(id) {
  const o = S.orders.find(x => x.id === id);
  if (!o) return trackPage();
  return section('🎉 ' + t('thanks'), `<div class="success"><p>${t('orderNo')}: <b dir="ltr">${o.id}</b></p><p>${t('total')}: <b>${money(o.total)}</b></p><p class="good">${t('earned', { x: Math.floor(o.total) })}</p>${timeline(o.status)}
    <button class="btn ghost" data-act="print">${t('invoice')}</button> <a class="btn" href="#/shop">${t('shopNow')}</a></div>`);
}

let trackQuery = '';
function trackResult() {
  if (!trackQuery) return '';
  const o = S.orders.find(x => x.id === trackQuery);
  return o ? `<p><b dir="ltr">${o.id}</b> · ${money(o.total)}</p>${timeline(o.status)}` : `<p class="warn">${t('notFound')}</p>`;
}
function trackPage() {
  return section(t('track'), `<form class="inline narrow" data-form="track"><input name="id" required placeholder="${t('trackPh')}" value="${esc(trackQuery)}"><button class="btn">${t('track')}</button></form><div>${trackResult()}</div>`);
}

function accountPage() {
  const mine = S.orders.filter(o => o.mine).slice().reverse();
  const tier = S.points >= 600 ? 'Or ✦✦✦' : S.points >= 300 ? 'Argent ✦✦' : 'Bronze ✦';
  return section(t('account'), `<div class="stats"><div><small>${t('myPoints')}</small><b>${S.points}</b></div><div><small>${t('level')}</small><b>${tier}</b></div><div><small>${t('myOrders')}</small><b>${mine.length}</b></div></div>
    <h3>${t('myOrders')}</h3>${mine.length ? mine.map(o => `<div class="order"><b dir="ltr">${o.id}</b><span>${new Date(o.date).toLocaleDateString(S.lang)}</span><span>${money(o.total)}</span><span class="chip">${t('st' + o.status)}</span></div>`).join('') : `<p class="muted">${t('noOrders')}</p>`}
    ${S.recent.length ? `<h3>${t('recent')}</h3>${grid(S.recent.map(P).filter(Boolean).slice(0, 4))}` : ''}`);
}

function storesPage() {
  return section(t('stores'), `<div class="stores">${BOUTIQUES.map(b => `<div><h3>${b.city}</h3><p dir="ltr">${b.addr}</p><small>${t('hours')}: <bdi>${b.hours}</bdi></small></div>`).join('')}</div>`);
}

/* الدخول يفضل مفتوح لحد ما التاب يتقفل */
let isOwner = false;
try { isOwner = sessionStorage.getItem('aurele-owner') === '1'; } catch (e) { /* التخزين مقفول */ }
function setOwner(v) {
  isOwner = v;
  try { v ? sessionStorage.setItem('aurele-owner', '1') : sessionStorage.removeItem('aurele-owner'); } catch (e) { /* التخزين مقفول */ }
}

function loginPage() {
  return section('🔒 ' + t('ownerLogin'), `<form class="login" data-form="login">
    <label>${t('password')}<input name="pass" type="password" required autocomplete="current-password"></label>
    <button class="btn">${t('signIn')}</button>
  </form>`);
}

function adminPage() {
  if (!isOwner) return loginPage();
  const revenue = S.orders.reduce((n, o) => n + o.total, 0);
  const days = [...Array(7)].map((_, i) => {
    const d = new Date(Date.now() - (6 - i) * 864e5);
    return { d, v: S.orders.filter(o => new Date(o.date).toDateString() === d.toDateString()).reduce((n, o) => n + o.total, 0) };
  });
  const max = Math.max(1, ...days.map(x => x.v));
  const low = PRODUCTS.filter(p => stockOf(p) < 10).length;
  return section(t('dash'), `<p class="notice">${t('dashNote')}</p>
    <div class="stats"><div><small>${t('revenue')}</small><b>${money(revenue)}</b></div><div><small>${t('orders')}</small><b>${S.orders.length}</b></div><div><small>${t('aov')}</small><b>${money(S.orders.length ? revenue / S.orders.length : 0)}</b></div><div><small>${t('lowStock')}</small><b>${low}</b></div></div>
    <h3>${t('week')}</h3><div class="chart">${days.map(x => `<div><span>${money(x.v)}</span><i style="height:${x.v / max * 130}px"></i><small>${x.d.toLocaleDateString(S.lang, { weekday: 'short' })}</small></div>`).join('')}</div>
    <h3>${t('orders')}</h3><div class="scroll"><table><tr><th>${t('orderNo')}</th><th>${t('customer')}</th><th>${t('total')}</th><th>${t('status')}</th></tr>
      ${S.orders.slice().reverse().map(o => `<tr><td dir="ltr">${o.id}</td><td>${esc(o.name)}</td><td>${money(o.total)}</td><td><select data-change="status" data-id="${o.id}">${[0, 1, 2, 3].map(i => `<option value="${i}" ${o.status === i ? 'selected' : ''}>${t('st' + i)}</option>`).join('')}</select></td></tr>`).join('')}</table></div>
    <h3>${t('products')}</h3><div class="scroll"><table><tr><th>${t('products')}</th><th>${t('price')} (€ · 50 ml)</th><th>${t('stock')}</th></tr>
      ${PRODUCTS.map(p => `<tr><td>${esc(p.name)}</td><td><input type="number" min="1" max="1000" value="${basePrice(p)}" data-change="price" data-id="${p.id}"></td><td><input type="number" min="0" max="999" value="${stockOf(p)}" data-change="stockv" data-id="${p.id}"></td></tr>`).join('')}</table></div>
    <div class="buy"><button class="btn" data-act="csv">${t('export')}</button><button class="btn ghost" data-act="resetDemo">${t('resetDemo')}</button><button class="btn ghost" data-act="signOut">${t('signOut')}</button></div>`);
}

const ROUTES = { '': homePage, shop: shopPage, product: productPage, wishlist: wishlistPage, compare: comparePage, quiz: quizPage, builder: builderPage, checkout: checkoutPage, success: successPage, track: trackPage, account: accountPage, stores: storesPage, admin: adminPage };

function render(keepScroll) {
  clearInterval(timer);
  const [, route = '', arg] = location.hash.split('/');
  const y = window.scrollY;
  $('#view').innerHTML = (ROUTES[route] || homePage)(arg);
  if (route === '' || !ROUTES[route]) startCountdown();
  window.scrollTo(0, keepScroll === true ? y : 0);
}

function navigate() {
  const [, route, arg] = location.hash.split('/');
  if (route === 'product' && P(arg)) {
    detail = { ml: 50, engrave: false, name: '' };
    S.recent = [arg, ...S.recent.filter(x => x !== arg)].slice(0, 8);
    save();
  }
  closeAll(); renderChrome(); render();
}

Object.assign(ACTIONS, {
  fam: el => { F.family = el.dataset.id; location.hash = '#/shop'; },
  resetF: () => { Object.assign(F, { gender: '', family: '', season: '', max: 270, stock: false, sort: 'sPop' }); render(true); },
  size: el => { detail.ml = +el.dataset.ml; render(true); },
  buy: el => { if (addToCart(el.dataset.id, detail.ml, detail.engrave ? detail.name.trim() : '')) openDrawer(); },
  notify: () => toast(t('notified')),
  share: () => {
    const done = () => toast(t('copied'));
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => toast(esc(location.href)));
    else toast(esc(location.href));
  },
  answer: el => { quiz.push(el.dataset.v); render(true); },
  quizBack: () => { quiz.pop(); render(true); },
  quizReset: () => { quiz = []; render(true); },
  pick: el => {
    const id = el.dataset.id, i = box.indexOf(id);
    if (i >= 0) box.splice(i, 1); else if (box.length < 5) box.push(id);
    render(true);
  },
  addBox: () => {
    if (box.length < 5) return;
    S.cart.push({ key: 'box|' + Date.now(), box: [...box], qty: 1 });
    box = []; save(); renderChrome(); render(true); openDrawer();
  },
  coBack: () => { co.step--; render(true); },
  signOut: () => { setOwner(false); render(); },
  print: () => window.print(),
  csv: () => {
    /* منع حقن المعادلات في Excel */
    const cell = v => { let s = String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    const rows = [['order', 'customer', 'total_eur', 'status', 'date'], ...S.orders.map(o => [o.id, o.name, o.total.toFixed(2), o.status, new Date(o.date).toISOString().slice(0, 10)])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + rows.map(r => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'orders.csv'; a.click();
  },
  resetDemo: () => { const keep = { lang: S.lang, theme: S.theme, newsSeen: true }; S = Object.assign(DEFAULTS(), keep); save(); refresh(); toast(t('saved')); }
});

Object.assign(CHANGES, {
  f: el => { F[el.dataset.key] = el.value; $('#results').innerHTML = results(); },
  fstock: el => { F.stock = el.checked; $('#results').innerHTML = results(); },
  engrave: el => { detail.engrave = el.checked; render(true); },
  country: el => { readCheckout(el.form); render(true); },
  speed: el => { readCheckout(el.form); co.data.express = el.value === '1'; render(true); },
  pay: el => { co.data.pay = el.value; },
  status: el => { S.orders.find(o => o.id === el.dataset.id).status = +el.value; save(); toast(t('saved')); },
  price: el => { const v = +el.value; if (v >= 1) { S.priceEdit[el.dataset.id] = v; save(); toast(t('saved')); } render(true); },
  stockv: el => { S.stockEdit[el.dataset.id] = Math.max(0, Math.floor(+el.value || 0)); save(); toast(t('saved')); render(true); }
});

Object.assign(INPUTS, {
  max: el => { F.max = +el.value; $('#maxv').innerHTML = money(F.max); $('#results').innerHTML = results(); },
  engraveName: el => {
    detail.name = el.value;
    const wrap = $('.card-img.big');
    let tag = wrap.querySelector('.engraved');
    if (!tag) { tag = document.createElement('span'); tag.className = 'engraved'; wrap.append(tag); }
    tag.textContent = el.value;
  }
});

function readCheckout(form) {
  new FormData(form).forEach((v, k) => { if (k !== 'speed') co.data[k] = v; });
}

Object.assign(FORMS, {
  checkout: f => {
    readCheckout(f);
    if (co.step < 3) { co.step++; render(true); return; }
    if (!S.cart.length) return;
    const x = totals(co.data.country, co.data.express);
    const next = Math.max(1000, ...S.orders.map(o => +o.id.slice(3))) + 1;
    const o = { id: 'AU-' + next, name: co.data.fullName, total: Math.round(x.total * 100) / 100, status: 0, date: Date.now(), items: cartCount(), mine: true };
    S.orders.push(o);
    S.cart.forEach(i => { if (!i.box) S.stockEdit[i.id] = Math.max(0, stockOf(P(i.id)) - i.qty); });
    S.points += Math.floor(o.total) - x.pointsOff * 20;
    Object.assign(S, { cart: [], coupon: '', gift: false, giftMsg: '', samples: [], usePoints: false });
    co = { step: 1, data: { country: 'FR', express: false, pay: 'payCard' } };
    save();
    location.hash = '#/success/' + o.id;
  },
  review: f => {
    const id = f.dataset.id;
    (S.reviews[id] = S.reviews[id] || []).unshift({ n: f.n.value.trim(), r: +f.r.value, x: f.x.value.trim() });
    save(); render(true); toast(t('saved'));
  },
  login: f => {
    if (f.pass.value !== OWNER_PASSWORD) { toast(t('wrongPass')); f.pass.value = ''; f.pass.focus(); return; }
    setOwner(true); render();
  },
  track: f => { trackQuery = f.id.value.trim().toUpperCase(); render(true); }
});

window.addEventListener('hashchange', navigate);
navigate();
renderChat(false);

/* نافذة الخصم مرة واحدة */
setTimeout(() => {
  if (S.newsSeen || $('.open')) return;
  S.newsSeen = true; save();
  openModal(`<div class="center"><h2>${t('newsT')}</h2><p>${t('newsS')}</p><form class="inline" data-form="news"><input type="email" required placeholder="${t('email')}"><button class="btn">${t('subscribe')}</button></form></div>`);
}, 12000);
