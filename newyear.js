/* trp new year special, a separate add-on like the christmas one.
   It sits on top of the site and changes nothing in it.
   On:  30 dec 2026, 00:30 india time.   Off by itself: 2 jan 2027, 00:00 india time.
   Remove for good: delete this file and the one line that loads it in index.html.
   Preview any day: add ?ny=1 to the address.  Hide it: ?ny=0.
   Practise the midnight moment: ?ny=demo (labelled "demo", the real countdown is not changed). */
(function () {
  var CAMPAIGN = {
    year: 2027,
    startsAt: '2026-12-30T00:30:00+05:30',
    midnightAt: '2027-01-01T00:00:00+05:30',
    endsAt: '2027-01-02T00:00:00+05:30',
    zoneLabel: 'india time (ist)'
  };

  var q = (location.search.match(/[?&]ny=([a-z0-9]+)/) || [])[1];
  var now = Date.now(), START = Date.parse(CAMPAIGN.startsAt), MID = Date.parse(CAMPAIGN.midnightAt), END = Date.parse(CAMPAIGN.endsAt);
  var on = q === '1' || q === 'demo' || (q !== '0' && now >= START && now < END);
  if (!on) return;

  var DEMO = q === 'demo';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = innerWidth < 700 || matchMedia('(pointer: coarse)').matches;
  var Y = String(CAMPAIGN.year);
  var DISP = '"Archivo Variable","Archivo","Arial Narrow",sans-serif';
  var BODY = '"Plus Jakarta Sans Variable","Plus Jakarta Sans",system-ui,sans-serif';

  /* palettes: trp lime first, then the night colours */
  var PAL = {
    'trp lime': ['#b5e61d', '#e9f7a8', '#ffffff', '#d4f25a'],
    'champagne': ['#eac785', '#fff1d2', '#f6dca4', '#ffffff'],
    'sapphire': ['#66d9ff', '#3f7cff', '#c9efff', '#ffffff'],
    'violet': ['#a988ff', '#855cff', '#e3d8ff', '#66d9ff'],
    'rose gold': ['#f3b7a0', '#ffd9c7', '#eac785', '#ffffff']
  };
  var palName = 'trp lime';
  function pal() { return PAL[palName]; }
  function pick(a) { return a[(Math.random() * a.length) | 0]; }

  /* ---------- styles ---------- */
  var css = [
    ':root{--n-ink:#080a14;--n-night:#10162f;--n-sap:#182750;--n-gold:#eac785;--n-plat:#e5eaf5;--n-lime:#b5e61d}',
    /* the pill on the site */
    '.n-pill{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:18;display:flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border:0;border-radius:99px;cursor:pointer;background:linear-gradient(135deg,#10162f,#080a14);color:var(--n-plat);box-shadow:0 0 0 1.5px rgba(234,199,133,.75),0 12px 30px rgba(8,10,20,.35);font:600 13px/1.15 ' + BODY + ';text-align:left}',
    '.n-pill:focus-visible{outline:3px solid var(--n-gold);outline-offset:3px}',
    '.n-pill .n-ic{position:relative;width:42px;height:42px;border-radius:50%;background:#9acd2e;color:#121310;display:grid;place-items:center;font:500 17px/1 ' + DISP + ';font-stretch:75%;flex:none;overflow:hidden}',
    '.n-pill .n-ic::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.7) 50%,transparent 65%);translate:-120% 0;animation:n-sweep 3.6s ease-in-out infinite}',
    '@keyframes n-sweep{0%,55%{translate:-120% 0}85%,100%{translate:120% 0}}',
    '.n-pill b{display:block;font-weight:750;color:#fff}.n-pill small{display:block;font-size:11px;color:var(--n-gold);font-variant-numeric:tabular-nums;margin-top:2px}',
    '.n-pill i{font-style:normal;color:var(--n-gold)}',
    /* a small gold tag on the black headline block */
    '.hero .lock span:nth-child(3){position:relative}',
    '.hero .lock span:nth-child(3)::after{content:"hello ' + Y + '";position:absolute;right:-.08em;top:-.36em;font:700 max(12px,.17em)/1 ' + BODY + ';letter-spacing:0;padding:.42em .7em .48em;border-radius:99px;background:linear-gradient(120deg,#c9a45f,#f6e2b3 45%,#c9a45f);color:#121310;rotate:6deg;box-shadow:0 4px 12px rgba(0,0,0,.25);pointer-events:none}',
    /* the full-screen sky */
    '.n-sky{position:fixed;inset:0;z-index:46;overflow:hidden;color:var(--n-plat);font-family:' + BODY + ';background:radial-gradient(120% 90% at 50% 110%,#182750 0%,#10162f 42%,#080a14 100%);opacity:0;transition:opacity .7s ease;touch-action:manipulation;-webkit-user-select:none;user-select:none}',
    '.n-sky.in{opacity:1}.n-sky.out{opacity:0;pointer-events:none}',
    '.n-stars{position:absolute;inset:-4%;pointer-events:none;will-change:transform;transition:transform .9s cubic-bezier(.2,.7,.2,1)}',
    '.n-stars i{position:absolute;border-radius:50%;background:#fff;animation:n-tw 4s ease-in-out infinite}',
    '@keyframes n-tw{0%,100%{opacity:var(--o)}50%{opacity:calc(var(--o)*.35)}}',
    '.n-glow{position:absolute;left:50%;bottom:-30vh;width:140vw;height:70vh;translate:-50% 0;border-radius:50%;background:radial-gradient(closest-side,rgba(234,199,133,.22),transparent);pointer-events:none}',
    '.n-city{position:absolute;left:0;right:0;bottom:0;width:100%;height:auto;display:block;pointer-events:none}',
    '.n-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
    '.n-top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(14px + env(safe-area-inset-top)) 16px 0;z-index:3;pointer-events:none}',
    '.n-top>*{pointer-events:auto}',
    '.n-badge{display:inline-flex;align-items:center;gap:10px;font:650 13px/1 ' + BODY + ';color:var(--n-plat)}',
    '.n-badge span{width:34px;height:34px;border-radius:50%;background:#9acd2e;color:#121310;display:grid;place-items:center;font:500 15px/1 ' + DISP + ';font-stretch:75%}',
    '.n-btn{min-height:44px;padding:0 18px;border-radius:99px;border:0;cursor:pointer;font:700 13.5px/1 ' + BODY + ';background:rgba(229,234,245,.1);color:var(--n-plat);box-shadow:inset 0 0 0 1px rgba(234,199,133,.55);transition:background .2s,transform .15s}',
    '.n-btn:hover{background:rgba(229,234,245,.18)}.n-btn:active{transform:scale(.96)}',
    '.n-btn:focus-visible,.n-chip:focus-visible,.n-in:focus-visible{outline:3px solid var(--n-gold);outline-offset:3px}',
    '.n-btn.gold{background:linear-gradient(120deg,#c9a45f,#f6e2b3 45%,#d8b26b);color:#121310;box-shadow:none}',
    '.n-btn.lime{background:#b5e61d;color:#121310;box-shadow:none}',
    '.n-launch{background:#b5e61d;color:#121310;box-shadow:none}',
    '.n-x{width:44px;padding:0;font-size:22px}',
    /* centre composition */
    '.n-mid{position:absolute;left:50%;top:44%;translate:-50% -50%;z-index:2;display:grid;justify-items:center;text-align:center;gap:clamp(10px,2vh,18px);width:min(92vw,980px);pointer-events:none;transition:opacity .5s}',
    '.n-mid.dim{opacity:.07}',
    '.n-kicker{font:650 clamp(12px,1.1vw,14px)/1 ' + BODY + ';color:var(--n-gold);letter-spacing:.01em}',
    '.n-year{position:relative;margin:0;font:800 clamp(96px,22vw,300px)/.8 ' + DISP + ';letter-spacing:-.06em;font-variant-numeric:tabular-nums;color:transparent;background:linear-gradient(175deg,#fff8e6 0%,#f3d79c 30%,#b8893f 52%,#f6e2b3 64%,#8e6a2e 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 16px 30px rgba(0,0,0,.55))}',
    '.n-year::after{content:attr(data-y);position:absolute;inset:0;color:transparent;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.85) 50%,transparent 60%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;animation:n-shine 5s ease-in-out infinite}',
    '@keyframes n-shine{0%,40%{background-position:120% 0}75%,100%{background-position:-60% 0}}',
    '.n-line{margin:0;font:800 clamp(26px,4.4vw,56px)/.95 ' + DISP + ';letter-spacing:-.04em;color:#fff}',
    '.n-line em{font-style:normal;color:var(--n-lime)}',
    /* countdown */
    '.n-count{display:flex;gap:clamp(6px,1.4vw,14px);margin-top:4px}',
    '.n-unit{position:relative;min-width:clamp(62px,8vw,92px);padding:12px 8px 10px;border-radius:16px;background:linear-gradient(180deg,rgba(24,39,80,.55),rgba(8,10,20,.6));box-shadow:inset 0 0 0 1px rgba(234,199,133,.45),inset 0 1px 0 rgba(255,255,255,.08)}',
    '.n-sky .n-unit b,.n-chip i,.n-pill i,.n-pill b,.n-pill small{position:static}',
    '.n-badge em{font-style:normal}',
    '.n-unit b{display:block;font:800 clamp(28px,4.2vw,52px)/1 ' + DISP + ';font-variant-numeric:tabular-nums;letter-spacing:-.03em;color:#fff}',
    '.n-unit b.tick{animation:n-tick .45s cubic-bezier(.2,.8,.2,1)}@keyframes n-tick{from{transform:translateY(-35%);opacity:0}}',
    '.n-unit small{display:block;margin-top:6px;font-size:11px;color:#b9c1d8}',
    '.n-zone{font-size:12px;color:#9aa4c2}',
    '.n-ring{position:absolute;left:50%;top:44%;width:min(118vmin,980px);aspect-ratio:1;translate:-50% -50%;pointer-events:none;z-index:1;opacity:.55}',
    /* controls */
    '.n-dock{position:absolute;left:50%;bottom:calc(16px + env(safe-area-inset-bottom));translate:-50% 0;z-index:3;width:min(96vw,760px);display:grid;gap:10px;justify-items:center}',
    '.n-write{display:flex;gap:8px;width:100%;padding:6px;border-radius:99px;background:rgba(8,10,20,.72);box-shadow:inset 0 0 0 1px rgba(234,199,133,.5);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}',
    '.n-in{flex:1;min-width:0;height:44px;border:0;border-radius:99px;padding:0 16px;background:rgba(229,234,245,.08);color:#fff;font:600 16px/1 ' + BODY + '}',
    '.n-in::placeholder{color:#9aa4c2}',
    '.n-row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}',
    '.n-chip{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:0 13px 0 9px;border-radius:99px;border:0;cursor:pointer;background:rgba(8,10,20,.6);color:var(--n-plat);font:650 12.5px/1 ' + BODY + ';box-shadow:inset 0 0 0 1px rgba(229,234,245,.2)}',
    '.n-chip i{width:16px;height:16px;border-radius:50%}',
    '.n-chip[aria-pressed="true"]{box-shadow:inset 0 0 0 2px var(--n-gold);color:#fff}',
    '.n-hint{position:absolute;left:50%;top:calc(70px + env(safe-area-inset-top));translate:-50% 0;z-index:2;font-size:13px;color:#c8cfe3;pointer-events:none;transition:opacity .6s;white-space:nowrap}',
    '.n-demo{position:static;font:700 11px/1 ' + BODY + ';padding:6px 9px;border-radius:6px;background:#855cff;color:#fff}',
    '.n-toast{position:absolute;left:50%;top:calc(66px + env(safe-area-inset-top));translate:-50% 0;z-index:4;padding:10px 16px;border-radius:99px;background:var(--n-plat);color:#121310;font:700 13px/1 ' + BODY + ';box-shadow:0 10px 30px rgba(0,0,0,.4);animation:n-toast 2.6s ease forwards;pointer-events:none;white-space:nowrap}',
    '@keyframes n-toast{0%{opacity:0;translate:-50% -10px}10%,85%{opacity:1;translate:-50% 0}100%{opacity:0}}',
    '.n-conf{position:absolute;left:0;top:0;width:9px;height:14px;pointer-events:none;z-index:2;will-change:transform}',
    /* intro */
    '.n-sky.intro .n-dock,.n-sky.intro .n-top .n-tools,.n-sky.intro .n-hint{display:none}',
    '.n-skip{position:absolute;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:4}',
    '.n-sky:not(.intro) .n-skip{display:none}',
    '.n-tools{display:flex;gap:8px}',
    '@media(max-width:700px){.n-mid{top:38%}.n-ring{top:38%}.n-count{gap:6px}.n-unit{min-width:66px;padding:10px 4px 8px}.n-badge em{display:none}.n-tools .n-btn:not(.n-x){padding:0 13px}}',
    '@media(max-width:380px){.n-unit{min-width:58px}.n-tools .n-snd{display:none}}',
    '@media(max-height:620px){.n-mid{top:36%}.n-year{font-size:clamp(70px,18vh,160px)}.n-line{font-size:24px}}',
    '@media(max-width:360px){.n-in{font-size:15px;padding:0 12px}.n-write .n-btn{padding:0 13px}.n-chip{padding:0 10px 0 7px;font-size:12px;min-height:36px}.n-row .n-btn{padding:0 13px;font-size:12.5px}.n-unit{min-width:54px}}',
    '@media(max-height:500px){.n-line,.n-zone,.n-kicker,.n-hint,.n-dock>.n-row[role=group]{display:none}.n-mid,.n-ring{top:36%}.n-year{font-size:24vh}.n-unit{padding:6px 4px}.n-unit b{font-size:26px}.n-dock{gap:6px;bottom:8px}}',
    '@media(prefers-reduced-motion:reduce){.n-pill .n-ic::after,.n-year::after,.n-stars i,.n-unit b.tick{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- time ---------- */
  function left(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60, total: s };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isNewYear() { return Date.now() >= MID; }

  /* ---------- the pill on the site ---------- */
  var pill = document.createElement('button');
  pill.type = 'button'; pill.className = 'n-pill';
  pill.innerHTML = '<span class="n-ic" aria-hidden="true">trp</span><span><b>new year special</b><small></small></span>';
  var pillSmall = pill.querySelector('small');
  function pillText() {
    if (isNewYear()) { pillSmall.innerHTML = 'happy ' + Y + ' <i>✦</i> open the sky'; pill.setAttribute('aria-label', 'happy ' + Y + ' from trp. open the new year sky'); return; }
    var l = left(MID - Date.now());
    pillSmall.innerHTML = Y + ' in ' + (l.d ? l.d + 'd ' : '') + l.h + 'h ' + pad(l.m) + 'm <i>✦ ' + (typeof found !== 'undefined' ? found.length : 0) + '/12 stars</i>';
    pill.setAttribute('aria-label', 'new year special. ' + l.d + ' days ' + l.h + ' hours to ' + Y + '. open the new year sky');
  }
  pill.addEventListener('click', function () { openSky(false); });

  /* ---------- skyline: kolkata, with the howrah bridge and the victoria memorial dome ---------- */
  function skyline() {
    var win = '', b = '', x = 0, i = 0;
    var seeds = [70, 120, 90, 150, 60, 110, 180, 80, 130, 100, 70, 160, 95, 140, 75, 120, 90, 170, 85, 125, 65, 145, 100, 115];
    for (i = 0; x < 1600; i++) {
      var w = 34 + (seeds[i % seeds.length] % 37), h = seeds[i % seeds.length] + ((i * 37) % 40);
      if (x > 560 && x < 1080) { x += w; continue; }
      b += '<rect x="' + x + '" y="' + (300 - h) + '" width="' + (w - 3) + '" height="' + h + '"/>';
      for (var wy = 300 - h + 10; wy < 290; wy += 14) for (var wx = x + 6; wx < x + w - 9; wx += 10) if (((wx * 7 + wy * 13 + i) % 11) < 2) win += '<rect x="' + wx + '" y="' + wy + '" width="3" height="5"/>';
      x += w;
    }
    return '<svg class="n-city" viewBox="0 0 1600 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<defs><linearGradient id="nfog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#182750" stop-opacity="0"/><stop offset="1" stop-color="#10162f" stop-opacity=".9"/></linearGradient></defs>' +
      '<g fill="#0d1328" opacity=".75" transform="translate(0,18) scale(1,.93)">' + b + '</g>' +
      '<g fill="#0a0f22">' + b + '</g><g fill="#eac785" opacity=".55">' + win + '</g>' +
      /* howrah bridge */
      '<g fill="none" stroke="#0a0f22" stroke-width="5" stroke-linejoin="round"><path d="M600 300 V150 M640 300 V150 M1000 300 V150 M1040 300 V150"/><path d="M600 150 H640 M1000 150 H1040"/>' +
      '<path d="M640 150 Q820 250 1000 150" /><path d="M640 170 L700 222 L760 246 L820 252 L880 246 L940 222 L1000 170"/><path d="M560 262 H1080" stroke-width="8"/>' +
      '<path d="M600 150 L560 262 M640 150 L700 222 M1000 150 L940 222 M1040 150 L1080 262" stroke-width="3.5"/><path d="M700 222 V262 M760 246 V262 M820 252 V262 M880 246 V262 M940 222 V262" stroke-width="3"/></g>' +
      /* victoria memorial dome */
      '<g fill="#0a0f22" transform="translate(1240,186)"><rect x="-90" y="70" width="180" height="44"/><rect x="-40" y="40" width="80" height="34"/><path d="M-36 42 Q0 -14 36 42 Z"/><rect x="-3" y="-30" width="6" height="22"/><circle cy="-32" r="5"/><rect x="-86" y="52" width="14" height="20"/><rect x="72" y="52" width="14" height="20"/></g>' +
      '<rect y="250" width="1600" height="70" fill="url(#nfog)"/></svg>';
  }

  /* ---------- fireworks engine: one canvas, a fixed particle budget ---------- */
  var cv, cx, W = 0, H = 0, DPR = 1, parts = [], rockets = [], raf = 0, last = 0, running = false, slow = 0;
  var BUDGET = phone ? 1100 : 2400;
  var sound = false, ac = null;

  function size() {
    DPR = Math.min(devicePixelRatio || 1, phone ? 1.5 : 2); W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  function spark(x, y, vx, vy, col, life, drag, grav, sizeP, twinkle) {
    if (parts.length >= BUDGET) parts.shift();
    parts.push({ x: x, y: y, px: x, py: y, vx: vx, vy: vy, c: col, l: life, ml: life, d: drag, g: grav, s: sizeP, tw: twinkle });
  }
  /* shapes of bursts */
  function burst(x, y, type, cols) {
    cols = cols || pal();
    var n, i, a, sp, c = pick(cols);
    var k = phone ? .6 : 1;
    boom(.6);
    if (type === 'ring') {
      n = (70 * k) | 0; sp = 3.4 + Math.random();
      for (i = 0; i < n; i++) { a = i / n * 6.283; spark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, c, 1.5, .985, .035, 1.8, false); }
      for (i = 0; i < n / 2; i++) { a = Math.random() * 6.283; var r2 = Math.random() * 1.6; spark(x, y, Math.cos(a) * r2, Math.sin(a) * r2, '#ffffff', 1.1, .97, .03, 1.2, true); }
    } else if (type === 'willow') {
      n = (110 * k) | 0;
      for (i = 0; i < n; i++) { a = Math.random() * 6.283; sp = Math.random() * 3.2 + .6; spark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, cols === PAL['trp lime'] ? '#e9f7a8' : '#f6dca4', 3.2, .975, .022, 1.4, true); }
    } else if (type === 'palm') {
      for (var arm = 0; arm < 9; arm++) {
        a = arm / 9 * 6.283 + Math.random() * .3;
        for (i = 0; i < 14 * k; i++) { sp = 2 + i * .22; spark(x, y, Math.cos(a) * sp, Math.sin(a) * sp - .4, c, 1.9, .978, .04, 2, false); }
      }
    } else if (type === 'crackle') {
      n = (90 * k) | 0;
      for (i = 0; i < n; i++) { a = Math.random() * 6.283; sp = Math.random() * 4 + 1; spark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, pick(cols), 1.2 + Math.random() * .6, .96, .045, 1.5, true); }
      setTimeout(function () { crackle(.35); }, 450);
    } else {
      n = (130 * k) | 0;
      for (i = 0; i < n; i++) { a = Math.random() * 6.283; sp = Math.pow(Math.random(), .45) * 4.6; spark(x, y, Math.cos(a) * sp, Math.sin(a) * sp, Math.random() < .2 ? '#ffffff' : (Math.random() < .5 ? c : pick(cols)), 1.7 + Math.random() * .5, .982, .038, 1.9, Math.random() < .3); }
    }
  }
  var TYPES = ['bloom', 'ring', 'willow', 'palm', 'crackle'];
  function launch(tx, ty, type, cols, then) {
    if (rockets.length > 7) return;
    var sx = tx + (Math.random() - .5) * 80, sy = H + 10, t = .9 + Math.random() * .3;
    rockets.push({ x: sx, y: sy, sx: sx, sy: sy, tx: tx, ty: ty, t: 0, T: t, type: type || pick(TYPES), cols: cols, then: then });
    whoosh();
  }
  /* write words in the sky: sample the letters, send sparks to them */
  var txt = document.createElement('canvas'), tx2 = txt.getContext('2d', { willReadFrequently: true });
  function points(word, maxW, maxH) {
    var fs = 200; tx2.font = '800 ' + fs + 'px ' + DISP;
    var w = tx2.measureText(word).width; fs = Math.min(fs * maxW / w, maxH);
    txt.width = Math.ceil(maxW) + 20; txt.height = Math.ceil(fs * 1.1) + 20;
    tx2.font = '800 ' + fs + 'px ' + DISP; tx2.textBaseline = 'middle'; tx2.textAlign = 'center'; tx2.fillStyle = '#fff';
    tx2.fillText(word, txt.width / 2, txt.height / 2);
    var d = tx2.getImageData(0, 0, txt.width, txt.height).data, pts = [], step = Math.max(3, Math.round(fs / (phone ? 22 : 30)));
    for (var y = 0; y < txt.height; y += step) for (var x = 0; x < txt.width; x += step) if (d[(y * txt.width + x) * 4 + 3] > 128) pts.push([x - txt.width / 2 + (Math.random() - .5) * step * .5, y - txt.height / 2 + (Math.random() - .5) * step * .5]);
    var cap = phone ? 520 : 900;
    while (pts.length > cap) pts.splice((Math.random() * pts.length) | 0, 1);
    return pts;
  }
  function write(word, cy, cols, hold) {
    word = String(word).toLowerCase().slice(0, 14);
    cols = cols || pal();
    var pts = points(word, Math.min(W * .86, 1100), Math.min(H * .26, 220)), ox = W / 2, oy = cy || H * .3;
    launch(ox, oy, 'none', cols, function (bx, by) {
      boom(1);
      for (var i = 0; i < pts.length; i++) {
        if (parts.length >= BUDGET) parts.shift();
        parts.push({ x: bx, y: by, px: bx, py: by, vx: 0, vy: 0, c: Math.random() < .25 ? '#ffffff' : pick(cols), l: (hold || 2.4) + 1.6, ml: (hold || 2.4) + 1.6, d: .97, g: .03, s: 2.1, tw: Math.random() < .3,
          home: [ox + pts[i][0], oy + pts[i][1]], ht: 0, hd: .75 + Math.random() * .25, hold: hold || 2.4 });
      }
      for (var j = 0; j < 40; j++) { var a = Math.random() * 6.283, sp = Math.random() * 3; spark(bx, by, Math.cos(a) * sp, Math.sin(a) * sp, '#ffffff', .8, .95, .03, 1.3, true); }
    });
  }
  function frame(t) {
    var dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    if (dt > .034) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 40 && BUDGET > 600) { BUDGET = Math.round(BUDGET * .75); slow = 0; }
    var f = dt * 60;
    cx.globalCompositeOperation = 'destination-out';
    cx.fillStyle = 'rgba(0,0,0,' + Math.min(1, .2 * f) + ')'; cx.fillRect(0, 0, W, H);
    cx.globalCompositeOperation = 'lighter'; cx.lineCap = 'round';
    var i, p;
    for (i = rockets.length - 1; i >= 0; i--) {
      var r = rockets[i]; r.t += dt; var u = Math.min(1, r.t / r.T), e = 1 - Math.pow(1 - u, 2.4);
      var nx = r.sx + (r.tx - r.sx) * e, ny = r.sy + (r.ty - r.sy) * e;
      cx.strokeStyle = 'rgba(255,236,190,.9)'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(r.x, r.y); cx.lineTo(nx, ny); cx.stroke();
      if (Math.random() < .6) spark(nx, ny, (Math.random() - .5) * .6, Math.random() * .8, '#eac785', .5, .94, .02, 1.1, false);
      r.x = nx; r.y = ny;
      if (u >= 1) { rockets.splice(i, 1); if (r.then) r.then(r.x, r.y); if (r.type !== 'none') burst(r.x, r.y, r.type, r.cols); }
    }
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i]; p.l -= dt;
      if (p.l <= 0) { parts.splice(i, 1); continue; }
      p.px = p.x; p.py = p.y;
      if (p.home) {
        p.ht += dt;
        if (p.ht < p.hd) { var k = p.ht / p.hd, ee = 1 - Math.pow(1 - k, 3); p.x = p.px + (p.home[0] - p.px) * Math.min(1, ee * .35 + k * .2); p.y = p.py + (p.home[1] - p.py) * Math.min(1, ee * .35 + k * .2); }
        else if (p.ht < p.hd + p.hold) { p.x += (p.home[0] - p.x) * .3; p.y += (p.home[1] - p.y) * .3; p.x += (Math.random() - .5) * .4; }
        else { if (!p.free) { p.free = 1; p.vx = (Math.random() - .5) * 1.2; p.vy = Math.random() * -.6; } p.vx *= p.d; p.vy = p.vy * p.d + p.g * f; p.x += p.vx * f; p.y += p.vy * f; }
      } else { p.vx *= Math.pow(p.d, f); p.vy = p.vy * Math.pow(p.d, f) + p.g * f; p.x += p.vx * f; p.y += p.vy * f; }
      var lifeK = p.l / p.ml, al = Math.min(1, lifeK * 1.6);
      if (p.tw && Math.random() < .3) al *= .3;
      cx.globalAlpha = al; cx.strokeStyle = p.c; cx.lineWidth = p.s * (p.home && !p.free ? 1.2 : Math.max(.6, lifeK));
      cx.beginPath(); cx.moveTo(p.px, p.py); cx.lineTo(p.x + .01, p.y + .01); cx.stroke();
    }
    cx.globalAlpha = 1;
    raf = (rockets.length || parts.length || running) ? requestAnimationFrame(frame) : 0;
  }
  function kick() { if (!raf && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }

  /* ---------- optional sound: made in the browser, muted until switched on ---------- */
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } return ac; }
  function noise(dur, freq, vol, q2) {
    if (!sound || !audio()) return;
    var a = ac, len = Math.ceil(a.sampleRate * dur), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    var s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain();
    s.buffer = buf; fl.type = 'lowpass'; fl.frequency.value = freq; fl.Q.value = q2 || 1; g.gain.value = vol;
    s.connect(fl); fl.connect(g); g.connect(a.destination); s.start();
  }
  function boom(v) { noise(1.1, 220, .5 * v); }
  function whoosh() { noise(.6, 1800, .05, 3); }
  function crackle(v) { if (!sound) return; for (var i = 0; i < 8; i++) setTimeout(function () { noise(.05, 4000, v * .4); }, i * 60 + Math.random() * 40); }

  /* ---------- confetti, a short shower only ---------- */
  function confetti(box) {
    if (reduce) return;
    var cols = ['#eac785', '#f6e2b3', '#b5e61d', '#e5eaf5', '#855cff', '#66d9ff'], list = [];
    for (var i = 0; i < (phone ? 40 : 80); i++) {
      var c = document.createElement('i'); c.className = 'n-conf';
      c.style.background = cols[i % cols.length]; c.style.borderRadius = i % 3 ? '2px' : '50%';
      box.appendChild(c);
      list.push({ el: c, x: Math.random() * W, y: -20 - Math.random() * H * .5, vx: (Math.random() - .5) * 60, vy: 80 + Math.random() * 120, r: Math.random() * 360, vr: (Math.random() - .5) * 600, ph: Math.random() * 6 });
    }
    var t0 = 0;
    (function step(t) {
      var dt = t0 ? Math.min(.05, (t - t0) / 1000) : .016; t0 = t;
      var alive = 0;
      list.forEach(function (o) {
        if (!o.el.isConnected) return;
        o.ph += dt * 3; o.x += (o.vx + Math.sin(o.ph) * 40) * dt; o.y += o.vy * dt; o.r += o.vr * dt;
        if (o.y > H + 30) { o.el.remove(); return; }
        alive++;
        o.el.style.transform = 'translate(' + o.x.toFixed(1) + 'px,' + o.y.toFixed(1) + 'px) rotate(' + o.r.toFixed(0) + 'deg) scaleX(' + Math.cos(o.ph).toFixed(2) + ')';
      });
      if (alive) requestAnimationFrame(step);
    })(performance.now());
  }

  /* ---------- the sky ---------- */
  var sky = null;
  function openSky(intro) {
    if (sky || showing) return;
    var prevFocus = document.activeElement, oldOv = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    sky = document.createElement('div');
    sky.className = 'n-sky' + (intro ? ' intro' : '');
    sky.setAttribute('role', 'dialog'); sky.setAttribute('aria-modal', 'true'); sky.setAttribute('aria-label', 'trp new year sky');
    var stars = '', far = '', nStar = phone ? 70 : 140;
    for (var i = 0; i < nStar; i++) {
      var s = '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 75).toFixed(2) + '%;width:' + (i % 9 ? 1.5 : 2.6) + 'px;height:' + (i % 9 ? 1.5 : 2.6) + 'px;--o:' + (.35 + Math.random() * .65).toFixed(2) + ';animation-delay:-' + (Math.random() * 4).toFixed(1) + 's"></i>';
      if (i % 3) far += s; else stars += s;
    }
    var ring = '<svg class="n-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="none" stroke="rgba(234,199,133,.18)" stroke-width=".4"/>' +
      '<circle cx="100" cy="100" r="88" fill="none" stroke="rgba(234,199,133,.12)" stroke-width=".3"/>';
    for (var tk = 0; tk < 60; tk++) { var aa = tk / 60 * 6.283, r1 = tk % 5 ? 93 : 91; ring += '<line x1="' + (100 + Math.cos(aa) * r1).toFixed(2) + '" y1="' + (100 + Math.sin(aa) * r1).toFixed(2) + '" x2="' + (100 + Math.cos(aa) * 95).toFixed(2) + '" y2="' + (100 + Math.sin(aa) * 95).toFixed(2) + '" stroke="rgba(234,199,133,.5)" stroke-width="' + (tk % 5 ? .25 : .5) + '"/>'; }
    ring += '<circle class="n-sweep" cx="100" cy="100" r="96" fill="none" stroke="#eac785" stroke-width=".9" stroke-linecap="round" pathLength="60" stroke-dasharray="0 60" transform="rotate(-90 100 100)"/></svg>';
    var chips = Object.keys(PAL).map(function (k) { return '<button type="button" class="n-chip" data-p="' + k + '" aria-pressed="' + (k === palName) + '"><i style="background:linear-gradient(135deg,' + PAL[k][0] + ',' + PAL[k][1] + ')"></i>' + k + '</button>'; }).join('');
    sky.innerHTML =
      '<div class="n-stars" data-d="8">' + far + '</div><div class="n-stars" data-d="22">' + stars + '</div><div class="n-glow"></div>' + ring +
      '<canvas class="n-fx" aria-hidden="true"></canvas>' + skyline() +
      '<div class="n-top"><span class="n-badge"><span aria-hidden="true">trp</span><em>new year special</em>' + (DEMO ? '<b class="n-demo">demo</b>' : '') + '</span><div class="n-tools">' +
      '<button type="button" class="n-btn n-snd" aria-pressed="false">sound off</button><button type="button" class="n-btn n-x" aria-label="close the sky and go back to the site">×</button></div></div>' +
      '<p class="n-hint">tap anywhere in the sky to launch a firework</p>' +
      '<div class="n-mid"><span class="n-kicker"></span><h2 class="n-year" data-y="' + Y + '">' + Y + '</h2><p class="n-line"></p><div class="n-count" role="timer" aria-label=""></div><span class="n-zone"></span></div>' +
      '<div class="n-dock"><form class="n-write"><label class="sr" for="n-word" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">a word for the sky</label><input id="n-word" class="n-in" maxlength="12" autocomplete="off" placeholder="write a word in the sky" /><button class="n-btn lime" type="submit">launch it</button></form>' +
      '<div class="n-row" role="group" aria-label="firework colours">' + chips + '</div>' +
      '<div class="n-row"><button type="button" class="n-btn gold n-fin">play the finale</button><button type="button" class="n-btn n-card">save a ' + Y + ' postcard</button><button type="button" class="n-btn n-launch">launch the website ✦</button></div></div>' +
      '<button type="button" class="n-btn n-skip">skip intro</button>';
    document.body.appendChild(sky);
    requestAnimationFrame(function () { sky.classList.add('in'); });

    cv = sky.querySelector('.n-fx'); cx = cv.getContext('2d'); size(); parts = []; rockets = [];
    running = true; kick();
    var dimT; function dimFor(ms) { clearTimeout(dimT); mid.classList.add('dim'); dimT = setTimeout(function () { mid.classList.remove('dim'); }, ms); }
    var mid = sky.querySelector('.n-mid'), kick2 = sky.querySelector('.n-kicker'), line = sky.querySelector('.n-line'), count = sky.querySelector('.n-count'), zone = sky.querySelector('.n-zone'), sweep = sky.querySelector('.n-sweep'), hint = sky.querySelector('.n-hint');

    /* countdown that only changes the digits that change */
    var shown = {}, unitsBuilt = false, celebrated = false;
    function buildUnits() {
      count.innerHTML = ['days', 'hours', 'minutes', 'seconds'].map(function (u) { return '<div class="n-unit"><b data-u="' + u + '">00</b><small>' + u + '</small></div>'; }).join('');
      unitsBuilt = true;
    }
    function setU(u, v) { if (shown[u] === v) return; shown[u] = v; var el = count.querySelector('[data-u="' + u + '"]'); if (!el) return; el.textContent = v; if (!reduce) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); } }
    var lastLabel = -1;
    function tickClock() {
      var nowT = DEMO ? demoNow() : Date.now();
      if (nowT >= MID) {
        if (unitsBuilt || !celebrated) { count.innerHTML = ''; unitsBuilt = false; }
        kick2.textContent = 'from everyone at trp';
        line.innerHTML = 'happy new year. <em>here\'s to more good causes.</em>';
        zone.textContent = '';
        sweep.setAttribute('stroke-dasharray', '60 0');
        if (!celebrated) { celebrated = true; if (DEMO || !intro) finale(true); }
        return;
      }
      if (!unitsBuilt) buildUnits();
      var l = left(MID - nowT);
      kick2.textContent = 'trp counts down with kolkata';
      line.innerHTML = 'a new year. <em>a new chapter.</em>';
      zone.textContent = 'until midnight, 1 jan ' + Y + ', ' + CAMPAIGN.zoneLabel;
      setU('days', pad(l.d)); setU('hours', pad(l.h)); setU('minutes', pad(l.m)); setU('seconds', pad(l.s));
      sweep.setAttribute('stroke-dasharray', (60 - l.s) + ' 60');
      var mins = Math.floor(l.total / 60);
      if (mins !== lastLabel) { lastLabel = mins; count.setAttribute('aria-label', l.d + ' days, ' + l.h + ' hours and ' + l.m + ' minutes until ' + Y + ', ' + CAMPAIGN.zoneLabel); }
    }
    var demoStart = performance.now();
    function demoNow() { return MID - 10000 + (performance.now() - demoStart); }
    tickClock();
    var clock = setInterval(tickClock, 250);

    /* pointer parallax for the stars */
    var layers = sky.querySelectorAll('.n-stars');
    function par(x, y) { layers.forEach(function (L) { var d = +L.dataset.d; L.style.transform = 'translate(' + (x * d).toFixed(1) + 'px,' + (y * d).toFixed(1) + 'px)'; }); }
    sky.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && !reduce) par(e.clientX / W - .5, e.clientY / H - .5); });

    /* tap the sky */
    var lastTap = 0;
    sky.addEventListener('pointerdown', function (e) {
      if (sky.classList.contains('intro')) return;
      if (e.target.closest('button,input,form,.n-dock,.n-top')) return;
      var n = performance.now(); if (n - lastTap < 220) return; lastTap = n;
      hint.style.opacity = 0;
      if (reduce) return;
      launch(e.clientX, Math.min(e.clientY, H * .78), pick(TYPES)); kick();
    });

    /* controls */
    var form = sky.querySelector('.n-write'), input = sky.querySelector('.n-in');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var w = input.value.trim() || 'trp'; input.blur();
      if (reduce) { toast(w + ' ✦'); return; }
      dimFor(4200); write(w, H * .3); kick();
    });
    sky.querySelectorAll('.n-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        palName = b.dataset.p;
        sky.querySelectorAll('.n-chip').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        if (!reduce) { launch(W * (.3 + Math.random() * .4), H * (.22 + Math.random() * .15), 'bloom'); kick(); }
      });
    });
    var snd = sky.querySelector('.n-snd');
    snd.addEventListener('click', function () { sound = !sound; if (sound && audio() && ac.state === 'suspended') ac.resume(); snd.textContent = sound ? 'sound on' : 'sound off'; snd.setAttribute('aria-pressed', String(sound)); });
    sky.querySelector('.n-fin').addEventListener('click', function () { finale(false); });
    sky.querySelector('.n-card').addEventListener('click', postcard);
    sky.querySelector('.n-launch').addEventListener('click', function () { close(); setTimeout(function () { scrollTo({ top: 0, behavior: 'instant' }); setTimeout(launchSite, 450); }, 760); });

    function toast(t) { var d = document.createElement('div'); d.className = 'n-toast'; d.setAttribute('role', 'status'); d.textContent = t; sky.appendChild(d); setTimeout(function () { d.remove(); }, 2700); }

    /* the finale: 3, 2, 1, the year, then happy new year from trp */
    var finTimers = [];
    function at(ms, fn) { finTimers.push(setTimeout(fn, ms)); }
    function finale(midnight) {
      finTimers.forEach(clearTimeout); finTimers = [];
      if (reduce) { toast('happy ' + Y + ' from trp'); return; }
      var cy = H * (phone ? .3 : .3), seq = midnight ? [] : ['3', '2', '1'];
      seq.forEach(function (n, i) { at(i * 1250, function () { write(n, cy, pal(), .7); }); });
      var t = seq.length * 1250;
      dimFor(t + 9800);
      at(t, function () { write(Y, cy, PAL['champagne'], 2.2); for (var k = 0; k < 4; k++) (function (k) { setTimeout(function () { launch(W * (.12 + k * .25), H * (.15 + Math.random() * .2), pick(TYPES), k % 2 ? PAL['sapphire'] : PAL['trp lime']); }, 300 + k * 260); })(k); });
      at(t + 3400, function () { write('happy new year', cy, PAL['trp lime'], 2.2); });
      at(t + 4000, function () { for (var k = 0; k < (phone ? 6 : 10); k++) (function (k) { setTimeout(function () { launch(W * Math.random(), H * (.1 + Math.random() * .3), pick(TYPES), pick([PAL['champagne'], PAL['sapphire'], PAL['violet'], PAL['trp lime']])); kick(); }, k * 220); })(k); });
      at(t + 6800, function () { write('from trp', cy, PAL['champagne'], 2.4); confetti(sky); });
      kick();
    }

    /* a postcard to keep: the sky as it is now, with a greeting */
    function postcard() {
      var P = document.createElement('canvas'), w = 1080, h = 1350, g = P.getContext('2d');
      P.width = w; P.height = h;
      var gr = g.createRadialGradient(w / 2, h * 1.1, 50, w / 2, h * .6, h);
      gr.addColorStop(0, '#182750'); gr.addColorStop(.45, '#10162f'); gr.addColorStop(1, '#080a14');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 260; i++) { g.fillStyle = 'rgba(255,255,255,' + (Math.random() * .8) + ')'; var r = Math.random() < .1 ? 2.2 : 1.1; g.beginPath(); g.arc(Math.random() * w, Math.random() * h * .8, r, 0, 6.283); g.fill(); }
      var sc = Math.max(w / W, h / H); g.globalCompositeOperation = 'lighter';
      g.drawImage(cv, (w - W * sc) / 2, (h - H * sc) / 2 - h * .08, W * sc, H * sc); g.globalCompositeOperation = 'source-over';
      var yg = g.createLinearGradient(0, 520, 0, 800); yg.addColorStop(0, '#fff8e6'); yg.addColorStop(.35, '#f3d79c'); yg.addColorStop(.55, '#b8893f'); yg.addColorStop(.7, '#f6e2b3'); yg.addColorStop(1, '#8e6a2e');
      g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      g.font = '800 300px ' + DISP; g.fillStyle = yg; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 40; g.fillText(Y, w / 2, 800); g.shadowBlur = 0;
      var word = (input.value.trim() || '').toLowerCase();
      g.font = '800 72px ' + DISP; g.fillStyle = '#ffffff'; g.fillText('happy new year', w / 2, 920);
      g.font = '650 34px ' + BODY; g.fillStyle = '#eac785'; g.fillText(word ? 'my word for ' + Y + ': ' + word : 'here\'s to more good causes', w / 2, 990);
      g.beginPath(); g.arc(w / 2, 1150, 78, 0, 6.283); g.fillStyle = '#9acd2e'; g.fill();
      g.fillStyle = '#121310'; g.font = '500 70px ' + DISP; g.textBaseline = 'middle'; g.fillText('trp', w / 2, 1140);
      g.font = '600 14px ' + BODY; g.fillText('totally real professionals', w / 2, 1188);
      g.font = '600 26px ' + BODY; g.fillStyle = 'rgba(229,234,245,.7)'; g.fillText('@totally_real_professionals', w / 2, 1290);
      P.toBlob(function (blob) {
        if (!blob) return;
        var file; try { file = new File([blob], 'trp-' + Y + '-postcard.png', { type: 'image/png' }); } catch (e) {}
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'happy ' + Y + ' from trp' }).catch(function () {});
        } else {
          var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'trp-' + Y + '-postcard.png';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
          toast('postcard saved');
        }
      }, 'image/png');
    }

    /* intro: a short opening, then the site */
    var introT = [];
    function endIntro() {
      introT.forEach(clearTimeout); introT = [];
      if (intro) close();
    }
    if (intro) {
      if (reduce) { introT.push(setTimeout(endIntro, 2600)); }
      else {
        introT.push(setTimeout(function () { write('trp', H * .3, PAL['trp lime'], 1.4); dimFor(2500); }, 500));
        introT.push(setTimeout(function () { launch(W * .2, H * .22, 'ring', PAL['champagne']); launch(W * .8, H * .2, 'bloom', PAL['sapphire']); }, 3000));
        introT.push(setTimeout(function () { launch(W * .5, H * .14, 'willow', PAL['champagne']); }, 3700));
        introT.push(setTimeout(endIntro, 6200));
      }
      sky.querySelector('.n-skip').addEventListener('click', endIntro);
      sky.querySelector('.n-skip').focus({ preventScroll: true });
    } else {
      sky.querySelector('.n-x').focus({ preventScroll: true });
      setTimeout(function () { if (!reduce) { launch(W * .3, H * .22, 'bloom'); launch(W * .72, H * .18, 'ring', PAL['champagne']); kick(); } }, 500);
    }

    function onKey(e) {
      if (e.key === 'Escape') { intro ? endIntro() : close(); }
      if (e.key === 'Tab') {
        var f = [].filter.call(sky.querySelectorAll('button,input'), function (el) { return el.offsetParent !== null; });
        if (!f.length) return; var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    sky.querySelector('.n-x').addEventListener('click', close);
    function onResize() { size(); }
    addEventListener('resize', onResize);
    function close() {
      if (!sky) return;
      var s = sky; sky = null;
      clearInterval(clock); finTimers.forEach(clearTimeout); introT.forEach(clearTimeout);
      document.removeEventListener('keydown', onKey); removeEventListener('resize', onResize);
      running = false; s.classList.add('out');
      setTimeout(function () { s.remove(); parts = []; rockets = []; cancelAnimationFrame(raf); raf = 0; document.documentElement.style.overflow = oldOv; if (prevFocus && prevFocus.focus && !intro) prevFocus.focus({ preventScroll: true }); }, 700);
    }
  }

  /* ---------- the signature moment: the website launches itself ----------
     every letter of "social media for good causes." is lit by a fuse, takes off like a rocket,
     bursts into fireworks over a midnight sky, the sky spells 2027, and the sparks fly home
     and become the headline again. clicks pass straight through; "skip" ends it at once. */
  function ensureShowCss() {
    var cssShow = document.getElementById('n-show-css');
    if (!cssShow) {
      cssShow = document.createElement('style'); cssShow.id = 'n-show-css';
      cssShow.textContent = [
        'html.n-fly .hero .lock .ln i{opacity:0!important;transition:none!important}',
        '.n-show{position:fixed;inset:0;z-index:44;pointer-events:none;overflow:hidden}',
        '.n-night{position:absolute;inset:0;background:radial-gradient(120% 90% at 50% 110%,#182750 0%,#10162f 42%,#080a14 100%);opacity:0;transition:opacity .9s ease}',
        '.n-show.dark .n-night{opacity:.95}',
        '.n-night i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff}',
        '.n-show canvas{position:absolute;inset:0;width:100%;height:100%}',
        '.n-let{position:absolute;left:0;top:0;display:block;text-align:center;white-space:pre;will-change:transform,opacity;transition:color .9s ease,text-shadow .9s ease}',
        '.n-show.dark .n-let{color:#f7f3e8!important;text-shadow:0 0 18px rgba(181,230,29,.55),0 0 2px #fff}',
        '.n-show.dark .n-let.hot{color:#fff!important;text-shadow:0 0 22px #eac785,0 0 40px rgba(234,199,133,.7)}',
        '.n-let.shake{animation:n-shake .09s linear infinite}@keyframes n-shake{0%{translate:0 0}25%{translate:1.5px -1px}50%{translate:-1px 1px}75%{translate:1px 1.5px}100%{translate:0 0}}',
        '.n-show .n-go{position:absolute;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));pointer-events:auto}',
        '.n-show .n-say{position:absolute;left:50%;top:calc(78px + env(safe-area-inset-top));translate:-50% 0;margin:0;font:650 13px/1 ' + BODY + ';color:#c8cfe3;opacity:0;transition:opacity .6s;white-space:nowrap}',
        '.n-show.dark .n-say{opacity:1}'
      ].join('\n');
      document.head.appendChild(cssShow);
    }
  }

  var showing = false;
  function launchSite(opts) {
    opts = opts || {};
    if (showing || sky || reduce) return;
    var letters = [].slice.call(document.querySelectorAll('.hero .lock .ln i'));
    if (!letters.length) return;
    var vis = letters.filter(function (el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    if (vis.length < 5) return;
    showing = true;
    ensureShowCss();
    var box = document.createElement('div'); box.className = 'n-show'; box.setAttribute('aria-hidden', 'true');
    var starsH = ''; for (var s = 0; s < (phone ? 60 : 120); s++) starsH += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 80).toFixed(2) + '%;opacity:' + (.3 + Math.random() * .7).toFixed(2) + '"></i>';
    box.innerHTML = '<div class="n-night">' + starsH + '</div><canvas></canvas><p class="n-say">trp is launching itself into ' + Y + '</p><button type="button" class="n-btn n-go">skip</button>';
    document.body.appendChild(box);
    var oldCv = cv, oldCx = cx;
    cv = box.querySelector('canvas'); cx = cv.getContext('2d'); size(); parts = []; rockets = [];
    running = true; kick();

    /* clones that sit exactly on top of the real letters */
    function measure(el) { return el.getBoundingClientRect(); }
    var L = letters.map(function (el, i) {
      var r = measure(el), cs = getComputedStyle(el), d = document.createElement('span');
      d.className = 'n-let'; d.textContent = el.textContent;
      d.style.cssText = 'width:' + r.width + 'px;height:' + r.height + 'px;line-height:' + r.height + 'px;font-family:' + cs.fontFamily + ';font-weight:' + cs.fontWeight + ';font-size:' + cs.fontSize + ';font-stretch:' + cs.fontStretch + ';font-style:' + cs.fontStyle + ';letter-spacing:' + cs.letterSpacing + ';font-variation-settings:' + cs.fontVariationSettings + ';color:' + (cs.color === 'rgba(0, 0, 0, 0)' ? '#f3dfae' : cs.color) + ';transform:translate(' + r.left + 'px,' + r.top + 'px)';
      box.appendChild(d);
      var line = el.parentElement, li = [].indexOf.call(line.parentElement.children, line);
      return { el: el, d: d, r: r, x: r.left, y: r.top, line: li, i: i, col: li === 2 ? '#b5e61d' : '#f7f3e8', done: false };
    });
    document.documentElement.classList.add('n-fly');
    var timers = [], frameId = 0;
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    var ended = false;
    function finish(fast) {
      if (ended) return; ended = true;
      timers.forEach(clearTimeout); cancelAnimationFrame(frameId);
      document.documentElement.classList.remove('n-fly');
      box.classList.remove('dark');
      box.style.transition = 'opacity ' + (fast ? .3 : .8) + 's'; box.style.opacity = 0;
      setTimeout(function () {
        box.remove(); parts = []; rockets = []; running = false; cancelAnimationFrame(raf); raf = 0;
        cv = oldCv; cx = oldCx; showing = false; removeEventListener('keydown', esc);
      }, fast ? 320 : 820);
    }
    function esc(e) { if (e.key === 'Escape') finish(true); }
    addEventListener('keydown', esc);
    box.querySelector('.n-go').addEventListener('click', function () { finish(true); });

    /* act 1: midnight falls, the letters glow */
    requestAnimationFrame(function () { box.classList.add('dark'); });

    /* act 2: a fuse spark runs along under every line */
    var fuse = { on: false, k: 0 };
    var order = L.slice();
    at(900, function () { fuse.on = true; });
    /* act 3: letters launch one by one */
    var flying = [];
    var gap = Math.max(70, Math.min(130, 2600 / L.length));
    order.forEach(function (o, n) {
      at(1500 + n * gap * .55, function () { o.d.classList.add('hot', 'shake'); });
      at(2300 + n * gap, function () {
        o.d.classList.remove('shake');
        o.vy = 0; o.t = 0; o.T = .85 + Math.random() * .5;
        o.ax = o.x + (Math.random() - .5) * (phone ? 60 : 160); o.ay = H * (.08 + Math.random() * .34);
        o.sx = o.x; o.sy = o.y; o.rot = (Math.random() - .5) * 50;
        flying.push(o); boom(.15);
      });
    });
    var lastT = 0;
    function step(t) {
      var dt = Math.min(.05, (t - (lastT || t)) / 1000); lastT = t;
      if (fuse.on && fuse.k < L.length) {
        fuse.k += dt * L.length / 1.3;
        var idx = Math.min(L.length - 1, fuse.k | 0), o = L[idx], fx = o.x + o.r.width * (fuse.k % 1), fy = o.y + o.r.height * .92;
        for (var q = 0; q < 4; q++) spark(fx, fy, (Math.random() - .5) * 2.4, -Math.random() * 2.2, Math.random() < .5 ? '#eac785' : '#fff2c4', .45, .93, .06, 1.3, true);
        if (Math.random() < .3) crackle(.1);
      }
      for (var i = flying.length - 1; i >= 0; i--) {
        var f = flying[i]; f.t += dt; var u = Math.min(1, f.t / f.T), e = u * u * (3 - 2 * u), ee = Math.pow(u, 1.7);
        var x = f.sx + (f.ax - f.sx) * e, y = f.sy + (f.ay - f.sy) * ee;
        f.d.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + (f.rot * u).toFixed(1) + 'deg) scale(' + (1 - u * .25).toFixed(3) + ')';
        var cxp = x + f.r.width / 2, cyp = y + f.r.height * .8;
        spark(cxp, cyp, (Math.random() - .5) * .8, 1 + Math.random() * 1.5, '#eac785', .6, .95, .03, 1.6, false);
        if (u >= 1) {
          flying.splice(i, 1); f.done = true;
          f.d.style.transition = 'opacity .15s, transform .15s'; f.d.style.opacity = 0;
          f.d.style.transform += ' scale(1.8)';
          var cols = f.line === 2 ? PAL['trp lime'] : f.line === 1 ? PAL['champagne'] : PAL['sapphire'];
          burst(x + f.r.width / 2, y + f.r.height / 2, pick(TYPES), cols);
        }
      }
      if (!ended) frameId = requestAnimationFrame(step);
    }
    frameId = requestAnimationFrame(step);

    /* act 4: the sky writes the year */
    var tWrite = 2300 + L.length * gap + 1100;
    at(tWrite, function () { write(Y, H * .32, PAL['champagne'], 1.6); });
    at(tWrite + 600, function () { for (var k = 0; k < (phone ? 3 : 5); k++) (function (k) { setTimeout(function () { launch(W * (.1 + k * .2), H * (.12 + Math.random() * .2), pick(TYPES), k % 2 ? PAL['violet'] : PAL['trp lime']); }, k * 200); })(k); });

    /* act 5: the sparks fly home and become the headline again */
    var tHome = tWrite + 3300;
    at(tHome, function () {
      L.forEach(function (o) {
        var r = measure(o.el), hx = r.left + r.width / 2, hy = r.top + r.height / 2;
        o.d.style.transition = 'none'; o.d.style.opacity = 0;
        o.d.style.transform = 'translate(' + r.left + 'px,' + r.top + 'px) scale(.6)';
        for (var k = 0; k < (phone ? 7 : 12); k++) {
          if (parts.length >= BUDGET) parts.shift();
          var sx = Math.random() * W, sy = Math.random() * H * .5;
          parts.push({ x: sx, y: sy, px: sx, py: sy, vx: 0, vy: 0, c: o.col, l: 1.6, ml: 1.6, d: .97, g: .03, s: 2.2, tw: true, home: [hx + (Math.random() - .5) * r.width * .6, hy + (Math.random() - .5) * r.height * .5], ht: 0, hd: .9 + Math.random() * .3, hold: .25 });
        }
      });
    });
    at(tHome + 1100, function () {
      box.classList.remove('dark');
      L.forEach(function (o, n) {
        setTimeout(function () {
          var r = measure(o.el);
          o.d.classList.remove('hot');
          o.d.style.transition = 'opacity .35s ease, transform .5s cubic-bezier(.3,1.6,.5,1), color .9s, text-shadow .9s';
          o.d.style.opacity = 1; o.d.style.transform = 'translate(' + r.left + 'px,' + r.top + 'px) scale(1)';
        }, n * 18);
      });
    });
    at(tHome + 2500, function () { finish(false); if (opts.done) opts.done(); });
  }

  /* ---------- the navigation, new year edition ----------
     a midnight pill with stars, a ring of champagne light that runs around its edge,
     a gold active highlight, a live countdown tag hanging underneath, and a sparkler
     that follows the pointer over the links and bursts when a link is touched. */
  var navCss = [
    '@property --ny-a{syntax:"<angle>";inherits:false;initial-value:0deg}',
    '@media(min-width:1021px){',
    '.nav nav{background:radial-gradient(1px 1px at 8% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 22% 72%,rgba(255,255,255,.7) 50%,transparent 51%),radial-gradient(1.4px 1.4px at 37% 22%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 51% 78%,rgba(255,255,255,.6) 50%,transparent 51%),radial-gradient(1px 1px at 63% 28%,#fff 50%,transparent 51%),radial-gradient(1.4px 1.4px at 78% 68%,rgba(255,255,255,.8) 50%,transparent 51%),radial-gradient(1px 1px at 92% 34%,#fff 50%,transparent 51%),linear-gradient(180deg,#182750 0%,#10162f 55%,#080a14 100%)!important;box-shadow:0 0 0 1px rgba(234,199,133,.35),0 14px 40px rgba(8,10,20,.35),inset 0 1px 0 rgba(255,255,255,.08)!important}',
    '.nav nav::after{content:"";position:absolute;inset:-2px;border-radius:inherit;padding:2px;background:conic-gradient(from var(--ny-a),rgba(234,199,133,.28) 0 60%,rgba(234,199,133,.5) 70%,#eac785 80%,#ffffff 84%,#eac785 88%,rgba(234,199,133,.28) 96%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;animation:ny-ring 5.5s linear infinite}',
    '@keyframes ny-ring{to{--ny-a:360deg}}',
    '.nav nav a{color:#e9ecf6!important;transition:color .25s}',
    '.nav nav a:hover{color:#f6dca4!important}',
    '.nav nav a.lit{color:#121310!important}',
    '.nav .glide{background:linear-gradient(120deg,#c9a45f,#f6e2b3 42%,#fff6dc 50%,#d8b26b 62%,#b8893f)!important;background-size:220% 100%!important;box-shadow:0 0 18px rgba(234,199,133,.55),inset 0 1px 0 rgba(255,255,255,.6);animation:ny-gold 3.2s ease-in-out infinite}',
    '@keyframes ny-gold{0%,100%{background-position:0% 0}50%{background-position:100% 0}}',
    '.nav nav::before{content:"";position:absolute;inset:-3px;border-radius:inherit;padding:3px;background:conic-gradient(from var(--ny-a),transparent 0 70%,rgba(234,199,133,.5) 80%,#fff6dc 85%,transparent 92%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;filter:blur(5px);pointer-events:none;animation:ny-ring 5.5s linear infinite}',
    '}',
    '@media(max-width:1020px){',
    '.nav nav{background:radial-gradient(120% 80% at 50% 110%,#182750 0%,#10162f 45%,#080a14 100%)!important}',
    '.nav nav a{color:#eef0f7!important}.nav nav a.lit{color:#eac785!important}',
    '.nav nav::before{content:var(--ny-c,"");position:absolute;left:50%;bottom:calc(28px + env(safe-area-inset-bottom));translate:-50% 0;white-space:nowrap;font:700 13px/1 ' + BODY + ';font-variant-numeric:tabular-nums;color:#121310;padding:9px 14px;border-radius:99px;background:linear-gradient(120deg,#c9a45f,#f6e2b3 45%,#d8b26b)}',
    '.burger{box-shadow:0 0 0 1.5px #eac785,0 0 16px rgba(234,199,133,.35)!important;background:linear-gradient(180deg,#182750,#080a14)!important;color:#eac785!important}',
    '}',
    '.ny-spark{position:fixed;left:0;top:0;width:100%;height:220px;pointer-events:none;z-index:21}',
    '@media(prefers-reduced-motion:reduce){.nav nav::after,.nav .glide{animation:none!important}}'
  ].join('\n');

  function navCountdown() {
    var t;
    if (Date.now() >= MID) t = '"happy ' + Y + ' from trp ✦"';
    else { var l = left(MID - Date.now()); t = '"' + Y + ' in ' + (l.d ? l.d + 'd  ' : '') + pad(l.h) + ':' + pad(l.m) + ':' + pad(l.s) + '  ist"'; }
    document.documentElement.style.setProperty('--ny-c', t);
  }

  function navSparkler() {
    var nav = document.querySelector('.nav nav');
    if (!nav || reduce) return;
    var c = document.createElement('canvas'), g = c.getContext('2d'), sp = [], r = 0, lastN = 0, dpr = Math.min(devicePixelRatio || 1, 2), w = 0, h = 220;
    c.className = 'ny-spark'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    function sz() { w = innerWidth; c.width = w * dpr; c.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    sz(); addEventListener('resize', sz);
    navAdd = function (x, y, n, p) { add(x, y, n, p); };
    var cols = ['#eac785', '#fff6dc', '#f6dca4', '#ffffff', '#b5e61d'];
    function add(x, y, n, power) {
      for (var i = 0; i < n; i++) {
        if (sp.length > 420) sp.shift();
        var a = Math.random() * 6.283, v = (Math.random() * .8 + .2) * power;
        sp.push({ x: x, y: y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .25, l: .5 + Math.random() * .5, ml: 1, c: cols[(Math.random() * cols.length) | 0] });
      }
      if (!r) { lastN = 0; r = requestAnimationFrame(step); }
    }
    function step(t) {
      var dt = Math.min(.05, (t - (lastN || t)) / 1000); lastN = t; var f = dt * 60;
      g.clearRect(0, 0, w, h); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
      for (var i = sp.length - 1; i >= 0; i--) {
        var p = sp[i]; p.l -= dt;
        if (p.l <= 0 || p.y > h) { sp.splice(i, 1); continue; }
        p.px = p.x; p.py = p.y; p.vx *= Math.pow(.95, f); p.vy = p.vy * Math.pow(.95, f) + .12 * f; p.x += p.vx * f; p.y += p.vy * f;
        g.globalAlpha = Math.min(1, p.l * 2); g.strokeStyle = p.c; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(p.px, p.py); g.lineTo(p.x + .01, p.y + .01); g.stroke();
        if (Math.random() < .04) { g.fillStyle = '#fff'; g.fillRect(p.x - 1, p.y - 1, 2, 2); }
      }
      g.globalAlpha = 1;
      r = sp.length ? requestAnimationFrame(step) : 0;
    }
    var lastMove = 0;
    nav.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || innerWidth <= 1020) return;
      var n = performance.now(); if (n - lastMove < 16) return; lastMove = n;
      add(e.clientX, e.clientY, 3, 2.2);
    });
    nav.addEventListener('pointerover', function (e) {
      var a = e.target.closest && e.target.closest('a'); if (!a || innerWidth <= 1020 || a === nav._last) return; nav._last = a;
      var b = a.getBoundingClientRect(); add(b.left + b.width / 2, b.top + b.height / 2, 18, 3.4);
    });
    nav.addEventListener('pointerleave', function () { nav._last = null; });
    nav.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a'); if (!a || innerWidth <= 1020) return;
      var b = a.getBoundingClientRect(); add(b.left + b.width / 2, b.top + b.height / 2, 60, 5.5);
    });
  }

  /* ---------- the medallion: a gold 2027 coin hanging from the menu on a thread ----------
     it swings with real pendulum physics when you scroll or move near it, shows the live
     countdown, and flips over with a burst of sparks when you tap it. */
  var navAdd = null;
  function medallion() {
    var nav = document.querySelector('.nav nav');
    if (!nav) return;
    var mc = document.createElement('style');
    mc.textContent = [
      '.ny-med{position:fixed;left:0;top:0;z-index:19;width:92px;pointer-events:none;transform-origin:50% 0;will-change:transform;transition:opacity .25s}',
      '.ny-med.gone{opacity:0}',
      '.ny-med i{display:block;width:1.5px;height:26px;margin:0 auto;background:linear-gradient(#eac785,#b8893f)}',
      '.ny-coin{position:relative;display:block;width:92px;height:92px;margin:0 auto;border:0;padding:0;border-radius:50%;cursor:pointer;pointer-events:auto;background:none;perspective:500px}',
      '.ny-coin:focus-visible{outline:3px solid #eac785;outline-offset:4px}',
      '.ny-face{position:absolute;inset:0;border-radius:50%;display:grid;place-content:center;justify-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .9s cubic-bezier(.3,1.4,.5,1);',
      'background:radial-gradient(circle at 32% 28%,#fff8e6 0%,#f3d79c 22%,#c9a45f 52%,#8e6a2e 80%,#5c4319 100%);box-shadow:inset 0 0 0 3px rgba(255,246,220,.55),inset 0 0 0 6px rgba(142,106,46,.6),inset 0 -8px 14px rgba(60,40,10,.45),0 10px 24px rgba(8,10,20,.45),0 0 26px rgba(234,199,133,.45)}',
      '.ny-face::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.65) 48%,transparent 60%);background-size:260% 100%;animation:ny-glint 3.8s ease-in-out infinite;pointer-events:none}',
      '@keyframes ny-glint{0%,45%{background-position:130% 0}80%,100%{background-position:-40% 0}}',
      '.ny-face b{font:800 27px/.9 ' + DISP + ';letter-spacing:-.05em;color:#3d2c0e;text-shadow:0 1px 0 rgba(255,246,220,.8),0 -1px 0 rgba(60,40,10,.5)}',
      '.ny-face small{display:block;margin-top:3px;font:700 9.5px/1.1 ' + BODY + ';font-variant-numeric:tabular-nums;color:#3d2c0e;text-align:center}',
      '.ny-back{transform:rotateY(180deg);background:radial-gradient(circle at 32% 28%,#f2ffd0 0%,#b5e61d 40%,#7da40f 80%,#4f6a06 100%)}',
      '.ny-back b{font-size:22px;font-stretch:75%;font-weight:500;color:#121310;text-shadow:none}.ny-back small{color:#121310}',
      '.ny-coin.flip .ny-front{transform:rotateY(-180deg)}.ny-coin.flip .ny-back{transform:rotateY(0)}',
      '@media(max-width:1020px){.ny-med{display:none}}',
      '@media(prefers-reduced-motion:reduce){.ny-face::after{animation:none}.ny-face{transition:none}}'
    ].join('\n');
    document.head.appendChild(mc);
    var m = document.createElement('div'); m.className = 'ny-med';
    m.innerHTML = '<i aria-hidden="true"></i><button type="button" class="ny-coin" aria-label="the trp 2027 medallion, tap to flip it">' +
      '<span class="ny-face ny-front"><b>' + Y + '</b><small class="ny-left"></small></span>' +
      '<span class="ny-face ny-back"><b>trp</b><small>happy new year</small></span></button>';
    document.body.appendChild(m);
    var coin = m.querySelector('.ny-coin'), leftEl = m.querySelector('.ny-left');
    function txt() {
      if (Date.now() >= MID) { leftEl.textContent = 'happy new year'; return; }
      var l = left(MID - Date.now()); leftEl.textContent = (l.d ? l.d + 'd ' : '') + pad(l.h) + ':' + pad(l.m) + ':' + pad(l.s);
    }
    txt(); setInterval(txt, 1000);
    /* pendulum */
    var th = .25, om = 0, lastY = scrollY, lastT = 0, px = -1e4, py = -1e4, ppx = px;
    addEventListener('pointermove', function (e) { ppx = px; px = e.clientX; py = e.clientY; }, { passive: true });
    coin.addEventListener('click', function () {
      coin.classList.toggle('flip'); om += .9;
      var r = coin.getBoundingClientRect();
      if (navAdd) { navAdd(r.left + r.width / 2, r.top + r.height / 2, 70, 6); }
      boom(.3);
    });
    function loop(t) {
      var dt = Math.min(.05, (t - (lastT || t)) / 1000); lastT = t;
      var r = nav.getBoundingClientRect(), away = document.querySelector('.nav.away') || innerWidth <= 1020 || sky || r.bottom < 10;
      m.classList.toggle('gone', !!away);
      if (!reduce) {
        var dy = scrollY - lastY; lastY = scrollY;
        om += Math.max(-1.5, Math.min(1.5, dy * .0025));
        var cx2 = r.left + r.width / 2, cy2 = r.bottom + 70;
        if (Math.abs(px - cx2) < 70 && Math.abs(py - cy2) < 70) om += (px - ppx) * -.004;
        ppx = px;
        om += (-14 * Math.sin(th) - 1.1 * om) * dt; th += om * dt;
      } else th = 0;
      m.style.transform = 'translate(' + (r.left + r.width / 2 - 46).toFixed(1) + 'px,' + r.bottom.toFixed(1) + 'px) rotate(' + (th * 57.3).toFixed(2) + 'deg)';
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  /* ---------- hover a menu link and its letters jump like popping corn, with sparks ---------- */
  function letterPop() {
    var nav = document.querySelector('.nav nav');
    if (!nav || reduce) return;
    var layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:22';
    document.body.appendChild(layer);
    nav.addEventListener('pointerover', function (e) {
      if (innerWidth <= 1020 || e.pointerType === 'touch') return;
      var a = e.target.closest && e.target.closest('a');
      if (!a || a._pop) return;
      var tn = [].filter.call(a.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })[0];
      if (!tn) return;
      a._pop = 1;
      var cs = getComputedStyle(a), clones = [], rg = document.createRange();
      for (var i = 0; i < tn.textContent.length; i++) {
        var ch = tn.textContent[i]; if (ch === ' ') continue;
        rg.setStart(tn, i); rg.setEnd(tn, i + 1);
        var r = rg.getBoundingClientRect(), d = document.createElement('span');
        d.textContent = ch;
        d.style.cssText = 'position:absolute;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;line-height:' + r.height + 'px;text-align:center;font-family:' + cs.fontFamily + ';font-weight:' + cs.fontWeight + ';font-size:' + cs.fontSize + ';letter-spacing:' + cs.letterSpacing + ';color:' + cs.color + ';will-change:transform';
        layer.appendChild(d); clones.push([d, r]);
      }
      a.style.setProperty('color', 'transparent', 'important');
      clones.forEach(function (c, k) {
        var up = 14 + Math.random() * 12, rot = (Math.random() - .5) * 40;
        var an = c[0].animate([
          { transform: 'translateY(0) rotate(0)', color: cs.color },
          { transform: 'translateY(' + (-up) + 'px) rotate(' + rot + 'deg) scale(1.15)', color: '#fff6dc', offset: .38 },
          { transform: 'translateY(2px) rotate(0) scale(.96)', offset: .75 },
          { transform: 'translateY(0) rotate(0) scale(1)', color: cs.color }
        ], { duration: 620, delay: k * 28, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'both' });
        setTimeout(function () { if (navAdd) navAdd(c[1].left + c[1].width / 2, c[1].top - up + c[1].height / 2, 3, 2.4); }, k * 28 + 230);
        if (k === clones.length - 1) an.onfinish = function () { clones.forEach(function (x) { x[0].remove(); }); a.style.removeProperty('color'); setTimeout(function () { a._pop = 0; }, 250); };
      });
    });
  }

  /* ---------- 1. scroll to midnight ----------
     the page is the last hour of 2026. the top is 11:00 pm and the very bottom is midnight.
     a gold clock rides down the right edge as you scroll; reach the bottom and it strikes 12. */
  function scrollClock() {
    var c = document.createElement('style');
    c.textContent = [
      '.ny-clock{position:fixed;right:10px;top:22vh;bottom:22vh;width:3px;z-index:17;pointer-events:none;border-radius:3px;background:rgba(18,19,16,.16)}',
      '.ny-clock i{position:absolute;left:0;top:0;width:100%;height:100%;border-radius:3px;background:linear-gradient(#eac785,#b8893f);transform-origin:50% 0;transform:scaleY(var(--p,0))}',
      '.ny-knob{position:absolute;right:-4px;top:0;translate:0 -50%;display:flex;align-items:center;gap:6px;padding:6px 9px 6px 7px;border-radius:99px;background:linear-gradient(180deg,#182750,#080a14);color:#f6dca4;font:700 12px/1 ' + BODY + ';font-variant-numeric:tabular-nums;white-space:nowrap;box-shadow:0 0 0 1px rgba(234,199,133,.6),0 8px 20px rgba(8,10,20,.3);transition:opacity .35s}',
      '.ny-knob b{width:8px;height:8px;border-radius:50%;background:#eac785;box-shadow:0 0 10px #eac785}',
      '.ny-knob em{font-style:normal;color:#9aa4c2;font-weight:600}',
      '.ny-clock.mid .ny-knob{background:#b5e61d;color:#121310}.ny-clock.mid .ny-knob em{color:#121310}',
      '@media(max-width:700px){.ny-clock{right:5px;top:16vh;bottom:18vh}.ny-clock .ny-knob{opacity:0}.ny-clock.moving .ny-knob,.ny-clock.mid .ny-knob{opacity:1}}'
    ].join('\n');
    document.head.appendChild(c);
    var el = document.createElement('div'); el.className = 'ny-clock'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<i></i><span class="ny-knob"><b></b><span class="t">11:00</span><em>pm</em></span>';
    document.body.appendChild(el);
    var knob = el.querySelector('.ny-knob'), t = el.querySelector('.t'), em = el.querySelector('em'), struck = false, idle;
    function upd() {
      var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      knob.style.top = (p * 100).toFixed(2) + '%';
      var mins = Math.min(60, Math.floor(p * 60.4));
      if (mins >= 60) { t.textContent = '12:00'; em.textContent = 'happy ' + Y; el.classList.add('mid'); }
      else { t.textContent = '11:' + pad(mins); em.textContent = 'pm'; el.classList.remove('mid'); }
      el.classList.add('moving'); clearTimeout(idle); idle = setTimeout(function () { el.classList.remove('moving'); }, 1200);
      if (p > .995 && !struck && !showing && !sky) { struck = true; strike(); }
      if (p < .9) struck = false;
    }
    addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true });
    addEventListener('resize', upd); upd();
  }

  /* a lighter overlay show used by midnight-at-the-bottom and by the last star */
  function nightShow(script, ms, line) {
    if (showing || sky || reduce) { if (reduce && line) miniToast(line); return; }
    showing = true;
    var box = document.createElement('div'); box.className = 'n-show'; box.setAttribute('aria-hidden', 'true');
    var starsH = ''; for (var s = 0; s < (phone ? 50 : 100); s++) starsH += '<i style="left:' + (Math.random() * 100).toFixed(2) + '%;top:' + (Math.random() * 80).toFixed(2) + '%;opacity:' + (.3 + Math.random() * .7).toFixed(2) + '"></i>';
    box.innerHTML = '<div class="n-night">' + starsH + '</div><canvas></canvas>' + (line ? '<p class="n-say">' + line + '</p>' : '') + '<button type="button" class="n-btn n-go">skip</button>';
    document.body.appendChild(box);
    ensureShowCss();
    var oldCv = cv, oldCx = cx; cv = box.querySelector('canvas'); cx = cv.getContext('2d'); size(); parts = []; rockets = []; running = true; kick();
    requestAnimationFrame(function () { box.classList.add('dark'); });
    var tm = [], ended = false;
    function end() {
      if (ended) return; ended = true; tm.forEach(clearTimeout); box.classList.remove('dark'); box.style.transition = 'opacity .8s'; box.style.opacity = 0;
      setTimeout(function () { box.remove(); parts = []; rockets = []; running = false; cancelAnimationFrame(raf); raf = 0; cv = oldCv; cx = oldCx; showing = false; }, 820);
    }
    box.querySelector('.n-go').addEventListener('click', end);
    script(function (ms2, fn) { tm.push(setTimeout(fn, ms2)); });
    tm.push(setTimeout(end, ms));
  }
  function strike() {
    nightShow(function (at) {
      for (var k = 0; k < 12; k++) (function (k) { at(500 + k * 260, function () { launch(W * (.08 + Math.random() * .84), H * (.12 + Math.random() * .3), pick(TYPES), pick([PAL['champagne'], PAL['trp lime'], PAL['sapphire'], PAL['violet']])); }); })(k);
      at(1400, function () { write('12:00', H * .34, PAL['champagne'], 1.4); });
      at(3800, function () { write(Y, H * .34, PAL['trp lime'], 1.8); });
    }, 7600, 'you scrolled all the way to midnight. happy ' + Y + '.');
  }

  /* ---------- 2. twelve stars of 2027, hidden around the website ----------
     one for every month. each one you find bursts, lights up in your constellation and
     opens a wish from trp for that month. find all twelve for a finale. progress is kept
     on this device only. */
  var MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  var WISHES = [
    'more causes, more posts, more people who care.',
    'a reel that makes a stranger stop scrolling and help.',
    'sundays full of python and girls writing their first code.',
    'new ngos we haven\'t met yet. dm us.',
    'the photographer branch finds something wild.',
    'a post that travels further than we thought it could.',
    'saying yes to the scary project.',
    'more drives that actually reach the people they\'re for.',
    'new faces in team trp.',
    'fundraisers that hit their goal and then some.',
    'making the hard thing look easy.',
    'doing it all again in 2028, but better.'
  ];
  var SPOTS = ['#top', '#hi', '.branches', '#studio', '#work', '#how', '#programmers', '#founders', '#team', '#reels', '#make', 'footer'];
  var found = [], SK = 'trp-ny-stars-' + Y;
  try { found = JSON.parse(localStorage.getItem(SK) || '[]').filter(function (n) { return n >= 0 && n < 12; }); } catch (e) { found = []; }
  function save() { try { localStorage.setItem(SK, JSON.stringify(found)); } catch (e) {} }

  function miniToast(t, sub) {
    var d = document.createElement('div'); d.className = 'ny-wish'; d.setAttribute('role', 'status');
    d.innerHTML = '<b>' + t + '</b>' + (sub ? '<span>' + sub + '</span>' : '');
    document.body.appendChild(d); setTimeout(function () { d.classList.add('out'); }, 3400); setTimeout(function () { d.remove(); }, 3900);
  }

  function hunt() {
    var c = document.createElement('style');
    c.textContent = [
      '.ny-star{position:absolute;z-index:16;width:44px;height:44px;margin:-22px 0 0 -22px;border:0;padding:0;background:none;cursor:pointer;display:grid;place-items:center;animation:ny-float 3.4s ease-in-out infinite}',
      '.ny-star svg{width:30px;height:30px;overflow:visible;filter:drop-shadow(0 0 6px rgba(234,199,133,.9)) drop-shadow(0 2px 3px rgba(60,40,10,.4));animation:ny-twk 1.8s ease-in-out infinite;transition:transform .2s}',
      '.ny-star:hover svg{transform:scale(1.35) rotate(20deg)}',
      '.ny-star:focus-visible{outline:3px solid #eac785;outline-offset:2px;border-radius:50%}',
      '.ny-star.got{pointer-events:none;animation:ny-got .7s cubic-bezier(.3,1.6,.5,1) forwards}',
      '@keyframes ny-float{0%,100%{translate:0 0}50%{translate:0 -6px}}',
      '@keyframes ny-twk{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.75;transform:scale(.86)}}',
      '@keyframes ny-got{40%{transform:scale(2.2) rotate(90deg);opacity:1}100%{transform:scale(0) rotate(180deg);opacity:0}}',
      '.ny-wish{position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));translate:-50% 0;z-index:30;width:min(92vw,420px);padding:16px 20px 17px;border-radius:20px;background:linear-gradient(180deg,#182750,#080a14);color:#e9ecf6;box-shadow:0 0 0 1.5px rgba(234,199,133,.7),0 20px 50px rgba(8,10,20,.45);font:500 15px/1.35 ' + BODY + ';text-align:center;animation:ny-in .5s cubic-bezier(.3,1.5,.5,1) both;pointer-events:none}',
      '.ny-wish b{display:block;font:800 22px/1 ' + DISP + ';letter-spacing:-.03em;color:#f6dca4;margin-bottom:6px}.ny-wish span{display:block}',
      '.ny-wish.out{opacity:0;translate:-50% 10px;transition:opacity .4s,translate .4s}',
      '@keyframes ny-in{from{opacity:0;translate:-50% 20px;scale:.9}}',
      '@media(prefers-reduced-motion:reduce){.ny-star,.ny-star svg{animation:none}}'
    ].join('\n');
    document.head.appendChild(c);
    var stars = [];
    SPOTS.forEach(function (sel, i) {
      if (found.indexOf(i) > -1) return;
      var host = document.querySelector(sel); if (!host) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ny-star';
      b.setAttribute('aria-label', 'hidden star for ' + MONTHS[i] + ' ' + Y + ', tap to collect it');
      b.innerHTML = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><defs><radialGradient id="nyg' + i + '"><stop offset="0" stop-color="#fffbe9"/><stop offset=".45" stop-color="#f6dca4"/><stop offset="1" stop-color="#b8893f"/></radialGradient></defs><path d="M0-11 C1.2-3 3-1.2 11 0 C3 1.2 1.2 3 0 11 C-1.2 3-3 1.2-11 0 C-3-1.2-1.2-3 0-11Z" fill="url(#nyg' + i + ')"/></svg>';
      b.style.animationDelay = '-' + (i * .37).toFixed(2) + 's';
      document.body.appendChild(b);
      stars.push({ b: b, host: host, i: i });
      b.addEventListener('click', function () { collect(i, b); });
    });
    /* put each star in a truly empty spot of its section: test a grid of points and keep
       the one furthest from any text, photo or button */
    function place() {
      stars.forEach(function (s) {
        var R = s.host.getBoundingClientRect();
        if (!R.width || !R.height) return;
        var els = s.host.querySelectorAll('h1,h2,h3,h4,p,a,button,img,video,li,span,b,i,em,strong,small,input,textarea,figure,svg,canvas,dl,label,code,blockquote,.logo');
        var boxes = [];
        for (var k = 0; k < els.length && boxes.length < 400; k++) {
          var r = els[k].getBoundingClientRect();
          if (r.width > 0 && r.height > 0 && r.width < R.width * 1.01) boxes.push(r);
        }
        var best = null, bestD = -1, nx = 14, ny = 10;
        for (var gy = 1; gy < ny; gy++) for (var gx = 1; gx < nx; gx++) {
          var x = R.left + R.width * gx / nx, y = R.top + R.height * gy / ny;
          if (x < 30 || x > innerWidth - 40) continue;
          var d = 1e9;
          for (var j = 0; j < boxes.length; j++) {
            var b2 = boxes[j], dx = Math.max(b2.left - x, 0, x - b2.right), dy = Math.max(b2.top - y, 0, y - b2.bottom);
            d = Math.min(d, Math.max(dx, dy)); if (d < bestD) break;
          }
          var pref = d + ((gx + gy + s.i) % 3) * 2;
          if (pref > bestD) { bestD = pref; best = [x, y]; }
        }
        if (!best) best = [R.left + R.width * .9, R.top + 40];
        s.b.style.left = (best[0] + scrollX).toFixed(0) + 'px';
        s.b.style.top = (best[1] + scrollY).toFixed(0) + 'px';
      });
    }
    var pT; function placeSoon() { clearTimeout(pT); pT = setTimeout(place, 200); }
    place(); addEventListener('resize', placeSoon); setTimeout(place, 1500); setTimeout(place, 4000);
    function collect(i, b) {
      if (found.indexOf(i) > -1) return;
      found.push(i); save();
      var r = b.getBoundingClientRect(); b.classList.add('got');
      if (navAdd) navAdd(r.left + r.width / 2, Math.min(200, r.top + r.height / 2), 50, 5);
      sparkBurst(r.left + r.width / 2, r.top + r.height / 2);
      setTimeout(function () { b.remove(); }, 750);
      boom(.25);
      var n = found.length;
      miniToast(MONTHS[i] + ' ' + Y + ' ✦ ' + n + ' of 12', WISHES[i]);
      pillText();
      if (n === 12) setTimeout(allTwelve, 2600);
    }
  }
  /* sparks anywhere on the page (the nav sparkler only covers the top strip) */
  function sparkBurst(x, y) {
    if (reduce) return;
    var cols = ['#eac785', '#fff6dc', '#b5e61d', '#ffffff'];
    for (var i = 0; i < 22; i++) {
      var d = document.createElement('i'), a = Math.random() * 6.283, dist = 30 + Math.random() * 70;
      d.style.cssText = 'position:fixed;left:' + x + 'px;top:' + y + 'px;width:5px;height:5px;margin:-2.5px;border-radius:50%;pointer-events:none;z-index:31;background:' + cols[i % 4] + ';box-shadow:0 0 8px ' + cols[i % 4];
      document.body.appendChild(d);
      d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + (Math.cos(a) * dist).toFixed(1) + 'px,' + (Math.sin(a) * dist + 20).toFixed(1) + 'px) scale(.2)', opacity: 0 }], { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).onfinish = function () { this.effect.target.remove(); };
    }
  }
  function allTwelve() {
    nightShow(function (at) {
      at(300, function () { write('12 of 12', H * .32, PAL['champagne'], 1.3); });
      for (var k = 0; k < 10; k++) (function (k) { at(900 + k * 300, function () { launch(W * (.08 + Math.random() * .84), H * (.1 + Math.random() * .3), pick(TYPES), pick([PAL['champagne'], PAL['trp lime'], PAL['violet'], PAL['rose gold']])); }); })(k);
      at(3200, function () { write('your ' + Y, H * .32, PAL['trp lime'], 1.8); });
      at(6200, function () { if (!reduce) confetti(document.querySelector('.n-show')); });
    }, 8600, 'you found all twelve stars of ' + Y + '. the year is yours.');
  }

  /* ---------- the whole website goes midnight ----------
     every colour of the site is swapped for its new year night version: midnight blue
     backgrounds, champagne gold details, trp lime kept as the accent. the brand's own
     colour names are reused, so nothing in the site itself is touched and it all comes
     back on 2 jan. visitors can switch back to the normal look with the menu's theme switch. */
  var midCss = [
    ':root.ny-mid{color-scheme:dark;--bg:#0b1126;--fg:#eef0f7;--soft:#aab3cf;--rule:#4a5585;--line:#26305a;--stone:#2c3765;--ink:#070a16;--char:#121a3d;--night:#0e1533;--olive:#1e2f66;--off:#f1efe6}',
    'html.ny-mid body{background:#0b1126}',
    'html.ny-mid body::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(1px 1px at 7% 12%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 19% 44%,rgba(255,255,255,.7) 50%,transparent 51%),radial-gradient(1.5px 1.5px at 31% 8%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 43% 61%,rgba(255,255,255,.6) 50%,transparent 51%),radial-gradient(1px 1px at 57% 23%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 68% 74%,rgba(255,255,255,.8) 50%,transparent 51%),radial-gradient(1px 1px at 79% 35%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 88% 82%,rgba(255,255,255,.7) 50%,transparent 51%),radial-gradient(1.5px 1.5px at 94% 14%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 12% 88%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 50% 92%,rgba(255,255,255,.6) 50%,transparent 51%),radial-gradient(120% 70% at 50% 120%,rgba(234,199,133,.12),transparent 60%);background-size:100% 100%}',
    /* hero and the big call to action: midnight with a gold horizon */
    'html.ny-mid .hero,html.ny-mid .cta{background:radial-gradient(90% 70% at 70% 115%,rgba(234,199,133,.22),transparent 60%),radial-gradient(1px 1px at 10% 20%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 32% 9%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 58% 30%,rgba(255,255,255,.7) 50%,transparent 51%),radial-gradient(1px 1px at 84% 14%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 45% 55%,rgba(255,255,255,.5) 50%,transparent 51%),linear-gradient(180deg,#0b1126 0%,#121a3d 60%,#1b2756 100%);color:#f3f0e6}',
    'html.ny-mid .hero .lock span:nth-child(1),html.ny-mid .hero .lock span:nth-child(2),html.ny-mid .cta .lock span:nth-child(1){color:transparent;background:linear-gradient(176deg,#ffffff 0%,#f6e7c4 40%,#eac785 70%,#c79f55 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 6px 18px rgba(0,0,0,.35))}',
    'html.ny-mid .hero .lock span:nth-child(3),html.ny-mid .cta .lock span:nth-child(2){background:#b5e61d;color:#070a16;box-shadow:0 0 50px rgba(181,230,29,.35)}',
    'html.ny-mid .hero .lock .ln i{color:inherit}',
    'html.ny-mid .hero .btn:not(.line),html.ny-mid .cta .btn:not(.line){background:linear-gradient(120deg,#c9a45f,#f6e2b3 45%,#d8b26b);color:#121310;--fill:#b5e61d;--on:#121310}',
    'html.ny-mid .hero .btn.line,html.ny-mid .cta .btn.line{color:#f6dca4;--fill:#f6dca4;--on:#121310}',
    'html.ny-mid .hero-foot p{color:#d9dcea}',
    /* section titles get a hint of gold */
    'html.ny-mid .head{color:inherit}',
    'html.ny-mid .foot{background:#05070f;color:#aab3cf}',
    /* cards and blocks that were lime stay lime: they are the accent now */
    'html.ny-mid .tie{box-shadow:0 0 0 2px #070a16,0 0 30px rgba(181,230,29,.4)}',
    'html.ny-mid .story-hint{box-shadow:0 0 0 2.5px #070a16,0 0 24px rgba(181,230,29,.4)}',
    'html.ny-mid .ring img{border-color:#0b1126;background:#0b1126}',
    'html.ny-mid .phone{filter:drop-shadow(0 30px 60px rgba(0,0,0,.5))}',
    'html.ny-mid ::selection{background:#eac785;color:#121310}'
  ].join('\n');
  function midnightSite() {
    var st2 = document.createElement('style'); st2.id = 'ny-mid-css'; st2.textContent = midCss; document.head.appendChild(st2);
    var MK = 'trp-ny-look';
    var offNow = false; try { offNow = sessionStorage.getItem(MK) === 'day'; } catch (e) {}
    if (!offNow) document.documentElement.classList.add('ny-mid');
    /* the site's own light/dark switch also switches the midnight look off and back on */
    var tg = document.querySelector('.theme');
    if (tg) tg.addEventListener('click', function () {
      var on2 = !document.documentElement.classList.toggle('ny-mid');
      try { sessionStorage.setItem(MK, on2 ? 'day' : 'night'); } catch (e) {}
    });
  }

  document.addEventListener('visibilitychange', function () { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (sky) kick(); });

  /* real midnight while the site is open: open the sky once and celebrate */
  function watchMidnight() {
    if (DEMO || isNewYear()) return;
    var ms = MID - Date.now();
    if (ms > 0 && ms < 2147483000) setTimeout(function () {
      pillText();
      var KEY = 'trp-ny-' + Y;
      try { if (localStorage.getItem(KEY)) return; localStorage.setItem(KEY, '1'); } catch (e) {}
      if (!sky) openSky(false);
    }, Math.max(0, ms - 9000));
  }

  function mount() {
    midnightSite();
    var ns = document.createElement('style'); ns.textContent = navCss; document.head.appendChild(ns);
    navCountdown(); setInterval(navCountdown, 1000); navSparkler(); medallion(); letterPop(); scrollClock(); if (!reduce) hunt();
    pillText(); setInterval(pillText, 20000);
    document.body.appendChild(pill);
    watchMidnight();
    var go = function () { if (DEMO) openSky(false); else if (scrollY < 60) setTimeout(function () { launchSite(); }, 700); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }
  if (document.readyState === 'complete') mount(); else addEventListener('load', mount);
})();
