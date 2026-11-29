/* =========================================================
   ATLAS — scroll animation, collection, cart
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Mahsulotlar ----------
     Har bir ko'ylak uchun media (16:9, qizil fon, ko'ylak markazda):
       images/<id>.jpg  — rasm (Flow)
       videos/<id>.mp4  — video (Flow / Veo), ixtiyoriy
     Fayl topilmasa, o'rniga SVG-chizma ko'rsatiladi. */
  const PRODUCTS = [
    { id: 'margilon-klassik',  name: 'Marg‘ilon klassik',  fabric: 'Xon atlas', price: 1250000, badge: { text: 'Xit', gold: true },
      motif: 'diamond', colors: ['#F4B400', '#C8102E', '#5A0A14', '#FFF3D6'], trim: '#C8102E' },
    { id: 'samarqand-lolasi',  name: 'Samarqand lolasi',   fabric: 'Xon atlas', price: 1180000, badge: { text: 'Yangi' },
      motif: 'flame',   colors: ['#B3122A', '#F2C230', '#F07A8B', '#3B0710'], trim: '#F2C230' },
    { id: 'buxoro-tongi',      name: 'Buxoro tongi',       fabric: 'Adras',     price: 990000,
      motif: 'stripe',  colors: ['#E8731A', '#FFD34D', '#A80F24', '#FFF1D0'], trim: '#A80F24' },
    { id: 'xiva-firuzasi',     name: 'Xiva firuzasi',      fabric: 'Xon atlas', price: 1090000,
      motif: 'diamond', colors: ['#1A9E9A', '#F4B400', '#123E6B', '#F7F1E1'], trim: '#F4B400' },
    { id: 'fargona-bahori',    name: 'Farg‘ona bahori',    fabric: 'Adras',     price: 890000, oldPrice: 1050000, badge: { text: '−15%' },
      motif: 'flame',   colors: ['#E84A7A', '#3E9B4F', '#F7CF3E', '#FFF4E4'], trim: '#3E9B4F' },
    { id: 'registon-oqshomi',  name: 'Registon oqshomi',   fabric: 'Xon atlas', price: 1390000, badge: { text: 'Yangi' },
      motif: 'diamond', colors: ['#5B2A86', '#E5B23A', '#C2185B', '#1E1446'], trim: '#E5B23A' },
    { id: 'shahrisabz-anori',  name: 'Shahrisabz anori',   fabric: 'Adras',     price: 1150000,
      motif: 'stripe',  colors: ['#8E0B1E', '#E4573D', '#F0B323', '#1A0A0A'], trim: '#F0B323' },
    { id: 'toshkent-nafosati', name: 'Toshkent nafosati',  fabric: 'Xon atlas', price: 1490000,
      motif: 'flame',   colors: ['#1B1B1F', '#D4A437', '#F5EDE0', '#B3122A'], trim: '#D4A437' },
  ];
  const SIZES = ['S', 'M', 'L', 'XL'];
  const BY_ID = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' so‘m';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const portraitMQ = window.matchMedia('(orientation: portrait)');

  /* =========================================================
     Atlas (abr) naqshlari — SVG generator
     ========================================================= */
  const MOTIFS = {
    diamond: ([a, b, c, d]) => ({ w: 80, h: 140, body: `
      <rect width="80" height="140" fill="${a}"/>
      <path d="M40 0L72 70L40 140L8 70Z" fill="${b}"/>
      <path d="M40 22L60 70L40 118L20 70Z" fill="${c}"/>
      <path d="M40 48L49 70L40 92L31 70Z" fill="${d}"/>
      <rect width="3.5" height="140" fill="${c}"/>
      <path d="M0 0L7 15L0 30ZM80 0L73 15L80 30ZM0 110L7 125L0 140ZM80 110L73 125L80 140Z" fill="${d}"/>` }),
    flame: ([a, b, c, d]) => {
      const small = 'M0 -26C10 -12 12 2 0 26C-12 2 -10 -12 0 -26Z';
      const corners = [[0, 0], [70, 0], [0, 120], [70, 120]]
        .map(([x, y]) => `<path transform="translate(${x} ${y})" d="${small}" fill="${d}"/>`).join('');
      return { w: 70, h: 120, body: `
        <rect width="70" height="120" fill="${a}"/>
        <path d="M35 4C55 34 60 62 35 116C10 62 15 34 35 4Z" fill="${b}"/>
        <path d="M35 30C46 50 49 68 35 98C21 68 24 50 35 30Z" fill="${c}"/>
        <path d="M35 56C39 64 40 72 35 84C30 72 31 64 35 56Z" fill="${d}"/>${corners}` };
    },
    stripe: ([a, b, c, d]) => ({ w: 90, h: 64, body: `
      <rect width="90" height="64" fill="${a}"/>
      <rect width="12" height="64" fill="${b}"/>
      <rect x="16" width="4" height="64" fill="${d}"/>
      <rect x="38" width="24" height="64" fill="${c}"/>
      <path d="M50 4L59 32L50 60L41 32Z" fill="${b}"/>
      <path d="M50 20L54 32L50 44L46 32Z" fill="${d}"/>
      <rect x="70" width="4" height="64" fill="${d}"/>
      <rect x="80" width="10" height="64" fill="${b}"/>` }),
  };

  // "abr" effekti: iplar bo'ylab vertikal siljish (qo'lda bo'yalgan atlasning tishli chetlari)
  const bleedFilter = (id, seed, scale = 12) => `
    <filter id="${id}" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".42 .014" numOctaves="1" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 1 0 0 0  0 0 0 0 0  0 0 0 0 1" result="m"/>
      <feDisplacementMap in="SourceGraphic" in2="m" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;

  const svgURL = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace(/\s{2,}/g, ' '));

  const DRESS = 'M126 38Q150 62 174 38L206 50C228 60 246 110 256 160L270 238L244 244L226 170C222 150 216 132 210 122C212 170 214 200 222 240C234 300 246 350 256 398Q150 414 44 398C54 350 66 300 78 240C86 200 88 170 90 122C84 132 78 150 74 170L56 244L30 238L44 160C54 110 72 60 94 50Z';

  // Zaxira kadr: 16:9, qizil studiya foni, markazda atlas ko'ylak (Flow rasmi bilan bir xil kompozitsiya)
  function sceneSVG(p, seed) {
    const m = MOTIFS[p.motif](p.colors);
    const t = p.trim;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
      <defs>
        <radialGradient id="studio" cx="50%" cy="44%" r="72%">
          <stop offset="0" stop-color="#DA2036"/><stop offset=".48" stop-color="#B0122A"/><stop offset="1" stop-color="#5A0715"/>
        </radialGradient>
        <radialGradient id="spot" cx="50%" cy="46%" r="34%">
          <stop offset="0" stop-color="#FFD9A0" stop-opacity=".2"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2A0208" stop-opacity="0"/><stop offset="1" stop-color="#2A0208" stop-opacity=".5"/>
        </linearGradient>
        <pattern id="ik" width="${m.w}" height="${m.h}" patternUnits="userSpaceOnUse" patternTransform="scale(.55)">${m.body}</pattern>
        ${bleedFilter('bleed', seed)}
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
        <clipPath id="cut"><path d="${DRESS}"/></clipPath>
        <linearGradient id="sh" x1="0" x2="1">
          <stop offset="0" stop-color="#000" stop-opacity=".4"/>
          <stop offset=".2" stop-color="#000" stop-opacity=".06"/>
          <stop offset=".5" stop-color="#fff" stop-opacity=".14"/>
          <stop offset=".8" stop-color="#000" stop-opacity=".06"/>
          <stop offset="1" stop-color="#000" stop-opacity=".4"/>
        </linearGradient>
        <linearGradient id="vs" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".18"/>
          <stop offset=".55" stop-color="#fff" stop-opacity="0"/>
          <stop offset="1" stop-color="#000" stop-opacity=".24"/>
        </linearGradient>
        <radialGradient id="gr"><stop offset="0" stop-color="#2A0208" stop-opacity=".55"/><stop offset="1" stop-color="#2A0208" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#studio)"/>
      <rect width="1600" height="900" fill="url(#spot)"/>
      <rect y="660" width="1600" height="240" fill="url(#floor)"/>
      <g transform="translate(800 455) scale(1.82) translate(-150 -225)">
        <ellipse cx="150" cy="406" rx="150" ry="16" fill="url(#gr)"/>
        <path d="M126 38Q150 27 174 38Q150 61 126 38Z" fill="#2A0A0E"/>
        <g clip-path="url(#cut)">
          <g filter="url(#bleed)"><rect x="-30" y="-30" width="360" height="480" fill="url(#ik)"/></g>
          <path d="M265.7 214L270 238L244 244L238.2 220Z M34.3 214L30 238L56 244L61.8 220Z" fill="${t}"/>
          <path d="M47 383Q150 399 253 383L258 400Q150 416 42 400Z" fill="${t}"/>
          <path d="M46 391Q150 407 254 391" fill="none" stroke="#FFF3D6" stroke-opacity=".75" stroke-width="1.6" stroke-dasharray="1.5 5"/>
          <path d="M206 50C228 60 246 110 256 160L270 238L244 244L226 170C222 150 216 132 210 122Z M94 50C72 60 54 110 44 160L30 238L56 244L74 170C78 150 84 132 90 122Z" fill="#000" fill-opacity=".1"/>
          <g filter="url(#soft)" fill="none" stroke-linecap="round">
            <path d="M118 205C114 272 104 340 92 404" stroke="#000" stroke-opacity=".2" stroke-width="6"/>
            <path d="M182 205C186 272 196 340 208 404" stroke="#000" stroke-opacity=".2" stroke-width="6"/>
            <path d="M150 140C150 230 152 320 150 406" stroke="#fff" stroke-opacity=".14" stroke-width="10"/>
            <path d="M236 118C243 160 249 200 257 236" stroke="#fff" stroke-opacity=".12" stroke-width="6"/>
            <path d="M64 118C57 160 51 200 43 236" stroke="#fff" stroke-opacity=".12" stroke-width="6"/>
          </g>
          <rect x="-20" y="-14" width="340" height="456" fill="url(#sh)"/>
          <rect x="-20" y="-14" width="340" height="456" fill="url(#vs)"/>
          <path d="M206 50C204 80 206 104 210 122 M94 50C96 80 94 104 90 122" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="1.4"/>
          <path d="M126 38Q150 62 174 38" fill="none" stroke="${t}" stroke-width="7"/>
        </g>
        <path d="M150 52V110" stroke="${t}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M150 108L155 115L150 122L145 115Z" fill="${t}"/>
      </g>
    </svg>`;
  }

  // Sahna foni uchun shaffof oltin naqsh
  function stageIkatURL() {
    const m = MOTIFS.diamond(['transparent', '#FFD45C', 'transparent', '#FFD45C']);
    return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="${m.w * 2}" height="${m.h * 2}" viewBox="0 0 ${m.w * 2} ${m.h * 2}">
      <defs><pattern id="t" width="${m.w}" height="${m.h}" patternUnits="userSpaceOnUse">${m.body}</pattern>${bleedFilter('b', 7, 10)}</defs>
      <g filter="url(#b)"><rect width="${m.w * 2}" height="${m.h * 2}" fill="url(#t)"/></g></svg>`);
  }

  // Bo'limlar orasidagi naqshli hoshiya
  function bandURL() {
    return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="20" viewBox="0 0 32 20">
      <rect width="32" height="20" fill="#C8102E"/>
      <path d="M16 1.5L28 10L16 18.5L4 10Z" fill="#F4B400"/>
      <path d="M16 6L22 10L16 14L10 10Z" fill="#C8102E"/>
      <path d="M0 0H32V2H0ZM0 18H32V20H0Z" fill="#7E0A1C"/></svg>`);
  }

  // Flow media: images/<id>.jpg (Nano Banana, 16:9, qizil studiya) va videos/<id>.mp4 (8 s, loop)
  PRODUCTS.forEach((p, i) => {
    p.fallback = svgURL(sceneSVG(p, 3 + i * 5));
    p.photo = p.photo || `images/${p.id}.jpg`;
    p.video = p.video || `videos/${p.id}.mp4`;
    p.src = p.photo;
    p.meta = p.fabric === 'Xon atlas' ? 'Xon atlas · 100% tabiiy ipak' : 'Adras · ipak va paxta';
  });

  // Rasm topilmasa — SVG-chizmaga o'tamiz (barcha <img data-pid> uchun)
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (!(el instanceof HTMLImageElement) || !el.dataset.pid) return;
    const p = BY_ID[el.dataset.pid];
    if (!p || el.src.startsWith('data:')) return;
    p.src = p.fallback;
    document.querySelectorAll(`img[data-pid="${p.id}"]`).forEach((img) => { img.src = p.fallback; });
  }, true);

  const RIM = '<svg class="arch__rim" viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">'
    + '<path class="rim-outer" d="M0 140V48C0 24 26 10 50 0C74 10 100 24 100 48V140Z"/>'
    + '<path class="rim-inner" d="M5.5 140V50C5.5 29 28 16.5 50 7C72 16.5 94.5 29 94.5 50V140"/></svg>';
  const imgHTML = (p, alt, loading = 'lazy') =>
    `<img src="${p.src}" alt="${alt}" data-pid="${p.id}" loading="${loading}" decoding="async">`;
  const archHTML = (p, alt, loading = 'lazy') => `<div class="arch">${imgHTML(p, alt, loading)}${RIM}</div>`;

  // Video: bo'lsa rasm ustida silliq paydo bo'ladi, bo'lmasa jim o'chadi
  function attachVideo(container, p, { autoplay = false, before = null } = {}) {
    if (!p.video || p.noVideo) return null;
    const v = document.createElement('video');
    v.className = 'media-video';
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.setAttribute('aria-hidden', 'true');
    v.preload = autoplay ? 'auto' : 'metadata';
    v.addEventListener('loadeddata', () => v.classList.add('is-ready'), { once: true });
    v.addEventListener('error', () => { p.noVideo = true; v.remove(); }, { once: true });
    v.src = p.video;
    container.insertBefore(v, before);
    if (autoplay) v.play().catch(() => {});
    return v;
  }
  const playV = (v) => { if (v && v.isConnected && v.paused) v.play().catch(() => {}); };
  const pauseV = (v) => { if (v && v.isConnected && !v.paused) v.pause(); };

  /* =========================================================
     DOM
     ========================================================= */
  const nav = $('#nav');
  const stage = $('#top');
  const sticky = $('#stageSticky');
  const ikat = $('#stageIkat');
  const medallion = $('#medallion');
  const backdrop = $('#backdrop');
  const heroDress = $('#heroDress');
  const heroClip = $('#heroClip');
  const heroMedia = $('#heroMedia');
  const heroRim = $('#heroRim');
  const rimOuter = $('.rim-outer', heroRim);
  const rimInner = $('.rim-inner', heroRim);
  const heroUi = $('#heroUi');
  const heroLeft = $('#heroLeft');
  const heroRight = $('#heroRight');
  const fly = $('#fly');
  const caption = $('#caption');
  const progress = $('#stageProgress');
  const shade = $('#stageShade');
  const collection = $('#kolleksiya');
  const grid = $('#grid');

  ikat.style.backgroundImage = `url("${stageIkatURL()}")`;
  $$('.ikat-band').forEach((el) => { el.style.backgroundImage = `url("${bandURL()}")`; });

  const hero = PRODUCTS[0];
  heroMedia.innerHTML = imgHTML(hero, `${hero.name} — sariq-qizil xon atlas ko‘ylak`, 'eager');
  const heroVideo = attachVideo(heroMedia, hero, { autoplay: true });
  $('#heroName').textContent = hero.name;
  $('#heroPrice').textContent = fmt(hero.price);

  const flyItems = PRODUCTS.slice(1).map((p, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'fly__item';
    el.tabIndex = -1;
    el.dataset.pid = p.id;
    el.setAttribute('aria-label', `${p.name} — kolleksiyada ko‘rish`);
    el.innerHTML = archHTML(p, '', 'eager');
    const arch = $('.arch', el);
    const flyVideo = attachVideo(arch, p, { before: $('.arch__rim', arch) });
    fly.appendChild(el);

    const bd = document.createElement('div');
    bd.className = 'backdrop__item';
    bd.innerHTML = imgHTML(p, '', 'eager');
    backdrop.appendChild(bd);
    const bdVideo = attachVideo(bd, p);

    return { el, p, i, bd, bdVideo, flyVideo, t0: 0.14 + i * 0.065, side: i % 2 ? 1 : -1, landed: false, shown: false, bdOn: false };
  });

  /* =========================================================
     Scroll sahnasi
     ========================================================= */
  // [x (vw markazdan), y (vh markazdan), o'lcham (asosiy ko'ylakka nisbatan), burilish°]
  const SLOTS_WIDE = [
    [-0.235, -0.20, 0.46, -7],
    [ 0.235, -0.21, 0.44,  6],
    [-0.385,  0.06, 0.56,  5],
    [ 0.39,   0.085, 0.58, -5],
    [-0.29,   0.25, 0.40, -3],
    [ 0.29,   0.26, 0.40,  4],
    [ 0.405, -0.245, 0.42, 6],   // qora ko'ylak — kattaroq, o'ng yuqorida
  ];
  const SLOTS_TALL = [
    [-0.31, -0.315, 0.40, -7],
    [ 0.31, -0.30,  0.40,  6],
    [-0.40,  0.03,  0.42,  5],
    [ 0.40,  0.05,  0.42, -5],
    [-0.27,  0.33,  0.40,  4],
    [ 0.27,  0.34,  0.42, -6],
    [ 0.00, -0.37,  0.30,  2],
  ];

  const L = {};
  function layout() {
    L.vw = window.innerWidth;
    L.vh = window.innerHeight;
    L.wide = !portraitMQ.matches;
    L.mh = Math.round(Math.min(L.vh * (L.wide ? 0.64 : 0.5), (L.vw * 0.66) / 0.72));
    L.mw = Math.round(L.mh * 0.72);
    L.sB = L.wide ? 0.88 : 0.78;     // variantlar uchib kelganda asosiy ko'ylak o'lchami
    L.sC = L.wide ? 0.84 : 0.74;     // yozuv chiqqanda
    L.liftC = L.wide ? L.vh * 0.03 : 0;
    L.cardCY = L.vh * 0.52;
    L.slots = L.wide ? SLOTS_WIDE : SLOTS_TALL;
    sticky.style.setProperty('--mw', L.mw + 'px');
    sticky.style.setProperty('--mh', L.mh + 'px');

    // 16:9 media: landshaftda balandlik bo'yicha (ko'ylak hech qachon kesilmaydi),
    // ekran 16:9 dan keng bo'lsa — yon tomonlari fonga singib ketadi; portretda ko'ylak sig'adigan qilib
    if (L.wide) {
      L.mediaH = L.vh;
      L.mediaW = (L.vh * 16) / 9;
      L.mediaCY = L.vh * 0.48;
    } else {
      L.mediaW = Math.min(L.vw * 2.6, Math.max(L.vw, (L.vh * 16) / 9));
      L.mediaH = (L.mediaW * 9) / 16;
      L.mediaCY = L.vh * 0.56;
    }
    heroMedia.style.setProperty('--media-w', L.mediaW + 'px');
    heroMedia.style.setProperty('--media-h', L.mediaH + 'px');
    heroMedia.classList.toggle('is-contained', !L.wide && L.mediaH < L.vh * 0.98);
    heroMedia.classList.toggle('is-wide', L.wide && L.mediaW >= L.vw * 0.995);
    heroMedia.classList.toggle('is-pillar', L.wide && L.mediaW < L.vw * 0.995);
    heroRim.setAttribute('viewBox', `0 0 ${L.vw} ${L.vh}`);

    const far = Math.hypot(L.vw, L.vh) * 0.75;
    flyItems.forEach((it, i) => {
      const [sx, sy, , r] = L.slots[i];
      const ex = sx * L.vw;
      const ey = sy * L.vh;
      const len = Math.hypot(ex, ey) || 1;
      const dx = ex / len;
      const dy = ey / len;
      it.ex = ex; it.ey = ey;
      it.sx = ex + dx * far;
      it.sy = ey + dy * far;
      const dist = Math.hypot(it.sx - ex, it.sy - ey);
      it.cx = (it.sx + ex) / 2 - dy * dist * 0.3 * it.side;
      it.cy = (it.sy + ey) / 2 + dx * dist * 0.3 * it.side;
      it.r0 = r + it.side * (70 + i * 12);
    });

    L.animStart = stage.getBoundingClientRect().top + window.scrollY;
    L.animEnd = collection.getBoundingClientRect().top + window.scrollY - L.vh;
    L.headerH = nav.offsetHeight;
  }

  // O'zbek ravog'i (uchli arka) — CSS maskasi bilan bir xil nisbatlar
  function archPath(x0, y0, w, h, closed) {
    const f = (n) => n.toFixed(1);
    const x1 = x0 + w;
    const y1 = y0 + h;
    const ys = y0 + 0.343 * h;
    const c1 = y0 + 0.171 * h;
    const ca = y0 + 0.0714 * h;
    return `M${f(x0)} ${f(y1)}V${f(ys)}C${f(x0)} ${f(c1)} ${f(x0 + 0.26 * w)} ${f(ca)} ${f(x0 + w / 2)} ${f(y0)}`
      + `C${f(x1 - 0.26 * w)} ${f(ca)} ${f(x1)} ${f(c1)} ${f(x1)} ${f(ys)}V${f(y1)}${closed ? 'Z' : ''}`;
  }

  const SHADOW = 'drop-shadow(0 18px 22px rgba(40,0,8,.45))';

  function render(p, q) {
    // 1) Hero matnlari chetga ketadi
    const out = seg(p, 0, 0.07);
    heroUi.style.opacity = String(1 - out);
    heroUi.style.visibility = out >= 1 ? 'hidden' : 'visible';
    if (L.wide) {
      heroLeft.style.transform = `translateY(-46%) translate3d(${(-out * 90).toFixed(1)}px, 0, 0)`;
      heroRight.style.transform = `translateY(-46%) translate3d(${(out * 90).toFixed(1)}px, 0, 0)`;
    } else {
      heroLeft.style.transform = `translate3d(0, ${(-out * 30).toFixed(1)}px, 0)`;
    }

    const end = easeInOut(seg(p, 0.72, 1));
    const cam = 1 + 0.05 * end;
    const capT = easeOut(seg(p, 0.72, 0.84));
    ikat.style.transform = `translate3d(0, ${(-p * L.vh * 0.35).toFixed(1)}px, 0)`;
    medallion.style.transform = `translate(-50%, -50%) rotate(${(p * 140).toFixed(2)}deg) scale(${(0.9 + seg(p, 0.02, 0.2) * 0.35 + end * 0.1).toFixed(4)})`;

    // 2) Butun ekranli ko'ylak ravoq-kartochkaga aylanadi
    const e = easeInOut(seg(p, 0.02, 0.17));
    const cs = lerp(L.sB, L.sC, capT) * cam;
    const ch = L.mh * cs;
    const cw = L.mw * cs;
    const ccy = L.cardCY - L.liftC * capT;
    const w = lerp(L.vw * 1.04, cw, e);
    const h = lerp(L.vh * 1.58, ch, e);
    const cy = lerp(L.vh * 0.23, ccy, e);
    const x0 = L.vw / 2 - w / 2;
    const y0 = cy - h / 2;
    if (e > 0) {
      const d = archPath(x0, y0, w, h, true);
      heroClip.style.clipPath = `path("${d}")`;
      rimOuter.setAttribute('d', d);
      rimInner.setAttribute('d', archPath(x0 + 7, y0 + 11, w - 14, h - 11, false));
    } else {
      heroClip.style.clipPath = 'none';
    }
    heroRim.style.opacity = String(seg(e, 0.35, 1));
    const k = lerp(1, ch / L.mediaH, e);
    const my = lerp(L.mediaCY, ccy, e);
    heroMedia.style.transform = `translate3d(${(L.vw / 2 - L.mediaW / 2).toFixed(1)}px, ${(my - L.mediaH / 2).toFixed(1)}px, 0) scale(${k.toFixed(4)})`;
    heroMedia.style.setProperty('--veil', (1 - e).toFixed(3));
    heroDress.style.filter = e > 0.05 ? `drop-shadow(0 30px 40px rgba(40,0,8,${(0.5 * e).toFixed(2)}))` : 'none';

    // 3) Variantlar uchib keladi, orqada esa har biri butun ekranda
    const capFade = 1 - 0.65 * capT;
    flyItems.forEach((it, i) => {
      const t = seg(p, it.t0, it.t0 + 0.22);
      const el = it.el;

      const a = seg(p, it.t0, it.t0 + 0.08);
      const nextIt = flyItems[i + 1];
      const nxt = nextIt ? seg(p, nextIt.t0, nextIt.t0 + 0.08) : 0;
      const bo = a * (1 - nxt) * capFade;
      const bdOn = bo > 0.002;
      if (bdOn !== it.bdOn) {
        it.bdOn = bdOn;
        it.bd.style.visibility = bdOn ? 'visible' : 'hidden';
        if (bdOn && q < 1) playV(it.bdVideo); else pauseV(it.bdVideo);
      }
      if (bdOn) {
        it.bd.style.opacity = bo.toFixed(3);
        it.bd.style.transform = `scale(${(1.14 - 0.1 * seg(p, it.t0, it.t0 + 0.3)).toFixed(4)})`;
      }

      if (t <= 0) {
        if (it.shown) { el.style.visibility = 'hidden'; el.style.opacity = '0'; it.shown = false; }
        if (it.landed) { it.landed = false; el.classList.remove('is-landed'); el.tabIndex = -1; pauseV(it.flyVideo); }
        return;
      }
      if (!it.shown) { el.style.visibility = 'visible'; it.shown = true; }
      const slot = L.slots[i];
      const fe = easeOut(t);
      const u = 1 - fe;
      let x = u * u * it.sx + 2 * u * fe * it.cx + fe * fe * it.ex;
      let y = u * u * it.sy + 2 * u * fe * it.cy + fe * fe * it.ey;
      y += (Math.sin(p * 9 + i * 1.7) * 7 - (p - 0.6) * 60 * slot[2]) * fe;
      x *= cam; y *= cam;
      const s = lerp(1.5, slot[2], fe) * cam;
      const r = lerp(it.r0, slot[3], fe) + Math.sin(p * 7 + i) * 1.5 * fe;
      const blur = (1 - fe) * 10;
      el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
      el.style.opacity = String(Math.min(1, t * 5));
      el.style.filter = blur > 0.25 ? `blur(${blur.toFixed(1)}px) ${SHADOW}` : SHADOW;
      const landed = t >= 1;
      if (landed !== it.landed) {
        it.landed = landed;
        el.classList.toggle('is-landed', landed);
        el.tabIndex = landed ? 0 : -1;
        if (landed && q < 1) playV(it.flyVideo); else pauseV(it.flyVideo);   // qo'ngach — o'z videosi
      }
    });

    // 4) Yakuniy yozuv
    caption.style.opacity = capT.toFixed(3);
    caption.style.transform = `translate(-50%, ${((1 - capT) * 30).toFixed(1)}px)`;
    progress.style.transform = `scaleY(${p.toFixed(4)})`;
    progress.parentElement.style.opacity = seg(p, 0.05, 0.12).toFixed(3);

    // 5) Kolleksiya ustidan sirg'alib chiqadi
    sticky.style.transform = q > 0 ? `scale(${(1 - 0.06 * q).toFixed(4)})` : '';
    shade.style.opacity = (q * 0.6).toFixed(3);
  }

  // Silliq ("video"dek) harakat: aylantirish holatiga yumshoq yetib boriladi
  let smoothY = window.scrollY;
  let raf = 0;
  let stageAwake = true;
  const progressAt = (y) => clamp((y - L.animStart) / (L.animEnd - L.animStart), 0, 1);

  function tick() {
    const y = window.scrollY;
    smoothY = reduced ? y : smoothY + (y - smoothY) * 0.12;
    if (Math.abs(y - smoothY) < 0.5) smoothY = y;
    const q = clamp((y - L.animEnd) / L.vh, 0, 1);
    render(progressAt(smoothY), q);
    nav.classList.toggle('nav--solid', collection.getBoundingClientRect().top <= L.headerH);

    // sahna yopilganda videolarni to'xtatamiz
    const awake = q < 1;
    if (awake !== stageAwake) {
      stageAwake = awake;
      if (awake) {
        playV(heroVideo);
        flyItems.forEach((it) => { if (it.bdOn) playV(it.bdVideo); if (it.landed) playV(it.flyVideo); });
      } else {
        pauseV(heroVideo);
        flyItems.forEach((it) => { pauseV(it.bdVideo); pauseV(it.flyVideo); });
      }
    }
    raf = smoothY !== y ? requestAnimationFrame(tick) : 0;
  }
  const requestTick = () => { if (!raf) raf = requestAnimationFrame(tick); };

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', () => { layout(); smoothY = window.scrollY; requestTick(); });

  /* ---------- "Kolleksiyani ko'rish" — animatsiyani o'ynatib pastga tushadi ---------- */
  let autoScroll = 0;
  function stopAutoScroll() { if (autoScroll) { cancelAnimationFrame(autoScroll); autoScroll = 0; } }
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((ev) =>
    window.addEventListener(ev, stopAutoScroll, { passive: true }));

  function playTo(targetY, duration) {
    stopAutoScroll();
    if (reduced) { window.scrollTo(0, targetY); return; }
    const startY = window.scrollY;
    const t0 = performance.now();
    const step = (now) => {
      const t = clamp((now - t0) / duration, 0, 1);
      const k = 0.5 - Math.cos(Math.PI * t) / 2;
      window.scrollTo(0, startY + (targetY - startY) * k);
      autoScroll = t < 1 ? requestAnimationFrame(step) : 0;
    };
    autoScroll = requestAnimationFrame(step);
  }
  const collectionTop = () => collection.getBoundingClientRect().top + window.scrollY;

  $('#scrollCta').addEventListener('click', () => playTo(collectionTop(), 5600));

  fly.addEventListener('click', (e) => {
    const item = e.target.closest('.fly__item');
    if (item) goToCard(item.dataset.pid);
  });

  function goToCard(id) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;
    if (card.hidden) setFilter('all');
    const y = card.getBoundingClientRect().top + window.scrollY - L.headerH - 24;
    playTo(y, 1400);
    card.classList.remove('is-flash');
    setTimeout(() => card.classList.add('is-flash'), 1300);
  }

  /* =========================================================
     Kolleksiya
     ========================================================= */
  const ICON_BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 12v5M9.5 14.5h5"/></svg>';

  grid.innerHTML = PRODUCTS.map((p) => `
    <article class="card" id="card-${p.id}" data-fabric="${p.fabric}">
      <div class="card__media" data-pid="${p.id}">
        ${archHTML(p, `${p.name} — ${p.fabric.toLowerCase()} ko‘ylak`)}
        ${p.badge ? `<span class="badge${p.badge.gold ? ' badge--gold' : ''}">${p.badge.text}</span>` : ''}
      </div>
      <div class="card__body">
        <h3 class="card__title">${p.name}</h3>
        <p class="card__meta">${p.meta}</p>
        <div class="sizes" role="group" aria-label="O‘lcham tanlang">
          ${SIZES.map((s) => `<button type="button" class="size" data-size="${s}" aria-pressed="${s === 'M'}">${s}</button>`).join('')}
        </div>
        <div class="card__foot">
          <p class="price">${p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : ''}${fmt(p.price)}</p>
          <button type="button" class="btn-add" data-add="${p.id}">${ICON_BAG}<span>Savatga</span></button>
        </div>
      </div>
    </article>`).join('');

  const cards = $$('.card', grid);
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;

  function revealCards() {
    cards.filter((c) => !c.hidden).forEach((c, i) => {
      c.style.transitionDelay = `${(i % 4) * 80}ms`;
      if (io) io.observe(c); else c.classList.add('is-in');
    });
  }
  revealCards();

  // Kartochka ustiga kelganda — video (bo'lsa)
  $$('.card__media', grid).forEach((m) => {
    const p = BY_ID[m.dataset.pid];
    const arch = $('.arch', m);
    m.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || p.noVideo) return;
      if (!m._v) m._v = attachVideo(arch, p, { before: $('.arch__rim', arch) });
      if (m._v) { m._v.currentTime = 0; playV(m._v); }
    });
    m.addEventListener('pointerleave', () => pauseV(m._v));
  });

  grid.addEventListener('click', (e) => {
    const size = e.target.closest('.size');
    if (size) {
      $$('.size', size.parentElement).forEach((b) => b.setAttribute('aria-pressed', String(b === size)));
      return;
    }
    const add = e.target.closest('.btn-add');
    if (add) {
      const card = add.closest('.card');
      const chosen = $('.size[aria-pressed="true"]', card);
      const id = add.dataset.add;
      addToCart(id, chosen ? chosen.dataset.size : 'M');
      flyToCart($('.arch img', card));
      add.classList.add('is-added');
      $('span', add).textContent = 'Qo‘shildi ✓';
      clearTimeout(add._t);
      add._t = setTimeout(() => { add.classList.remove('is-added'); $('span', add).textContent = 'Savatga'; }, 1500);
    }
  });

  // Mato turi bo'yicha saralash
  const chips = $$('.chip');
  function setFilter(f) {
    chips.forEach((c) => {
      const on = c.dataset.filter === f;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    cards.forEach((c) => { c.hidden = f !== 'all' && c.dataset.fabric !== f; });
    revealCards();
  }
  chips.forEach((c) => c.addEventListener('click', () => setFilter(c.dataset.filter)));

  /* =========================================================
     Savat
     ========================================================= */
  const STORE_KEY = 'atlas-cart-v1';
  let cart = [];
  try {
    cart = (JSON.parse(localStorage.getItem(STORE_KEY)) || []).filter((it) => BY_ID[it.id] && it.qty > 0);
  } catch (_) { cart = []; }
  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) { /* private mode */ } };

  const cartEl = $('#cart');
  const overlay = $('#overlay');
  const cartBtn = $('#cartBtn');
  const cartCount = $('#cartCount');
  const cartList = $('#cartList');
  const cartEmpty = $('#cartEmpty');
  const cartFoot = $('#cartFoot');
  const views = { items: $('#cartItemsView'), checkout: $('#checkoutView'), success: $('#successView') };

  const keyOf = (it) => `${it.id}|${it.size}`;
  const total = () => cart.reduce((s, it) => s + BY_ID[it.id].price * it.qty, 0);
  const count = () => cart.reduce((s, it) => s + it.qty, 0);

  function addToCart(id, size) {
    const found = cart.find((it) => it.id === id && it.size === size);
    if (found) found.qty += 1; else cart.push({ id, size, qty: 1 });
    save();
    renderCart();
    toast(`Savatga qo‘shildi: ${BY_ID[id].name}, ${size}`);
  }

  function renderCart() {
    const n = count();
    cartCount.textContent = String(n);
    cartBtn.setAttribute('aria-label', `Savatni ochish, ${n} ta mahsulot`);
    cartList.innerHTML = cart.map((it) => {
      const p = BY_ID[it.id];
      const k = keyOf(it);
      return `<li class="cart-item">
        <div class="cart-item__thumb">${archHTML(p, '', 'eager')}</div>
        <div>
          <p class="cart-item__name">${p.name}</p>
          <p class="cart-item__meta">O‘lcham: ${it.size} · ${fmt(p.price)}</p>
          <div class="qty">
            <button type="button" data-dec="${k}" aria-label="${p.name}: bittaga kamaytirish">−</button>
            <span>${it.qty}</span>
            <button type="button" data-inc="${k}" aria-label="${p.name}: bittaga ko‘paytirish">+</button>
          </div>
        </div>
        <div class="cart-item__side">
          <span class="cart-item__price">${fmt(p.price * it.qty)}</span>
          <button type="button" class="cart-item__remove" data-remove="${k}">O‘chirish</button>
        </div>
      </li>`;
    }).join('');
    cartEmpty.hidden = n > 0;
    cartFoot.hidden = n === 0;
    $('#cartTotal').textContent = fmt(total());
    $('#checkoutTotal').textContent = fmt(total());
  }

  cartList.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const k = b.dataset.inc || b.dataset.dec || b.dataset.remove;
    const it = cart.find((x) => keyOf(x) === k);
    if (!it) return;
    if (b.dataset.inc) it.qty += 1;
    else if (b.dataset.dec) it.qty -= 1;
    else it.qty = 0;
    cart = cart.filter((x) => x.qty > 0);
    save();
    renderCart();
  });

  function showView(name) {
    Object.entries(views).forEach(([k, v]) => { v.hidden = k !== name; });
  }

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    showView('items');
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    cartEl.classList.add('is-open');
    cartEl.setAttribute('aria-hidden', 'false');
    cartBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => $('#cartClose').focus(), 60);
  }
  function closeCart() {
    if (!cartEl.classList.contains('is-open')) return;
    overlay.classList.remove('is-open');
    cartEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    cartBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    setTimeout(() => { overlay.hidden = true; }, 350);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  cartBtn.addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCart(); });
  cartEl.addEventListener('click', (e) => {
    const c = e.target.closest('[data-close-cart]');
    if (!c) return;
    closeCart();
    if (c.dataset.goto === 'kolleksiya') setTimeout(() => playTo(collectionTop(), 900), 200);
  });

  $('#toCheckout').addEventListener('click', () => { showView('checkout'); $('#checkoutView input[name="name"]').focus(); });
  $('#backToCart').addEventListener('click', () => showView('items'));

  // Buyurtma formasi (hozircha brauzerda; backend yoki Telegram bot ulanishi kerak)
  const form = views.checkout;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.name.value.trim();
    const digits = f.phone.value.replace(/\D/g, '');
    const address = f.address.value.trim();
    const okName = name.length >= 2;
    const okPhone = (digits.length === 12 && digits.startsWith('998')) || digits.length === 9;
    const okAddr = address.length >= 5;
    f.name.setAttribute('aria-invalid', String(!okName));
    f.phone.setAttribute('aria-invalid', String(!okPhone));
    f.address.setAttribute('aria-invalid', String(!okAddr));
    const err = $('#formError');
    if (!okName) { err.textContent = 'Iltimos, ismingizni yozing.'; f.name.focus(); return; }
    if (!okPhone) { err.textContent = 'Telefon raqamni to‘liq kiriting: +998 90 123 45 67'; f.phone.focus(); return; }
    if (!okAddr) { err.textContent = 'Yetkazib berish manzilini yozing.'; f.address.focus(); return; }
    err.textContent = '';

    const order = {
      no: 'AT-' + String(Date.now()).slice(-6),
      name, phone: '+' + (digits.length === 9 ? '998' + digits : digits), address,
      pay: f.pay.value,
      items: cart.map((it) => ({ ...it, name: BY_ID[it.id].name, price: BY_ID[it.id].price })),
      total: total(),
    };
    console.info('[ATLAS] Yangi buyurtma', order);

    $('#orderNo').textContent = order.no;
    cart = [];
    save();
    renderCart();
    form.reset();
    f.phone.value = '+998 ';
    showView('success');
  });

  /* ---------- Savatga uchib boruvchi rasm ---------- */
  function bumpCount() {
    cartCount.classList.remove('bump');
    void cartCount.offsetWidth;
    cartCount.classList.add('bump');
  }
  function flyToCart(img) {
    if (!img || reduced || !img.animate) { bumpCount(); return; }
    const r = img.getBoundingClientRect();
    const t = cartBtn.getBoundingClientRect();
    const g = document.createElement('div');
    g.className = 'ghost';
    g.innerHTML = `<div class="arch"><img src="${img.src}" alt=""></div>`;
    Object.assign(g.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    document.body.appendChild(g);
    const dx = t.left + t.width / 2 - (r.left + r.width / 2);
    const dy = t.top + t.height / 2 - (r.top + r.height / 2);
    const a = g.animate([
      { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.45) rotate(-8deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(-14deg)`, opacity: 0.4 },
    ], { duration: 850, easing: 'cubic-bezier(.45, 0, .3, 1)' });
    a.onfinish = () => { g.remove(); bumpCount(); };
  }

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastT = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
  }

  /* ---------- Nav linklari ---------- */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href').slice(1);
    const target = id === 'top' ? stage : document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const y = id === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY - (id === 'kolleksiya' ? 0 : L.headerH);
    playTo(y, Math.min(2600, 700 + Math.abs(y - window.scrollY) * 0.35));
  }));

  /* ---------- Start ---------- */
  layout();
  smoothY = window.scrollY;
  renderCart();
  tick();
  portraitMQ.addEventListener?.('change', () => { layout(); requestTick(); });
  window.addEventListener('load', () => { layout(); requestTick(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { layout(); requestTick(); });
})();
