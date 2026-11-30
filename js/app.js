// Логика сайта: данные товаров, состояние, обработчики
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      screen: 'home', slide: 0, mega: null, mtab: 'w', flag: null, hq: 0, sub: false, mode: 'w', pid: 1, color: 0, size: null, warn: false, added: false, acc: 0,
      cart: [],
      favs: {}, q: '', searchOpen: false,
      cats: [], sizes: [], colors: [], prices: [], panel: false, sort: 0, sortOpen: false, shown: 12, v: 0,
      deliv: 0, pay: 0, faq: 0, sent: false, joined: false, orderNo: '', orderTotal: ''
    };
  }
  componentDidMount() {
    // ---------- анимации: интро, курсор «Смотреть», полёт в корзину ----------
    try {
      const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!reduce && !window.__mosssIntro) {
        window.__mosssIntro = true;
        const logo = document.querySelector('.hlogo');
        const ov = document.createElement('div'); ov.className = 'intro';
        if (logo) { const im = document.createElement('img'); im.src = logo.src; im.alt = ''; ov.appendChild(im); }
        document.body.appendChild(ov);
        const im = ov.querySelector('img');
        if (im && im.animate) im.animate([{ opacity: 0, transform: 'scale(.7) rotate(-6deg)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' });
        setTimeout(() => {
          const a = ov.animate ? ov.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], { duration: 750, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'both' }) : null;
          setTimeout(() => ov.remove(), 800);
        }, 900);
      }
      if (!window.__mosssFly) {
        window.__mosssFly = true;
        document.addEventListener('click', (e) => {
          const btn = e.target.closest && e.target.closest('.qa-b, .ic2 .addb:not(.soonb):not(.addb-on), .sticky .btn-dark');
          if (!btn || reduce) return;
          if (btn.classList.contains('btn-dark') && !/корзину/i.test(btn.textContent)) return;
          if (btn.classList.contains('btn-dark') && !document.querySelector('main .sz-on')) return;
          const card = btn.closest('.ic2');
          const src = card ? (card.querySelector('.slides img') || {}) : (document.querySelector('.pgal img') || {});
          const cart = [...document.querySelectorAll('header [aria-label^="Корзина"]')].find((el) => el.offsetParent);
          if (!src.getBoundingClientRect || !cart) return;
          const a = src.getBoundingClientRect(), b = cart.getBoundingClientRect();
          const f = document.createElement('img'); f.src = src.currentSrc || src.src; f.className = 'flyimg';
          Object.assign(f.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
          document.body.appendChild(f);
          const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
          f.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .6}px, ${dy * .6 - 80}px) scale(.45)`, opacity: 1, offset: .55 }, { transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: .4 }], { duration: 800, easing: 'cubic-bezier(.55,0,.3,1)', fill: 'forwards' });
          setTimeout(() => { f.remove(); const c2 = [...document.querySelectorAll('header [aria-label^="Корзина"]')].find((el) => el.offsetParent); if (c2) { c2.classList.remove('bump'); void c2.offsetWidth; c2.classList.add('bump'); } }, 780);
        }, true);
      }
    } catch (e) {}
    try { this._t = setInterval(() => { if (this.state.screen === 'home') this.setState({ slide: (this.state.slide + 1) % 3 }); }, 6000); } catch (e) {}
  }
  componentWillUnmount() { try { clearInterval(this._t); } catch (e) {} }
  renderVals() {
    const st = this.state;
    const B = {
      s1: 'img/r_64011.jpg', s2: 'img/r_64009.jpg', s3: 'img/r_64078.jpg', s4: 'img/r_64079.jpg', s5: 'img/r_64030.jpg', s6: 'img/r_63995.jpg', s7: 'img/r_63992.jpg', s8: 'img/r_64024.jpg', s9: 'img/r_64013.jpg', s10: 'img/r_64080.jpg', s11: 'img/r_64081.jpg', s12: 'img/r_64069.jpg', s13: 'img/r_64070.jpg', s14: 'img/r_64029.jpg', s15: 'img/r_64082.jpg', s16: 'img/r_64049.jpg', s17: 'img/r_64071.jpg', s19: 'img/r_64043.jpg', s20: 'img/r_64047.jpg', w6: 'img/r_64058.jpg', m2: 'img/r_64010.jpg', m3: 'img/r_64067.jpg', m5: 'img/r_64061.jpg', p3: 'img/r_64063.jpg', p4: 'img/r_64016.jpg', n3: 'img/r_64034.jpg', n5: 'img/r_64038.jpg'
    };
    const PAL = { 'Синий': '#2F3E63', 'Хаки': '#6B6A4E', 'Бордовый': '#7A2234', 'Белый': '#F3F2EE', 'Серый': '#B5B3AF', 'Графит': '#5A5856', 'Чёрный': '#000000', 'Беж': '#D9CBB4', 'Розовый': '#EDB3C8', 'Шалфей': '#B9C2AE', 'Лаванда': '#9C93B8', 'Коричневый': '#8A6A4F' };
    const COLOR_ORDER = ['Белый', 'Серый', 'Чёрный', 'Синий', 'Розовый', 'Хаки', 'Бордовый'];
    const SIZES = ['S', 'M', 'L', 'Стандарт'];
    const SORTS = ['Рекомендуем', 'Сначала новые', 'Сначала дешевле', 'Сначала дороже'];
    const PRICES = [['До 3 000 сом', 0, 3000], ['3 000 – 5 000 сом', 3000, 5000], ['5 000 – 8 000 сом', 5000, 8000], ['От 8 000 сом', 8000, 1e9]];
    const HU = 'Худи и свитшоты', PA = 'Штаны', TO = 'Лонгсливы и топы', TE = 'Футболки', JA = 'Куртки', SE = 'Костюмы';
    // [id, пол, название, цена, старая цена (0 — без скидки), фото, фото 2, категория, цвета, размеры, новинка, бестселлер]
    // ---------- Товары MOSSS (из карточек в Telegram) ----------
    // g: 'w' — женское, 'u' — унисекс (видно и в «Женщинам», и в «Мужчинам»)
    // photos: номера фото в папке img (r_<номер>.jpg), первое — главное
    const PRODUCTS = [
      { id: 1, g: 'u', name: 'Wings Hoodie', price: 3200, cat: HU, colors: ['Синий', 'Серый'], sizes: ['Стандарт'], comp: '80% хлопок, 20% полиэстер', desc: 'Кроп-худи с объёмным капюшоном и крыльями из пайеток.', kaspi: 'KSPI/EC93BZjfbJUvvDr', photos: [63992, 63993, 63994, 63995, 63996, 63997], isNew: 1, best: 1 },
      { id: 2, g: 'w', name: 'Military Zip Hoodie', price: 3000, cat: HU, colors: ['Хаки'], sizes: ['Стандарт'], comp: '100% хлопок', desc: 'Кроп-худи на молнии с необработанными краями и объёмным капюшоном в стиле милитари.', kaspi: 'KSPI/4ZUGVPiL4xYS6rY', photos: [63999, 63998, 64000, 64001, 64002] },
      { id: 3, g: 'w', name: 'Forever Young Hoodie', price: 3000, cat: HU, colors: ['Чёрный', 'Серый'], sizes: ['Стандарт'], comp: '80% хлопок, 20% полиэстер', desc: 'Кроп-худи с объёмным капюшоном и маленькими вышитыми деталями в виде диско-шара и звезды.', kaspi: 'KSPI/FmgF9EqhC7p9iFt', photos: [64005, 70003, 64006, 64008, 64007, 64009, 64010, 70004], best: 1 },
      { id: 4, g: 'u', name: 'Young and Free Sweatshirt', price: 2100, cat: HU, colors: ['Синий', 'Серый'], sizes: ['Стандарт'], comp: '100% хлопок', desc: 'Свитшот с вышивкой в леопардовом принте. Цена со скидкой.', kaspi: 'KSPI/2YwPfKrhtTwa5an', photos: [64015, 64012, 64011, 64013, 64014, 64016], best: 1 },
      { id: 5, g: 'u', name: 'MOSSS Pants', price: 3200, cat: PA, colors: ['Серый'], sizes: ['S', 'M', 'L'], comp: '80% хлопок, 20% полиэстер', desc: 'Штаны свободного кроя с завязками. Длина — 110 см.', photos: [64020, 70001, 64018, 64019, 64021], best: 1 },
      { id: 6, g: 'u', name: 'Military Jacket', price: 4000, cat: JA, colors: ['Хаки'], sizes: ['Стандарт'], comp: '', desc: 'Демисезонная куртка без меха, с завязками.', photos: [64024, 64022, 64023, 64025, 64026, 64027] },
      { id: 7, g: 'w', name: 'Fur Crop Jacket', price: 6000, cat: JA, colors: ['Розовый'], sizes: ['S', 'M', 'L'], comp: 'Наполнитель: 100% натуральный гусиный пух', desc: 'Кроп-куртка с наполнителем из натурального гусиного пуха.', photos: [64030, 64029, 64031, 64032], isNew: 1, best: 1 },
      // синяя: цена 8000 осталась от старой карточки (Азема поправила только розовые) — уточнить
      { id: 16, g: 'w', name: 'Fur Crop Jacket', price: 8000, cat: JA, colors: ['Синий'], sizes: ['S', 'M', 'L'], comp: 'Наполнитель: 100% натуральный гусиный пух', desc: 'Кроп-куртка с наполнителем из натурального гусиного пуха.', photos: [64033, 70006, 64034, 64035, 70005], isNew: 1 },
      { id: 8, g: 'w', name: 'Fur Jacket', price: 6500, cat: JA, colors: ['Розовый'], sizes: ['S', 'M', 'L'], comp: 'Наполнитель: натуральный пух', desc: 'Куртка с наполнителем из натурального пуха.', photos: [64038, 64037, 64039, 64040], isNew: 1 },
      { id: 9, g: 'w', name: 'MOSSS Leo Crop Hoodie', price: 3000, cat: HU, colors: ['Серый'], sizes: ['Стандарт'], comp: '', desc: 'Кроп-худи с необработанными краями.', kaspi: 'KSPI/3hDRZ3NvqP9pbup', photos: [64045, 70002, 64042, 64043, 64044] },
      { id: 10, g: 'w', name: 'Forever Young Long Sleeve', price: 2400, cat: TO, colors: ['Белый', 'Серый'], sizes: ['S', 'M'], comp: '', desc: 'Лонгслив кроп-силуэта с широкими рукавами.', photos: [64051, 64048, 64049, 64050, 64052, 64053, 64054, 64047, 64055], isNew: 1 },
      { id: 11, g: 'w', name: 'MOSSS Star T-Shirt', price: 1600, cat: TE, colors: ['Белый'], sizes: ['Стандарт'], comp: '', desc: 'Футболка облегающего силуэта с идеальной длиной.', kaspi: 'KSPI/EcYFLx7Y3yJU22x', photos: [64061, 64057, 64058, 64059, 64060], isNew: 1, best: 1 },
      { id: 12, g: 'w', name: 'Disco Star T-Shirt', price: 1600, cat: TE, colors: ['Белый'], sizes: ['Стандарт'], comp: '', desc: 'Футболка облегающего силуэта с идеальной длиной.', photos: [64064, 64062, 64063], isNew: 1 },
      { id: 13, g: 'w', name: 'MOSSS Diva Sweatshirt', price: 2800, cat: HU, colors: ['Чёрный'], sizes: ['Стандарт'], comp: '100% хлопок', desc: 'Свитшот с блестящими деталями в чёрном цвете.', kaspi: 'KSPI/BAex7wYDwKPWo9G', photos: [64065, 64066, 64067, 64068], isNew: 1 },
      { id: 14, g: 'u', name: 'Zip Cloud Hoodie', price: 3500, cat: HU, colors: ['Серый', 'Чёрный'], sizes: ['S', 'M', 'L'], comp: '', desc: 'Худи на молнии из плотной ткани.', photos: [64070, 64069, 64071, 64072, 64073, 64074], isNew: 1 },
      // «Скоро в наличии»: soon: 1 — купить нельзя, кнопка «Узнать о поступлении». Фото пришлёт бренд.
      { id: 15, g: 'w', name: 'Ацтек', price: 0, cat: HU, colors: ['Серый'], sizes: ['Стандарт'], comp: '', desc: 'Новая модель MOSSS. Скоро в продаже.', photos: ['soon'], soon: 1 }
    ];
    const P = PRODUCTS.map((x) => { const ph = x.photos.map((m) => (typeof window !== 'undefined' && window.IMG && window.IMG['r_' + m + '_jpg']) || 'img/r_' + m + '.jpg'); return { ...x, old: 0, photos: ph, img: ph[0], img2: ph[1] || ph[0], isNew: !!x.isNew, best: !!x.best, soon: !!x.soon, kaspi: x.kaspi ? x.kaspi.replace('KSPI/', 'https://l.kaspi.kz/shop/') : '' }; });
    const byId = (id) => P.find((p) => p.id === id) || P[0];
    const fmt = (n) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' сом';
    const plural = (n, a, b, c) => (n % 10 === 1 && n % 100 !== 11) ? a : ((n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c);
    const offPct = (p) => Math.round((1 - p.price / p.old) * 100);
    const maxOff = Math.max.apply(null, P.filter((p) => p.old).map(offPct));

    // ---------- Данные магазина: заменить на настоящие ----------
    const SHOP = {
      addr: 'Бишкек, ТЦ BOOM, 3-й этаж, бутик С24',
      hours: '[ГРАФИК РАБОТЫ]',
      wa: '996500562031',                 // номер WhatsApp без «+» и пробелов
      waShow: '+996 500 562 031',
      ig: 'https://www.instagram.com/mossss.lover/',
      tt: 'https://www.tiktok.com/@mossss.love',
      tg: 'https://t.me/mossslover',
      map: 'https://2gis.kg/bishkek/search/%D0%A2%D0%A6%20BOOM'
    };
    const waLink = (text) => 'https://wa.me/' + SHOP.wa + '?text=' + encodeURIComponent(text);
    const scrollTop = () => { try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {} };
    const go = (patch) => () => { this.setState({ sortOpen: false, panel: false, searchOpen: false, mega: null, ...patch }); scrollTop(); };
    const catalog = (mode, extra) => go({ screen: 'catalog', mode, flag: null, cats: [], sizes: [], colors: [], prices: [], sort: 0, shown: 12, v: st.v + 1, ...(extra || {}) });
    const openP = (id) => go({ screen: 'product', pid: id, color: 0, size: null, warn: false, added: false, acc: 0 });
    const toggleFav = (id) => () => this.setState({ favs: { ...st.favs, [id]: !st.favs[id] } });
    const favIds = Object.keys(st.favs).filter((k) => st.favs[k]).map(Number);

    const card = (p) => {
      const f = !!st.favs[p.id];
      return {
        name: p.name, img: p.img, img2: p.img2, price: p.price ? fmt(p.price) : 'Цена уточняется',
        ph: p.photos.slice(0, 8).map((src, i) => ({ src, cls: 'im im' + (i + 1), bcls: 'b b' + (i + 1) })), zs: p.photos.slice(0, 8).map((x, i) => 'z z' + (i + 1)),
        nphTxt: p.photos.length > 1 ? p.photos.length + ' фото' : '', isBest: p.best && !p.soon, soonCls: p.soon ? 'is-soon' : '',
        sizesTxt: p.sizes.includes('Стандарт') ? 'Один размер' : 'Размеры ' + p.sizes.join(' · '), hasKaspi: !!p.kaspi && !p.soon,
        favCls2: st.favs[p.id] ? 'fav2 fav2-on' : 'fav2',
        qaTitle: st.cart.some((c) => c.id === p.id) ? 'В корзине ✓ — добавить ещё' : (p.sizes.includes('Стандарт') ? 'Один размер' : 'Выберите размер'),
        qs: p.sizes.map((z) => ({ label: z === 'Стандарт' ? 'В корзину' : z, pick: () => { const ex = st.cart.find((c) => c.id === p.id && c.size === z); this.setState({ cart: ex ? st.cart.map((c) => c === ex ? { ...c, qty: c.qty + 1 } : c) : st.cart.concat([{ id: p.id, size: z, color: 0, qty: 1 }]) }); } })), old: p.old ? fmt(p.old) : '', isSale: !!p.old, off: p.old ? '−' + offPct(p) + '%' : '',
        hasTag: p.isNew || p.best, tagText: p.isNew ? 'Новинка' : 'Бестселлер',
        sw: p.colors.slice(0, 3).map((c) => PAL[c]),
        heart: f ? '#000000' : 'none', favCls: f ? 'fav fav-on' : 'fav', isNew: p.isNew && !p.soon, soon: p.soon, notSoon: !p.soon, wa: waLink('Здравствуйте! Хочу узнать о поступлении модели ' + p.name),
        starFill: f ? '#000000' : 'none', starStroke: f ? '#000000' : '#9A9A9A',
        addCls: st.cart.some((c) => c.id === p.id) ? 'addb addb-on' : 'addb',
        addLabel: st.cart.some((c) => c.id === p.id) ? 'В корзине ✓' : 'В корзину',
        add: () => { if (p.soon) return; if (st.cart.some((c) => c.id === p.id)) { this.setState({ screen: 'cart' }); scrollTop(); return; } this.setState({ cart: st.cart.concat([{ id: p.id, size: p.sizes[Math.min(1, p.sizes.length - 1)], color: 0, qty: 1 }]) }); },
        open: openP(p.id), fav: toggleFav(p.id)
      };
    };

    // ---------- Каталог ----------
    const mode = st.mode;
    const ql = st.q.trim().toLowerCase();
    const base = P.filter((p) => (
      mode === 'w' ? (p.g === 'w' || p.g === 'u') : mode === 'm' ? (p.g === 'm' || p.g === 'u') : mode === 'new' ? p.isNew : mode === 'best' ? p.best :
      mode === 'sale' ? !!p.old : mode === 'fav' ? !!st.favs[p.id] : mode === 'search' ? (ql && (p.name.toLowerCase().includes(ql) || p.cat.toLowerCase().includes(ql))) : true) && (!st.flag || (st.flag === 'new' ? p.isNew : st.flag === 'best' ? p.best : st.flag === 'soon' ? p.soon : !!p.old)));
    const okCat = (p) => st.cats.length === 0 || st.cats.includes(p.cat);
    const okSize = (p) => st.sizes.length === 0 || p.sizes.some((s) => st.sizes.includes(s));
    const okColor = (p) => st.colors.length === 0 || p.colors.some((c) => st.colors.includes(c));
    const okPrice = (p) => st.prices.length === 0 || st.prices.some((i) => p.price >= PRICES[i][1] && p.price < PRICES[i][2]);
    const matches = (p, skip) => (skip === 'cat' || okCat(p)) && (skip === 'size' || okSize(p)) && (skip === 'color' || okColor(p)) && (skip === 'price' || okPrice(p));
    let list = base.filter((p) => matches(p));
    if (st.sort === 1) list = list.slice().sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (st.sort === 2) list = list.slice().sort((a, b) => a.price - b.price);
    if (st.sort === 3) list = list.slice().sort((a, b) => b.price - a.price);
    const upd = (patch) => this.setState({ ...patch, shown: 12, v: st.v + 1 });
    const tog = (arr, x) => arr.includes(x) ? arr.filter((y) => y !== x) : arr.concat([x]);
    const catList = [HU, PA, TO, TE, JA, SE].filter((c) => base.some((p) => p.cat === c));
    const fCats = catList.map((c) => { const n = base.filter((p) => matches(p, 'cat') && p.cat === c).length; const on = st.cats.includes(c); return { label: c, n, on, cls: on ? 'opt opt-on' : (n ? 'opt' : 'opt opt-dis'), pick: () => { if (n || on) upd({ cats: tog(st.cats, c) }); } }; });
    const fSizes = SIZES.filter((s) => base.some((p) => p.sizes.includes(s))).map((s) => { const n = base.filter((p) => matches(p, 'size') && p.sizes.includes(s)).length; const on = st.sizes.includes(s); return { label: s, on, cls: on ? 'sz sz-on' : (n ? 'sz' : 'sz sz-dis'), pick: () => { if (n || on) upd({ sizes: tog(st.sizes, s) }); } }; });
    const fColors = COLOR_ORDER.filter((c) => base.some((p) => p.colors.includes(c))).map((c) => { const n = base.filter((p) => matches(p, 'color') && p.colors.includes(c)).length; const on = st.colors.includes(c); return { label: c, hex: PAL[c], n, on, cls: on ? 'opt opt-on' : (n ? 'opt' : 'opt opt-dis'), pick: () => { if (n || on) upd({ colors: tog(st.colors, c) }); } }; });
    const fPrices = PRICES.map((pr, i) => { const n = base.filter((p) => matches(p, 'price') && p.price >= pr[1] && p.price < pr[2]).length; const on = st.prices.includes(i); return { label: pr[0], n, on, cls: on ? 'opt opt-on' : (n ? 'opt' : 'opt opt-dis'), pick: () => { if (n || on) upd({ prices: tog(st.prices, i) }); } }; });
    const FLAGS = { new: 'Новинки', best: 'Бестселлеры', sale: 'Акции', soon: 'Скоро в наличии' };
    const chips = [].concat(
      st.flag ? [{ label: FLAGS[st.flag], remove: () => upd({ flag: null }) }] : [],
      st.cats.map((c) => ({ label: c, remove: () => upd({ cats: st.cats.filter((x) => x !== c) }) })),
      st.sizes.map((s) => ({ label: s, remove: () => upd({ sizes: st.sizes.filter((x) => x !== s) }) })),
      st.colors.map((c) => ({ label: c, remove: () => upd({ colors: st.colors.filter((x) => x !== c) }) })),
      st.prices.map((i) => ({ label: PRICES[i][0], remove: () => upd({ prices: st.prices.filter((x) => x !== i) }) })));
    const shown = Math.min(st.shown, list.length);
    const TITLES = { soon: 'Скоро в наличии', new: 'Новинки', best: 'Бестселлеры', sale: 'Акции', fav: 'Избранное', search: 'Поиск: «' + st.q.trim() + '»' };
    const NOTES = { soon: 'Новые модели, которые скоро появятся в продаже. Нажмите «Узнать о поступлении» — напишем в WhatsApp.', new: 'Вещи, которые только что приехали.', best: 'То, что выбирают чаще всего.', sale: 'На данный момент акций нет. Следите за обновлениями.', fav: 'Нажмите на сердечко у товара, чтобы сохранить его здесь.' };
    const resetF = () => upd({ cats: [], sizes: [], colors: [], prices: [], flag: null });
    let emptyTitle = 'Ничего не нашлось', emptyText = 'Попробуйте убрать часть фильтров', emptyBtn = 'Сбросить фильтры', emptyGo = resetF;
    if (base.length === 0 && mode === 'fav') { emptyTitle = 'В избранном пусто'; emptyText = 'Отмечайте понравившиеся вещи сердечком'; emptyBtn = 'Смотреть новинки'; emptyGo = catalog('new'); }
    if (base.length === 0 && mode === 'sale') { emptyTitle = 'На данный момент акций нет'; emptyText = 'Следите за обновлениями'; emptyBtn = 'Смотреть новинки'; emptyGo = catalog('new'); }
    if (base.length === 0 && mode === 'search') { emptyTitle = 'По запросу ничего'; emptyText = 'Попробуйте «худи», «штаны» или «лонгслив»'; emptyBtn = 'Смотреть новинки'; emptyGo = catalog('new'); }

    // ---------- Товар ----------
    const pp = byId(st.pid);
    const others = P.filter((p) => p.id !== pp.id && !p.soon && (p.cat === pp.cat || p.g === pp.g));
    const G = pp.photos;
    const DESC = {};
    DESC[HU] = 'Плотный мягкий футер, свободная посадка и глубокий капюшон. Носится и само по себе, и под куртку.';
    DESC[PA] = 'Широкие, на мягкой резинке и с завязками. Сидят хорошо и с кроссовками, и с ботинками.';
    DESC[TO] = 'Тонкий трикотаж, который садится по фигуре. Носится сам по себе и под худи.';
    DESC[TE] = 'Плотный хлопок, который не теряет форму после стирок. База под любой образ.';
    DESC[JA] = 'Молния, карманы и оверсайз-силуэт. Легко накинуть сверху.';
    DESC[SE] = 'Комплект из верха и низа одним цветом. Можно носить вместе или по отдельности.';
    const inCart = st.cart.some((c) => c.id === pp.id && c.size === st.size);
    const addToCart = () => {
      if (pp.soon) return;
      if (!st.size) { this.setState({ warn: true }); return; }
      const ex = st.cart.find((c) => c.id === pp.id && c.size === st.size && c.color === st.color);
      const cart = ex ? st.cart.map((c) => c === ex ? { ...c, qty: c.qty + 1 } : c) : st.cart.concat([{ id: pp.id, size: st.size, color: st.color, qty: 1 }]);
      this.setState({ cart, added: true, warn: false });
    };
    const pf = !!st.favs[pp.id];

    // ---------- Корзина ----------
    const lines = st.cart.map((c, idx) => {
      const p = byId(c.id);
      return {
        name: p.name, img: p.img, size: c.size, color: p.colors[c.color] || p.colors[0], qty: c.qty,
        priceEach: fmt(p.price), lineTotal: fmt(p.price * c.qty),
        favLabel: st.favs[p.id] ? 'В избранном' : 'В избранное',
        open: openP(p.id), toFav: () => this.setState({ favs: { ...st.favs, [p.id]: true } }),
        inc: () => this.setState({ cart: st.cart.map((x, j) => j === idx ? { ...x, qty: Math.min(9, x.qty + 1) } : x) }),
        dec: () => this.setState({ cart: st.cart.map((x, j) => j === idx ? { ...x, qty: Math.max(1, x.qty - 1) } : x) }),
        remove: () => this.setState({ cart: st.cart.filter((x, j) => j !== idx) })
      };
    });
    const cartCount = st.cart.reduce((s, c) => s + c.qty, 0);
    const sub = st.cart.reduce((s, c) => s + byId(c.id).price * c.qty, 0);
    const saving = st.cart.reduce((s, c) => { const p = byId(c.id); return s + (p.old ? (p.old - p.price) * c.qty : 0); }, 0);
    const D = [
      { t: 'По Бишкеку — Яндекс Доставка', s: 'Стоимость зависит от адреса, рассчитаем и напишем', price: null },
      { t: 'Самовывоз — ТЦ BOOM, бутик С24', s: 'В день заказа, в часы работы бутика', price: 0 },
      { t: 'По Кыргызстану — «Ылдам Express»', s: 'Отправим в любой город страны', price: 350 },
      { t: 'По странам СНГ — СДЭК', s: 'Стоимость по тарифу СДЭК, рассчитаем и напишем', price: null }
    ];
    const PAY = [{ t: 'Картой онлайн', s: 'Visa, Mastercard, Элкарт' }, { t: 'В бутике', s: 'Наличными или картой при самовывозе' }];
    const payIdx = st.deliv === 1 ? st.pay : 0;  // заказы с доставкой — только после оплаты
    const dp = D[st.deliv].price || 0;
    const dTxt = (o) => o.price === null ? 'Рассчитаем' : (o.price ? fmt(o.price) : 'Бесплатно');

    const scr = st.screen;
    const navDef = [['Новинки', 'new'], ['Бестселлеры', 'best'], ['Акции', 'sale'], ['Постоянным клиентам', 'loyalty'], ['Доставка и оплата', 'delivery'], ['Помощь', 'help'], ['О бренде', 'about'], ['Контакты', 'contacts']];
    const isOn = (k) => (scr === 'catalog' && st.mode === k) || scr === k;
    const FAQ = [
      { q: 'Сколько дней на возврат?', a: 'Один день после покупки. Вещь не носили, бирки и чек сохранены.' },
      { q: 'Как обменять размер?', a: 'Обмен — только в бутике (ТЦ BOOM, 3-й этаж, С24), в течение одного дня после покупки.' },
      { q: 'Где оформить возврат?', a: 'Возврат и обмен — только офлайн, в бутике MOSSS. Онлайн мы их не оформляем.' },
      { q: 'Можно примерить перед оплатой?', a: 'Да, в бутике MOSSS в ТЦ BOOM.' }
    ];
    const SL = [
      { img: B.s4, pos: '50% 40%', label: 'Новый дроп', go: catalog('new') },
      { img: B.s10, pos: '50% 30%', label: 'Бестселлеры', go: catalog('best') },
      { img: B.s12, pos: '50% 25%', label: 'Zip Cloud Hoodie', go: openP(14) }
    ];
    const ed = (id, img, img2) => { const p = byId(id); return { name: p.name, price: fmt(p.price), img, img2: img2 || p.img2, open: openP(p.id) }; };
    const megaFor = (g, big) => {
      const C = [HU, PA, TO, TE, JA, SE].filter((c) => P.some((p) => (p.g === g || p.g === 'u') && p.cat === c));
      const cls = big ? 'mega-l' : 'mega-l';
      return {
        top: [['Новинки', 'new', 'mega-l mega-b'], ['Бестселлеры', 'best', 'mega-l'], ['Акции', 'sale', 'mega-l'], ['Скоро в наличии', 'soon', 'mega-l']].map((x) => ({ label: x[0], cls: x[2], go: catalog(g, { flag: x[1] }) })),
        cats: [{ label: 'Смотреть все', cls: 'mega-l mega-g', go: catalog(g) }].concat(C.map((c) => ({ label: c, cls: 'mega-l', go: catalog(g, { cats: [c] }) }))),
        other: g === 'w' ? { label: 'Мужчинам', go: () => this.setState({ mega: 'm' }) } : { label: 'Женщинам', go: () => this.setState({ mega: 'w' }) }
      };
    };
    const HELP = [
      { q: 'Как оформить заказ', lines: ['1. Выберите модель, цвет и размер и нажмите «В корзину».', '2. Откройте корзину и нажмите «Оформить заказ».', '3. Укажите имя, телефон и способ доставки.', '4. Выберите способ оплаты и подтвердите заказ. Мы напишем вам, чтобы подтвердить детали.'] },
      { q: 'Как оплатить заказ', lines: ['Картой онлайн — Visa, Mastercard и Элкарт — при оформлении заказа на сайте.', 'Заказы с доставкой отправляем только после оплаты. Оплаты наличными при получении нет.', 'При самовывозе можно оплатить в бутике — наличными или картой.'] },
      { q: 'Сколько стоит доставка', lines: D.map((o) => o.t + ' — ' + dTxt(o).toLowerCase() + '. ' + o.s + '.'), link: 'Все условия доставки', go: go({ screen: 'delivery' }) },
      { q: 'Как узнать о наличии и подобрать размер', lines: ['В карточке товара видны размеры в наличии — недоступные размеры зачёркнуты.', 'Таблица размеров: [ТАБЛИЦА РАЗМЕРОВ].', 'Сомневаетесь с размером? Напишите нам свой рост и привычный размер — сотрудник подскажет и проверит наличие.'], wa: true },
      { q: 'Как оформить возврат', lines: ['Возврат и обмен — только офлайн, в бутике MOSSS: ТЦ BOOM, 3-й этаж, бутик С24.', 'Прийти можно в течение одного дня после покупки.', 'Сохраните чек и первоначальный вид вещи: бирки, упаковку, без следов носки.', 'Остались вопросы — напишите нам в WhatsApp.'], wa: true },
      { q: 'Как связаться с сотрудником', lines: ['WhatsApp: ' + SHOP.waShow, 'Бутик: ' + SHOP.addr + '. ' + SHOP.hours + '.'], wa: true }
    ];
    const qSearch = (s) => () => this.setState({ q: s, screen: 'catalog', mode: 'search', cats: [], sizes: [], colors: [], prices: [], shown: 12, v: st.v + 1 });

    return {
      maxOff: maxOff + '%',
      goHome: go({ screen: 'home' }), goW: catalog('w'), goM: catalog('m'), goNew: catalog('new'), goBest: catalog('best'), goSale: catalog('sale'),
      goFav: catalog('fav'), goCart: go({ screen: 'cart' }), goCheckout: go({ screen: 'checkout' }), goMenu: go({ screen: 'menu' }),
      goLoyalty: go({ screen: 'loyalty' }), goDelivery: go({ screen: 'delivery' }), goAbout: go({ screen: 'about' }), goContacts: go({ screen: 'contacts' }),
      goHoodies: catalog('w', { cats: [HU] }),
      openP1: openP(1), openP3: openP(3), openP4: openP(4), openP14: openP(14), openP20: openP(20),
      nW: (st.mega === 'w' || (!st.mega && isOn('w'))) ? 'hn-on' : '', nM: (st.mega === 'm' || (!st.mega && isOn('m'))) ? 'hn-on' : '',
      nav: navDef.map((n) => ({ label: n[0], cls: isOn(n[1]) ? 'nb nb-on' : 'nb', go: ['loyalty', 'delivery', 'help', 'about', 'contacts'].includes(n[1]) ? go({ screen: n[1] }) : catalog(n[1]) })),
      favCount: favIds.length, cartCount,
      searchOpen: st.searchOpen, q: st.q,
      toggleSearch: () => this.setState({ searchOpen: !st.searchOpen }),
      clearQ: () => this.setState({ searchOpen: false }),
      onQ: (e) => { const v = e.target.value; this.setState(v.trim() ? { q: v, screen: 'catalog', mode: 'search', cats: [], sizes: [], colors: [], prices: [], shown: 12, v: st.v + 1 } : { q: v }); },
      sugg: ['Худи', 'Штаны', 'Свитшот', 'Лонгслив', 'Костюм'].map((s) => ({ label: s, go: qSearch(s) })),
      megaOpen: !!st.mega, megaW: st.mega === 'w', megaM: st.mega === 'm', mega: megaFor(st.mega || 'w'),
      openW: () => this.setState({ mega: st.mega === 'w' ? null : 'w', searchOpen: false }), openM: () => this.setState({ mega: st.mega === 'm' ? null : 'm', searchOpen: false }),
      hoverW: () => { clearTimeout(this._mt); if (this.state.mega !== 'w') this.setState({ mega: 'w', searchOpen: false }); }, hoverM: () => { clearTimeout(this._mt); if (this.state.mega !== 'm') this.setState({ mega: 'm', searchOpen: false }); },
      closeMega: () => { clearTimeout(this._mt); if (this.state.mega) this.setState({ mega: null }); },
      leaveMega: () => { clearTimeout(this._mt); this._mt = setTimeout(() => { if (this.state.mega) this.setState({ mega: null }); }, 350); },
      keepMega: () => { clearTimeout(this._mt); },
      mainCls: st.mega ? 'blurred' : '',
      navRest: navDef.slice(3).map((n) => ({ label: n[0], go: go({ screen: n[1] }) })),
      mmenu: megaFor(st.mtab), mTabW: st.mtab === 'w' ? 'mtab mtab-on' : 'mtab', mTabM: st.mtab === 'm' ? 'mtab mtab-on' : 'mtab',
      mtabW: () => this.setState({ mtab: 'w' }), mtabM: () => this.setState({ mtab: 'm' }),
      sub: st.sub, notSub: !st.sub, subscribe: () => this.setState({ sub: true }),
      isHelp: scr === 'help', shop: SHOP, waHelp: waLink('Здравствуйте! У меня вопрос'),
      goHelp: go({ screen: 'help', hq: 0 }), goReturn: go({ screen: 'help', hq: 4 }), goSize: go({ screen: 'help', hq: 3 }), goSoon: catalog('soon', { flag: 'soon' }),
      help: HELP.map((h, i) => ({ q: h.q, lines: h.lines, hasLink: !!h.link, link: h.link, go: h.go, hasWa: !!h.wa, open: st.hq === i, sign: st.hq === i ? '−' : '+', toggle: () => this.setState({ hq: st.hq === i ? -1 : i }) })),
      delivRows: [
        { t: 'Самовывоз из бутика', note: 'ТЦ BOOM, 3-й этаж, бутик С24. Можно примерить на месте.', when: 'В день заказа', big: '0', unit: 'сом', img: B.s14, pos: '50% 30%' },
        { t: 'По Бишкеку', note: 'Доставляем через Яндекс. Стоимость зависит от адреса — рассчитаем и напишем вам в WhatsApp.', when: 'Яндекс Доставка', big: 'По адресу', unit: '',  img: B.s12, pos: '50% 25%' },
        { t: 'По Кыргызстану', note: 'Отправим службой «Ылдам Express» в любой город страны.', when: 'Ылдам Express', big: String(D[2].price), unit: 'сом', img: B.s3, pos: '50% 35%' }
      ],
      homeSoon: P.filter((p) => p.soon).map(card),
      isHome: scr === 'home', isCatalog: scr === 'catalog', isProduct: scr === 'product', isCart: scr === 'cart', isCheckout: scr === 'checkout',
      isSuccess: scr === 'success', isLoyalty: scr === 'loyalty', isDelivery: scr === 'delivery', isAbout: scr === 'about', isContacts: scr === 'contacts', isMenu: scr === 'menu',
      homeNew: P.filter((p) => p.isNew && !p.soon).slice(0, 8).map(card),
      homeBest: P.filter((p) => p.best).slice(0, 8).map(card),
      tick: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      hasFav: favIds.length > 0, hasCart: cartCount > 0, favIcon: favIds.length ? '#000000' : 'none',
      slides: SL.map((x, i) => ({ ...x, n: i + 1, cls: i === st.slide ? 'hs hs-on' : 'hs', dot: i === st.slide ? 'dot2 dot2-on' : 'dot2', pick: () => this.setState({ slide: i }) })),
      slide: SL[st.slide],
      prevSlide: () => this.setState({ slide: (st.slide + SL.length - 1) % SL.length }),
      nextSlide: () => this.setState({ slide: (st.slide + 1) % SL.length }),
      edA: ed(1, 'img/r_63992.jpg'), edB: ed(7, 'img/r_64030.jpg'), edC: ed(4, 'img/r_64012.jpg', 'img/r_64011.jpg'), edD: ed(13, 'img/r_64066.jpg'), edE: ed(14, 'img/r_64069.jpg'),
      homeMen: [18, 19, 17, 22].map(byId).map(card),
      insta: [B.s5, B.s9, B.s2, B.s13, B.s20, B.s15],
      aboutImgs: ['img/r_70001.jpg', 'img/r_70003.jpg', 'img/r_70005.jpg', 'img/r_70002.jpg', 'img/r_70004.jpg', 'img/r_70006.jpg'],
      isGender: mode === 'w' || mode === 'm', notGender: !(mode === 'w' || mode === 'm'),
      tabW: mode === 'w' ? '' : 'tb-mut', tabM: mode === 'm' ? '' : 'tb-mut',
      catTitle: TITLES[mode] || '', catNote: NOTES[mode] || '', hasCatNote: !!NOTES[mode],
      found: list.length + ' ' + plural(list.length, 'модель', 'модели', 'моделей'),
      panelOpen: st.panel, panelLabel: st.panel ? '− Фильтры' : '+ Фильтры', togglePanel: () => this.setState({ panel: !st.panel, sortOpen: false }),
      countLabel: chips.length ? ' (' + chips.length + ')' : '', hasActive: chips.length > 0, chips, resetF,
      sortOpen: st.sortOpen, sortLabel: SORTS[st.sort],
      toggleSort: () => this.setState({ sortOpen: !st.sortOpen }), closeSort: () => this.setState({ sortOpen: false }),
      sortOpts: SORTS.map((label, i) => ({ label, on: i === st.sort, cls: i === st.sort ? 'sitem sitem-on' : 'sitem', pick: () => upd({ sort: i, sortOpen: false }) })),
      fCats, fSizes, fColors, fPrices,
      showBtn: list.length ? 'Показать ' + list.length : 'Нет подходящих',
      isEmpty: list.length === 0, emptyTitle, emptyText, emptyBtn, emptyGo,
      anim: st.v % 2 ? 'fa' : 'fb',
      items: list.slice(0, shown).map(card),
      shown, catTotal: list.length, progress: list.length ? Math.round(shown / list.length * 100) + '%' : '0%',
      hasMore: shown < list.length, more: () => this.setState({ shown: st.shown + 8 }),
      pr: {
        name: pp.name, price: fmt(pp.price), old: pp.old ? fmt(pp.old) : '', isSale: !!pp.old, off: pp.old ? '−' + offPct(pp) + '%' : '',
        line: pp.g === 'm' ? 'Мужчинам' : 'Женщинам', cat: pp.cat, goLine: catalog(pp.g === 'm' ? 'm' : 'w'),
        hasTag: pp.soon || pp.isNew || pp.best || !!pp.old, soon: pp.soon, notSoon: !pp.soon, wa: waLink('Здравствуйте! Хочу узнать о поступлении модели ' + pp.name),
        tagLine: [pp.soon ? 'Скоро в наличии' : pp.isNew ? 'Новинка' : (pp.best ? 'Бестселлер' : (pp.old ? 'Акция' : '')), pp.g === 'w' ? 'Женщинам' : 'Мужчинам'].filter(Boolean).join(' · '),
        desc: pp.desc || DESC[pp.cat], hasKaspi: !!pp.kaspi && !pp.soon, kaspi: pp.kaspi, colorName: pp.colors[st.color] || pp.colors[0],
        colors: pp.colors.map((n, i) => ({ n, hex: PAL[n], cls: i === st.color ? 'sw sw-on' : 'sw', pick: () => this.setState({ color: i, added: false }) })),
        sizes: (pp.sizes.includes('Стандарт') ? pp.sizes : SIZES.filter((z) => z !== 'Стандарт')).map((s) => { const has = pp.sizes.includes(s); return { label: s, cls: !has ? 'sz sz-dis' : (s === st.size ? 'sz sz-on' : 'sz'), pick: () => { if (has) this.setState({ size: s, warn: false, added: false }); } }; }),
        favLabel: pf ? '♥ В избранном' : '♡ В избранное', fav: toggleFav(pp.id)
      },
      gallery: G.map((src, i) => ({ n: i + 1, src })),
      warn: st.warn, added: st.added,
      addCls: st.added ? 'btn btn-done' : 'btn btn-dark',
      addLabel: st.added ? '✓ Добавлено' : (inCart ? 'Добавить ещё' : 'В корзину — ' + fmt(pp.price)),
      addToCart,
      acc: [
        { title: 'Описание и посадка', text: (pp.desc || DESC[pp.cat]) + ' Размеры: ' + pp.sizes.join(', ') + '.' },
        { title: 'Состав и уход', text: (pp.comp ? pp.comp + '. ' : '') + 'Деликатная стирка при 30°, не отбеливать.' },
        { title: 'Доставка и возврат', text: 'По Бишкеку — Яндекс Доставка, стоимость зависит от адреса. По Кыргызстану — «Ылдам Express», 350 сом. Обмен и возврат — в бутике, в течение одного дня после покупки.' }
      ].map((a, i) => ({ ...a, open: st.acc === i, sign: st.acc === i ? '−' : '+', toggle: () => this.setState({ acc: st.acc === i ? -1 : i }) })),
      related: others.slice(0, 4).map(card),
      cartItems: lines, cartEmpty: lines.length === 0, cartFull: lines.length > 0,
      cartLabel: cartCount + ' ' + plural(cartCount, 'товар', 'товара', 'товаров'),
      subtotal: fmt(sub), saving: fmt(saving), hasSaving: saving > 0,
      deliv: D.map((o, i) => ({ ...o, p: dTxt(o), cls: i === st.deliv ? 'rcard rcard-on' : 'rcard', pick: () => this.setState({ deliv: i }) })),
      pay: (st.deliv === 1 ? PAY : PAY.slice(0, 1)).map((o, i) => ({ ...o, cls: i === payIdx ? 'rcard rcard-on' : 'rcard', pick: () => this.setState({ pay: i }) })),
      needAddr: st.deliv !== 1, pickup: st.deliv === 1,
      delivPrice: dTxt(D[st.deliv]), total: fmt(sub + dp) + (D[st.deliv].price === null ? ' + доставка' : ''),
      cta: payIdx === 0 ? 'Оплатить ' + fmt(sub + dp) : 'Подтвердить заказ',
      placeOrder: () => { if (!st.cart.length) return; this.setState({ screen: 'success', orderNo: 'MS-' + (10421 + st.v), orderTotal: fmt(sub + dp), cart: [] }); scrollTop(); },
      orderNo: st.orderNo, orderTotal: st.orderTotal,
      notJoined: !st.joined, joined: st.joined, join: () => this.setState({ joined: true }),
      tiers: [
        { level: 'С каждой покупки', pct: '2%', name: 'Бонусами', cond: 'Начисляем бонусы с каждой покупки' },
        { level: 'Свыше 50 000 сом', pct: '5%', name: 'Скидка на каждую покупку', cond: 'Когда общая сумма покупок больше 50 000 сом' },
        { level: 'От 100 000 сом', pct: '10%', name: 'Постоянная скидка', cond: 'Когда общая сумма покупок от 100 000 сом' },
        { level: 'В день рождения', pct: '5%', name: 'Скидка на покупку', cond: 'Поздравляем вас скидкой' }
      ],
      perks: [
        { n: '01', t: 'Ранний доступ', s: 'Новые дропы — на день раньше всех' },
        { n: '02', t: 'Закрытые распродажи', s: 'Приглашения только для участников клуба' },
        { n: '03', t: 'Подарок ко дню рождения', s: 'Дополнительная скидка в течение недели' },
        { n: '04', t: 'Бесплатная доставка', s: 'Для уровней «Близкий круг» и «Семья»' }
      ],
      delivInfo: D.map((o) => ({ t: o.t, s: o.price === 0 ? 'ТЦ BOOM, 3-й этаж, бутик С24. Пришлём сообщение, когда заказ будет готов.' : (o.price === null ? 'Через Яндекс, стоимость зависит от адреса.' : 'Отправляем службой «Ылдам Express» в любой город страны.'), when: o.s, p: dTxt(o) })),
      faq: FAQ.map((f, i) => ({ ...f, open: st.faq === i, sign: st.faq === i ? '−' : '+', toggle: () => this.setState({ faq: st.faq === i ? -1 : i }) })),
      values: [
        { n: '01', t: 'Свобода', s: 'Вещи, в которых легко двигаться и быть собой.' },
        { n: '02', t: 'Индивидуальность и Y2K', s: 'Для тех, кто хочет выделяться.' },
        { n: '03', t: 'Свои коллекции', s: 'Разрабатываем сами, шьём на фабрике в Китае. Такого больше нет в Кыргызстане.' }
      ],
      notSent: !st.sent, sent: st.sent, send: () => this.setState({ sent: true })
    };
  }
}

DCRuntime.mount(Component, document.getElementById('app'), document.getElementById('tpl'));
