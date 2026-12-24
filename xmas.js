/* trp christmas edition, a separate add-on.
   It adds snow, fairy lights, a hat on the logo and a small greeting pill on top of the site.
   It changes nothing in the site itself and switches itself off after the last day below.
   To remove it completely: delete this file and the one line that loads it in index.html.
   Preview at any time: add ?xmas=1 to the address. Hide it: ?xmas=0 */
(function () {
  var CONFIG = { zone: 'Asia/Kolkata', days: ['12-24', '12-25'] };

  var q = location.search.match(/[?&]xmas=([01])/);
  var force = q ? q[1] : null;
  var today = '';
  try {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: CONFIG.zone, month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    var m = '', d = '';
    parts.forEach(function (p) { if (p.type === 'month') m = p.value; if (p.type === 'day') d = p.value; });
    today = m + '-' + d;
  } catch (e) {}
  var on = force === '1' || (force !== '0' && CONFIG.days.indexOf(today) > -1);
  if (!on) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'trp-xmas-off';
  var off = false;
  try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}

  var css = [
    ':root{--x-forest:#163a26;--x-ivory:#fbf7ec;--x-gold:#e2c27a;--x-red:#d8473f;--x-lime:#b5e61d}',
    '.x-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15}',
    '.x-lights{position:fixed;left:0;right:0;top:0;height:30px;pointer-events:none;z-index:19;overflow:hidden}',
    '.x-lights svg{display:block;width:100%;height:30px}',
    '.x-bulb{animation:x-tw 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}',
    '@keyframes x-tw{0%,100%{opacity:1}50%{opacity:.38}}',
    '.home{position:relative}',
    '.home::after{content:"";position:absolute;width:34px;height:30px;left:50%;top:-17px;translate:-6% 0;rotate:18deg;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 68 60%27%3E%3Cpath d=%27M8 46 C14 22 30 6 52 10 C46 18 46 30 50 40 Z%27 fill=%27%23d8473f%27/%3E%3Cpath d=%27M30 12 C38 10 46 12 52 10 C48 16 47 22 48 28 C42 20 36 15 30 12 Z%27 fill=%27%23000%27 opacity=%27.16%27/%3E%3Crect x=%274%27 y=%2742%27 width=%2752%27 height=%2712%27 rx=%276%27 fill=%27%23fbf7ec%27/%3E%3Ccircle cx=%2756%27 cy=%2744%27 r=%277%27 fill=%27%23fbf7ec%27/%3E%3C/svg%3E") center/contain no-repeat;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}',
    '.x-pill{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:18;display:flex;align-items:center;gap:10px;padding:4px;border-radius:99px;background:var(--x-forest);color:var(--x-ivory);box-shadow:0 0 0 1.5px var(--x-gold),0 10px 30px rgba(0,0,0,.28);font:600 13px/1.15 "Plus Jakarta Sans",system-ui,sans-serif}',
    '.x-pill p{margin:0;display:grid;white-space:nowrap}.x-pill small{font-size:10.5px;font-weight:600;color:var(--x-gold)}',
    '.x-pill:not(.open) p,.x-pill:not(.open) .x-tog{display:none}.x-pill.open{padding-right:8px}',
    '.x-orn{width:44px;height:44px;border:0;border-radius:50%;padding:0;cursor:pointer;background:transparent;display:grid;place-items:center;transform-origin:50% 4px}',
    '.x-orn svg{width:34px;height:40px;overflow:visible}',
    '.x-orn:hover{animation:x-sw 1s ease-in-out}.x-orn.go{animation:x-sw .9s ease-in-out}',
    '@keyframes x-sw{0%,100%{rotate:0deg}25%{rotate:14deg}60%{rotate:-10deg}85%{rotate:4deg}}',
    '.x-tog{border:0;cursor:pointer;min-height:36px;padding:0 13px;border-radius:99px;background:var(--x-ivory);color:var(--x-forest);font:700 12px/1 "Plus Jakarta Sans",system-ui,sans-serif}',
    '.x-orn:focus-visible,.x-tog:focus-visible{outline:2px solid var(--x-gold);outline-offset:3px}',
    '.x-spark{position:fixed;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;pointer-events:none;z-index:30;animation:x-pop .9s cubic-bezier(.2,.7,.3,1) forwards}',
    '@keyframes x-pop{from{transform:translate(0,0) scale(1);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}',
    'html.x-off .x-snow,html.x-off .x-lights,html.x-off .home::after{display:none}',
    '@media(max-width:600px){.x-pill{gap:6px;font-size:12px}.x-pill small{display:none}}',
    '.hero .lock span:nth-child(3),.cta .lock span:nth-child(2){position:relative}',
    '.hero .lock span:nth-child(3)::after,.cta .lock span:nth-child(2)::after{content:"";position:absolute;left:-.04em;right:-.04em;top:-.13em;height:.36em;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 400 40%27 preserveAspectRatio=%27none%27%3E%3Cpath d=%27M0 14 C20 4 40 6 60 11 C80 2 110 4 130 10 C150 3 180 2 200 9 C225 1 250 5 270 10 C290 3 320 2 340 9 C360 4 385 3 400 12 L400 18 C392 18 390 30 384 30 C378 30 378 19 360 19 C340 19 336 24 330 24 C324 24 322 19 300 19 L262 19 C256 19 255 34 248 34 C241 34 242 19 236 19 L180 19 C172 19 170 26 164 26 C158 26 158 19 150 19 L96 19 C90 19 89 31 83 31 C77 31 77 19 70 19 L30 19 C24 19 22 25 17 25 C12 25 11 19 0 19 Z%27 fill=%27%23fbfdff%27/%3E%3Cpath d=%27M0 14 C20 4 40 6 60 11 C80 2 110 4 130 10 C150 3 180 2 200 9 C225 1 250 5 270 10 C290 3 320 2 340 9 C360 4 385 3 400 12%27 fill=%27none%27 stroke=%27%23ffffff%27 stroke-width=%273%27/%3E%3C/svg%3E") top/100% 100% no-repeat;filter:drop-shadow(0 3px 3px rgba(20,40,10,.25))}',
    'html.x-off .hero .lock span:nth-child(3)::after,html.x-off .cta .lock span:nth-child(2)::after{display:none}',
    '.x-frost{position:fixed;inset:0;z-index:40;touch-action:none;cursor:crosshair;transition:opacity .9s ease}',
    '.x-frost canvas{position:absolute;inset:0;width:100%;height:100%}',
    '.x-frost .x-msg{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center;gap:14px;pointer-events:none;color:var(--x-forest);transition:opacity .4s}',
    '.x-frost h2{margin:0;font:800 clamp(52px,11vw,170px)/.86 var(--disp,"Archivo"),system-ui,sans-serif;letter-spacing:-.045em;text-shadow:0 2px 0 rgba(255,255,255,.6)}',
    '.x-frost h2 em{display:block;font-style:normal;font-size:.42em;letter-spacing:-.02em;color:var(--x-red);margin-top:.18em}',
    '.x-frost p{margin:0;font:600 clamp(14px,1.3vw,17px)/1.3 "Plus Jakarta Sans",system-ui,sans-serif;display:flex;align-items:center;gap:8px}',
    '.x-frost p svg{width:22px;height:22px;animation:x-wave 1.6s ease-in-out infinite}',
    '@keyframes x-wave{0%,100%{translate:-6px 0}50%{translate:6px 0}}',
    '.x-skip{position:absolute;right:18px;bottom:calc(18px + env(safe-area-inset-bottom));min-height:44px;padding:0 18px;border:0;border-radius:99px;background:var(--x-forest);color:var(--x-ivory);font:700 13px/1 "Plus Jakarta Sans",system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 1.5px var(--x-gold)}',
    '.x-skip:focus-visible{outline:2px solid var(--x-gold);outline-offset:3px}',
    '@media(prefers-reduced-motion:reduce){.x-bulb,.x-orn:hover,.x-orn.go,.x-frost p svg{animation:none}}'
  ].join('\n');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  if (off) document.documentElement.classList.add('x-off');

  /* fairy lights along the top edge */
  var lights = document.createElement('div');
  lights.className = 'x-lights';
  lights.setAttribute('aria-hidden', 'true');
  function drawLights() {
    var w = innerWidth, gap = w < 600 ? 34 : 46, n = Math.ceil(w / gap) + 1, cols = ['#d8473f', '#e2c27a', '#b5e61d', '#fbf7ec'];
    var path = 'M0 3', bulbs = '';
    for (var i = 0; i < n; i++) {
      var x = i * gap;
      path += ' Q' + (x + gap / 2) + ' 13 ' + (x + gap) + ' 3';
      var bx = x + gap / 2, by = 8.5, c = cols[i % 4];
      bulbs += '<g class="x-bulb" style="animation-delay:' + ((i * 0.37) % 2.6).toFixed(2) + 's">' +
        '<rect x="' + (bx - 2.2) + '" y="' + by + '" width="4.4" height="4" rx="1" fill="#2b2f26"/>' +
        '<ellipse cx="' + bx + '" cy="' + (by + 10) + '" rx="6" ry="7" fill="' + c + '" opacity=".28" filter="url(#xg)"/>' +
        '<ellipse cx="' + bx + '" cy="' + (by + 9) + '" rx="3.4" ry="5" fill="' + c + '"/></g>';
    }
    lights.innerHTML = '<svg viewBox="0 0 ' + w + ' 30" preserveAspectRatio="none"><defs><filter id="xg"><feGaussianBlur stdDeviation="2.2"/></filter></defs><path d="' + path + '" fill="none" stroke="#2b2f26" stroke-width="1.2"/>' + bulbs + '</svg>';
  }

  /* snowfall: three depths, fewer flakes on phones, paused when the tab is hidden */
  var cv = document.createElement('canvas');
  cv.className = 'x-snow';
  cv.setAttribute('aria-hidden', 'true');
  var ctx = cv.getContext('2d'), flakes = [], W = 0, H = 0, dpr = 1, raf = 0, last = 0, wind = 0, px = -999, py = -999;
  addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', function () { px = py = -999; });
  function gust() { wind = (Math.random() < .5 ? -1 : 1) * 260; }
  function makeFlake(top) {
    var z = Math.random(), layer = z < 0.55 ? 0 : z < 0.88 ? 1 : 2;
    var r = [1.4, 2.4, 3.8][layer] + Math.random() * [0.8, 1.1, 1.6][layer];
    return { x: Math.random() * W, y: top ? Math.random() * H : -10, r: r, vy: [18, 34, 56][layer] + Math.random() * 14,
      sw: 10 + Math.random() * 22, ph: Math.random() * 6.3, ox: 0, l: layer, sp: 0.4 + Math.random() * 0.8, a: [0.55, 0.75, 0.9][layer] };
  }
  function sizeSnow() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = reduce ? 0 : W < 600 ? 55 : W < 1100 ? 90 : 140;
    while (flakes.length < want) flakes.push(makeFlake(true));
    flakes.length = want;
  }
  function frame(t) {
    var dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt; f.ph += f.sp * dt;
      f.x += wind * dt * (0.5 + f.l * 0.4);
      if (f.x > W + 30) f.x -= W + 60; else if (f.x < -30) f.x += W + 60;
      var x = f.x + Math.sin(f.ph) * f.sw + f.ox;
      var ddx = x - px, ddy = f.y - py, dd = ddx * ddx + ddy * ddy;
      if (dd < 8100) { var dist = Math.sqrt(dd) || 1, push = (90 - dist) * 2.2 * dt * 10; f.ox += ddx / dist * push; f.y += ddy / dist * push * .5; }
      f.ox *= 0.985;
      if (f.y > H + 10) { flakes[i] = makeFlake(false); continue; }
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283);
      ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
      ctx.shadowColor = 'rgba(30,50,20,.35)'; ctx.shadowBlur = f.r > 3 ? 4 : 2;
      ctx.fill();
    }
    wind *= Math.pow(0.35, dt);
    raf = requestAnimationFrame(frame);
  }
  function startSnow() { if (!raf && !reduce && !document.hidden && !document.documentElement.classList.contains('x-off')) { last = 0; raf = requestAnimationFrame(frame); } }
  function stopSnow() { cancelAnimationFrame(raf); raf = 0; }

  /* greeting pill: tap the ornament for sparkles, switch the effects off or on */
  var pill = document.createElement('div');
  pill.className = 'x-pill';
  pill.innerHTML =
    '<button class="x-orn" type="button" aria-label="tap for a christmas surprise from trp">' +
    '<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M17 0v6" stroke="#e2c27a" stroke-width="1.5"/><rect x="12" y="5" width="10" height="6" rx="1.5" fill="#e2c27a"/>' +
    '<circle cx="17" cy="24" r="14" fill="#d8473f"/><path d="M4.5 21c8 3 17 3 25 0" stroke="#e2c27a" stroke-width="2" fill="none"/><path d="M4 27c8 3 18 3 26 0" stroke="#b5e61d" stroke-width="2" fill="none"/>' +
    '<ellipse cx="11" cy="17" rx="3" ry="4.5" fill="#fff" opacity=".45" transform="rotate(30 11 17)"/></svg></button>' +
    '<p>merry christmas from trp<small>tap the ornament for a surprise</small></p>' +
    '<button class="x-tog" type="button"></button>';
  var tog = pill.querySelector('.x-tog'), orn = pill.querySelector('.x-orn');
  function label() { var o = document.documentElement.classList.contains('x-off'); tog.textContent = o ? 'snow on' : 'snow off'; tog.setAttribute('aria-pressed', String(!o)); }
  tog.addEventListener('click', function () {
    openPill();
    var o = document.documentElement.classList.toggle('x-off');
    try { localStorage.setItem(KEY, o ? '1' : '0'); } catch (e) {}
    if (o) { stopSnow(); ctx.clearRect(0, 0, W, H); } else startSnow();
    label();
  });
  var shut;
  function openPill() { pill.classList.add('open'); clearTimeout(shut); shut = setTimeout(function () { if (!pill.contains(document.activeElement) || document.activeElement === orn) pill.classList.remove('open'); }, 6000); }
  pill.addEventListener('mouseenter', function () { clearTimeout(shut); pill.classList.add('open'); });
  pill.addEventListener('mouseleave', openPill);
  orn.addEventListener('click', function () {
    openPill();
    orn.classList.remove('go'); void orn.offsetWidth; orn.classList.add('go');
    gust();
    setTimeout(sleigh, reduce ? 0 : 550);
    if (reduce) return;
    var r = orn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, cols = ['#e2c27a', '#fbf7ec', '#b5e61d', '#d8473f'];
    for (var i = 0; i < 22; i++) {
      var s = document.createElement('i'), ang = Math.random() * 6.283, dist = 50 + Math.random() * 90;
      s.className = 'x-spark';
      s.style.cssText = 'left:' + cx + 'px;top:' + cy + 'px;background:' + cols[i % 4] + ';--dx:' + (Math.cos(ang) * dist).toFixed(1) + 'px;--dy:' + (Math.sin(ang) * dist - 40).toFixed(1) + 'px;animation-delay:' + (Math.random() * 0.12).toFixed(2) + 's';
      document.body.appendChild(s);
      setTimeout(function (el) { return function () { el.remove(); }; }(s), 1200);
    }
  });

  /* the surprise: tap the ornament and santa flies over a night-time kolkata sky, dropping trp's gifts.
     each gift you catch opens up one of the causes trp made content for this year. catch 6 to finish. */
  var GIFTS = [
    ['werise', 'werise ngo', '1,050 rotis for 350 people'], ['stolen', 'stolen childhoods', 'a global perspectives project'],
    ['rooted', 'rooted together', 'every rupee to families in need'], ['venture', 'venture table', 'a table for young founders'],
    ['nova', 'nova ngo', 'play, win, help a good cause'], ['teen', 'teen era', 'change begins with teen era'],
    ['youthify', 'youthify', 'impact was loud'], ['shudh', 'shudh', 'raw forest honey'],
    ['artha', 'artha sahayak', 'helping them reach more people'], ['threads', 'threads of change', 'a gp team project'],
    ['voice', 'voice of youth', 'your idea can change everything'], ['athel', 'athel.on', 'kicking off for a cause']
  ];
  var CREW = [['saanvi', 'img/team/saanvi.webp'], ['divika', 'img/team/divika.webp'], ['aashna', 'img/team/aashna.webp'], ['avantika', 'img/team/avantika.webp'], ['shriya', 'img/team/shriya.webp'], ['aaradhya', 'img/team/aaradhya.webp'], ['shivank', 'img/shivank.webp'], ['saksham', 'img/team/saksham.webp'], ['yatharth', 'img/team/yatharth.webp'], ['devaansh', 'img/team/devaansh.webp']];
  var GOAL = 6;
  var SLEIGH = '<svg viewBox="-250 -30 680 150" aria-hidden="true">' +
    '<g class="x-ban"><path d="M-6 66 C-30 60 -40 70 -58 64" stroke="#e2c27a" stroke-width="1.5" fill="none"/>' +
    '<path d="M-246 48 H-58 L-50 64 L-58 80 H-246 L-238 64 Z" fill="#b5e61d"/>' +
    '<text x="-152" y="69" text-anchor="middle" font-family="Archivo,Arial Narrow,sans-serif" font-stretch="75%" font-weight="700" font-size="16" fill="#121310">merry christmas from trp</text></g>' +
    '<path d="M140 62 C200 50 250 44 300 40 M140 70 C210 60 280 56 380 46" stroke="#e2c27a" stroke-width="1.6" fill="none"/>' +
    [250, 330, 410].map(function (x, i) {
      return '<g transform="translate(' + (x - 40) + ',38)"><g class="x-deer" style="animation-delay:-' + (i * .13) + 's">' +
        '<path d="M-14 26 l-8 14 M-6 27 l3 15 M12 27 l-5 14 M20 25 l8 13" stroke="#4a2e18" stroke-width="3.2" stroke-linecap="round"/>' +
        '<ellipse cx="2" cy="18" rx="25" ry="11" fill="#7d4c2b"/><path d="M-22 14 l-8 -4 4 8 Z" fill="#f3e6d0"/>' +
        '<path d="M18 13 L28 -6 L37 -3 L30 17 Z" fill="#7d4c2b"/><ellipse cx="38" cy="-7" rx="10" ry="6.5" fill="#7d4c2b"/>' +
        '<path d="M33 -12 l-5 -13 m2.5 6 l-7 -3 M38 -12 l2 -13 m-1 6 l7 -4" stroke="#4a2e18" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
        '<circle cx="40" cy="-9" r="1.4" fill="#121310"/>' + (i === 2 ? '<circle class="x-nose" cx="48" cy="-6" r="3.6" fill="#ff3b30"/>' : '<circle cx="47.5" cy="-6" r="2" fill="#2b1a0e"/>') +
        '<path d="M8 8 C14 12 22 12 26 8" stroke="#e2c27a" stroke-width="3" fill="none"/></g></g>';
    }).join('') +
    '<ellipse cx="46" cy="30" rx="34" ry="28" fill="#b5e61d"/><text x="46" y="38" text-anchor="middle" font-family="Archivo,Arial Narrow,sans-serif" font-stretch="75%" font-weight="600" font-size="24" fill="#121310">trp</text>' +
    '<circle cx="96" cy="22" r="20" fill="#d8473f"/><circle cx="100" cy="4" r="11" fill="#f2c9a5"/><path d="M89 8 q11 20 22 0 q-2 14 -11 16 q-9 -2 -11 -16" fill="#fbf7ec"/>' +
    '<path d="M89 -1 q8 -22 26 -10 q-6 2 -6 9 Z" fill="#d8473f"/><rect x="87" y="-4" width="25" height="6" rx="3" fill="#fbf7ec"/><circle cx="117" cy="-12" r="4" fill="#fbf7ec"/>' +
    '<path d="M6 42 H124 q14 0 20 -18 h8 q-6 46 -34 52 H30 q-26 0 -24 -34 Z" fill="#d8473f"/><path d="M10 50 H138" stroke="#e2c27a" stroke-width="3"/>' +
    '<path d="M0 96 H136 q22 0 22 -18" stroke="#e2c27a" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M40 76 v20 M110 76 v20" stroke="#e2c27a" stroke-width="3.5"/>' +
    '</svg>';
  var WRAPS = [['#d8473f', '#e2c27a'], ['#b5e61d', '#d8473f'], ['#fbf7ec', '#163a26'], ['#163a26', '#b5e61d']];
  function boxSvg(k) {
    var c = WRAPS[k % 4];
    return '<svg viewBox="0 0 60 64" aria-hidden="true"><g class="x-lid"><rect x="2" y="14" width="56" height="12" rx="3" fill="' + c[0] + '" stroke="rgba(0,0,0,.18)"/><path d="M30 14 C18 -2 6 6 22 13 M30 14 C42 -2 54 6 38 13" stroke="' + c[1] + '" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="26" y="14" width="8" height="12" fill="' + c[1] + '"/></g><rect x="6" y="26" width="48" height="36" rx="3" fill="' + c[0] + '"/><rect x="6" y="26" width="48" height="36" rx="3" fill="rgba(0,0,0,.1)" style="mix-blend-mode:multiply" opacity=".4"/><rect x="26" y="26" width="8" height="36" fill="' + c[1] + '"/></svg>';
  }
  var css2 = [
    '.x-night{position:fixed;inset:0;z-index:45;overflow:hidden;background:radial-gradient(120% 80% at 75% 10%,#26361a 0%,#121a0d 45%,#0b0f08 100%);color:var(--x-ivory);font-family:"Plus Jakarta Sans",system-ui,sans-serif;opacity:0;transition:opacity .6s ease;touch-action:manipulation;user-select:none;-webkit-user-select:none}',
    '.x-night.in{opacity:1}',
    '.x-star{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:x-tw 3s ease-in-out infinite}',
    '.x-moon{position:absolute;right:8vw;top:12vh;width:clamp(130px,19vw,260px);aspect-ratio:1;border-radius:50%;background:#9acd2e;display:grid;place-content:center;justify-items:center;color:#121310;font-family:var(--disp,"Archivo"),sans-serif;font-stretch:75%;line-height:1;box-shadow:0 0 60px 10px rgba(181,230,29,.35),0 0 160px 40px rgba(181,230,29,.12);container-type:inline-size}',
    '.x-moon b{font-weight:480;font-size:46cqw;line-height:.95}.x-moon small{font-size:9cqw}',
    '.x-hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:30vh;display:block}',
    '.x-sl{position:absolute;left:0;top:0;width:clamp(300px,46vw,640px);will-change:transform;pointer-events:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}',
    '.x-sl svg{display:block;width:100%;overflow:visible}.x-sl.sil{filter:brightness(0)}',
    '.x-deer{animation:x-gal .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}@keyframes x-gal{to{translate:0 -4px;rotate:-3deg}}',
    '.x-nose{animation:x-glow 1s ease-in-out infinite alternate}@keyframes x-glow{to{opacity:.55}}',
    '.x-ban{animation:x-flag 1.2s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:100% 50%}@keyframes x-flag{to{transform:skewY(-3deg) scaleY(.96)}}',
    '.x-gift{position:absolute;left:0;top:0;width:clamp(52px,6vw,72px);height:auto;border:0;padding:0;background:none;cursor:pointer;will-change:transform;filter:drop-shadow(0 6px 6px rgba(0,0,0,.4))}',
    '.x-gift svg{display:block;width:100%}.x-gift::before{content:"";position:absolute;inset:-14px}',
    '.x-gift:focus-visible{outline:3px solid var(--x-gold);outline-offset:4px;border-radius:8px}',
    '.x-gift.open .x-lid{animation:x-lid .5s ease-out forwards;transform-box:fill-box;transform-origin:50% 100%}@keyframes x-lid{to{transform:translate(18px,-40px) rotate(40deg);opacity:0}}',
    '.x-card{position:absolute;z-index:3;width:min(270px,74vw);padding:18px 18px 16px;border-radius:22px;background:var(--x-ivory);color:#121310;text-align:center;box-shadow:0 0 0 2px var(--x-gold),0 24px 50px rgba(0,0,0,.45);pointer-events:none;animation:x-card 2.8s cubic-bezier(.2,.8,.2,1) forwards}',
    '@keyframes x-card{0%{transform:translate(-50%,-30%) scale(.4);opacity:0}12%{transform:translate(-50%,-60%) scale(1.04);opacity:1}20%,78%{transform:translate(-50%,-60%) scale(1);opacity:1}100%{transform:translate(-50%,-90%) scale(.9);opacity:0}}',
    '.x-card img{width:92px;height:92px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 10px;background:#fff;box-shadow:0 0 0 3px #b5e61d}',
    '.x-card small{display:block;font-size:11px;font-weight:700;color:#5d7910;margin-bottom:4px}.x-card b{display:block;font:800 22px/1 var(--disp,"Archivo"),sans-serif;letter-spacing:-.03em}.x-card span{display:block;font-size:13.5px;margin-top:6px;line-height:1.3}',
    '.x-hud{position:absolute;left:50%;top:calc(18px + env(safe-area-inset-top));translate:-50% 0;z-index:4;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 18px;border-radius:99px;background:rgba(251,247,236,.1);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(226,194,122,.5);font-weight:650;font-size:14px;white-space:nowrap}',
    '.x-hud i{font-style:normal;display:inline-grid;place-items:center;min-width:56px;height:34px;padding:0 10px;border-radius:99px;background:#b5e61d;color:#121310;font-weight:800}',
    '.x-close{position:absolute;right:16px;top:calc(16px + env(safe-area-inset-top));z-index:5;width:46px;height:46px;border-radius:50%;border:0;background:var(--x-ivory);color:#121310;font:700 22px/1 system-ui;cursor:pointer;display:grid;place-items:center}',
    '.x-close:focus-visible,.x-end button:focus-visible{outline:3px solid var(--x-gold);outline-offset:3px}',
    '.x-dust{position:absolute;width:5px;height:5px;margin:-2.5px;border-radius:50%;pointer-events:none;background:#e2c27a;box-shadow:0 0 8px #e2c27a;animation:x-dust .9s ease-out forwards}@keyframes x-dust{to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0}}',
    '.x-end{position:absolute;inset:0;z-index:6;display:grid;place-content:center;justify-items:center;text-align:center;gap:18px;padding:24px;background:rgba(10,14,8,.55);animation:x-fade .8s ease both}@keyframes x-fade{from{opacity:0}}',
    '.x-end h2{margin:0;font:800 clamp(44px,8vw,120px)/.88 var(--disp,"Archivo"),sans-serif;letter-spacing:-.045em;color:#b5e61d}.x-end h2 em{display:block;font-style:normal;color:var(--x-ivory);font-size:.45em;letter-spacing:-.02em;margin-top:.2em}',
    '.x-end p{margin:0;font-size:clamp(14px,1.4vw,18px);max-width:34em;color:#e9e4d6}',
    '.x-faces{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:640px}',
    '.x-faces figure{margin:0;display:grid;justify-items:center;gap:4px;font-size:11.5px;animation:x-pop2 .5s cubic-bezier(.3,1.6,.5,1) both}@keyframes x-pop2{from{scale:0;opacity:0}}',
    '.x-faces img{width:clamp(46px,6vw,64px);height:clamp(46px,6vw,64px);border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #b5e61d}',
    '.x-end .row2{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}',
    '.x-end button{min-height:50px;padding:0 24px;border-radius:99px;border:0;cursor:pointer;font:700 15px/1 "Plus Jakarta Sans",system-ui,sans-serif;background:#b5e61d;color:#121310}.x-end button+button{background:transparent;color:var(--x-ivory);box-shadow:inset 0 0 0 2px var(--x-ivory)}',
    '.x-tip{position:absolute;left:50%;bottom:calc(30vh + 10px);translate:-50% 0;z-index:2;font-size:13px;color:#cfd6c0;pointer-events:none;transition:opacity .5s}',
    '@media(max-width:600px){.x-moon{right:6vw;top:13vh}.x-hud{font-size:12.5px;padding-left:14px}.x-sl{width:88vw}}'
  ].join('\n');

  function sleigh() {
    if (document.querySelector('.x-night')) return;
    var st2 = document.getElementById('x-css2');
    if (!st2) { st2 = document.createElement('style'); st2.id = 'x-css2'; st2.textContent = css2; document.head.appendChild(st2); }
    var prevFocus = document.activeElement, oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    var nt = document.createElement('div'); nt.className = 'x-night';
    nt.setAttribute('role', 'dialog'); nt.setAttribute('aria-modal', 'true'); nt.setAttribute('aria-label', 'santa is flying over trp, catch the gifts');
    var stars = '';
    for (var i = 0; i < (innerWidth < 600 ? 50 : 90); i++) stars += '<i class="x-star" style="left:' + (Math.random() * 100).toFixed(1) + '%;top:' + (Math.random() * 68).toFixed(1) + '%;opacity:' + (.3 + Math.random() * .7).toFixed(2) + ';animation-delay:-' + (Math.random() * 3).toFixed(1) + 's"></i>';
    nt.innerHTML = stars +
      '<div class="x-moon" aria-hidden="true"><b>trp</b><small>totally real professionals</small></div>' +
      '<svg class="x-hills" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 120 C160 60 300 110 450 80 C620 45 760 110 1000 70 V300 H0 Z" fill="#d9e4dc"/>' +
      '<path d="M0 180 C200 120 380 190 560 150 C720 115 860 170 1000 140 V300 H0 Z" fill="#f4f7f2"/>' +
      '<g fill="#163a26"><path d="M120 150 l18 -54 18 54 Z M150 162 l14 -42 14 42 Z M820 128 l20 -62 20 62 Z M860 140 l14 -40 14 40 Z"/></g>' +
      '<g transform="translate(560 96)"><path d="M0 56 V22 L34 0 L68 22 V56 Z" fill="#272922"/><path d="M-6 24 L34 -4 L74 24" stroke="#fbf7ec" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<rect x="10" y="28" width="14" height="12" fill="#e9f36b"/><rect x="44" y="28" width="14" height="12" fill="#e9f36b"/><rect x="28" y="38" width="12" height="18" fill="#b5e61d"/>' +
      '<text x="34" y="20" text-anchor="middle" font-family="Archivo,sans-serif" font-weight="700" font-size="11" fill="#b5e61d">trp</text></g></svg>' +
      '<div class="x-sl">' + SLEIGH + '</div>' +
      '<div class="x-hud" aria-live="polite">catch santa\'s gifts <i>0 / ' + GOAL + '</i></div>' +
      '<p class="x-tip">tap the falling gifts</p>' +
      '<button class="x-close" type="button" aria-label="close and go back to the site">×</button>';
    document.body.appendChild(nt);
    requestAnimationFrame(function () { nt.classList.add('in'); });
    var sl = nt.querySelector('.x-sl'), hud = nt.querySelector('.x-hud i'), tip = nt.querySelector('.x-tip');
    nt.querySelector('.x-close').focus({ preventScroll: true });

    var t0 = performance.now(), caught = 0, gifts = [], nextDrop = 1.4, mode = 'fly', loopT = 0, rafS = 0, lastS = 0, deck = GIFTS.slice().sort(function () { return Math.random() - .5; }), gi = 0, sx = 0, sy = 0, sw = 0;
    var PERIOD = innerWidth < 600 ? 7.5 : 9.5;
    function pos(t) {
      var W2 = innerWidth, H2 = innerHeight; sw = sl.offsetWidth;
      if (mode === 'finale') {
        var m = nt.querySelector('.x-moon').getBoundingClientRect(), p = Math.min(1, t / 3.2);
        return { x: -sw + p * (W2 + sw * 1.2), y: m.top + m.height * .5 - sw * .14 + Math.sin(p * 6.283) * 14, r: -4 };
      }
      var u = (t % PERIOD) / PERIOD, x = -sw + u * (W2 + sw * 1.3), y = H2 * (innerWidth < 600 ? .3 : .24) + Math.sin(u * 6.283 * 1.5) * H2 * .06;
      var dy = Math.cos(u * 6.283 * 1.5) * H2 * .06 * 6.283 * 1.5 / (W2 + sw * 1.3);
      return { x: x, y: y, r: Math.atan(dy) * 57 };
    }
    function drop() {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'x-gift';
      b.setAttribute('aria-label', 'catch this gift'); b.innerHTML = boxSvg(gi);
      nt.appendChild(b);
      var g = { el: b, x: sx + sw * (46 + 250) / 680, y: sy + sw * .2, vx: (Math.random() - .5) * 40, vy: -40, r: Math.random() * 40 - 20, vr: (Math.random() - .5) * 120, ph: Math.random() * 6, done: false, k: gi };
      gi++; gifts.push(g);
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); grab(g); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); grab(g); } });
    }
    function burst(x, y, n, cols) {
      for (var i = 0; i < n; i++) {
        var d = document.createElement('i'), a = Math.random() * 6.283, r = 30 + Math.random() * 80;
        d.className = 'x-dust'; d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + (Math.cos(a) * r).toFixed(1) + 'px;--dy:' + (Math.sin(a) * r).toFixed(1) + 'px;background:' + cols[i % cols.length];
        nt.appendChild(d); setTimeout(function (el) { return function () { el.remove(); }; }(d), 950);
      }
    }
    function grab(g) {
      if (g.done || mode !== 'fly' || caught >= GOAL) return; g.done = true; g.el.classList.add('open'); g.el.disabled = true;
      caught++; hud.textContent = caught + ' / ' + GOAL; tip.style.opacity = 0;
      var gw = g.el.offsetWidth, cx = g.x + gw / 2, cy = g.y + gw / 2;
      burst(cx, cy, 18, ['#e2c27a', '#b5e61d', '#fbf7ec', '#d8473f']);
      var it = deck[caught % deck.length], card = document.createElement('div'); card.className = 'x-card';
      card.style.left = Math.min(innerWidth - 150, Math.max(150, cx)) + 'px'; card.style.top = Math.min(innerHeight - 40, Math.max(240, cy)) + 'px';
      card.innerHTML = '<img src="img/logo-' + it[0] + '.webp" alt=""><small>a cause trp made content for</small><b>' + it[1] + '</b><span>' + it[2] + '</span>';
      nt.appendChild(card); setTimeout(function () { card.remove(); }, 2900);
      setTimeout(function () { g.el.style.transition = 'opacity .4s'; g.el.style.opacity = 0; }, 450);
      setTimeout(function () { g.el.remove(); }, 900);
      if (caught >= GOAL) setTimeout(finale, 1500);
    }
    function finale() {
      mode = 'finale'; loopT = 0; sl.classList.add('sil');
      gifts.forEach(function (g) { if (!g.done) g.el.remove(); }); gifts = [];
      nt.querySelector('.x-hud').style.opacity = 0;
      setTimeout(ending, 3400);
    }
    function ending() {
      mode = 'end'; sl.style.opacity = 0;
      var e = document.createElement('div'); e.className = 'x-end';
      e.innerHTML = '<h2>merry christmas<em>from all of team trp</em></h2><p>you caught all ' + GOAL + ' gifts. thank you to every ngo and team who let us make their posts this year. here\'s to more good causes in 2027.</p>' +
        '<div class="x-faces">' + CREW.map(function (c, i) { return '<figure style="animation-delay:' + (i * .07).toFixed(2) + 's"><img src="' + c[1] + '" alt="" loading="lazy">' + c[0] + '</figure>'; }).join('') + '</div>' +
        '<div class="row2"><button type="button" class="x-again">fly again</button><button type="button" class="x-back">back to the site</button></div>';
      nt.appendChild(e);
      for (var k = 0; k < 4; k++) setTimeout(function () { burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .4), 26, ['#b5e61d', '#e2c27a', '#fbf7ec', '#d8473f']); }, k * 350);
      e.querySelector('.x-again').addEventListener('click', function () { close(true); });
      e.querySelector('.x-back').addEventListener('click', function () { close(false); });
      e.querySelector('.x-again').focus({ preventScroll: true });
    }
    function tick(t) {
      var dt = Math.min(.05, (t - (lastS || t)) / 1000); lastS = t; loopT += dt;
      if (mode === 'fly' || mode === 'finale') {
        var p = pos(loopT); sx = p.x; sy = p.y;
        sl.style.transform = 'translate(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px) rotate(' + p.r.toFixed(2) + 'deg)';
      }
      if (mode === 'fly') {
        nextDrop -= dt;
        var onScreen = sx + sw * .4 > 30 && sx + sw * .4 < innerWidth - 30;
        if (nextDrop <= 0 && onScreen && gifts.filter(function (g) { return !g.done; }).length < 5) { drop(); nextDrop = .9 + Math.random() * .7; }
      }
      var floor = innerHeight * .82;
      gifts = gifts.filter(function (g) {
        if (g.done) return true;
        g.vy = Math.min(g.vy + 330 * dt, 300); g.ph += dt * 2.2;
        g.x += (g.vx + Math.sin(g.ph) * 30) * dt; g.y += g.vy * dt; g.r += g.vr * dt;
        if (g.y > floor) { g.el.style.transition = 'opacity .6s'; g.el.style.opacity = 0; setTimeout(function () { g.el.remove(); }, 650); return false; }
        g.el.style.transform = 'translate(' + g.x.toFixed(1) + 'px,' + g.y.toFixed(1) + 'px) rotate(' + g.r.toFixed(1) + 'deg)';
        return true;
      });
      rafS = requestAnimationFrame(tick);
    }
    var lastDust = 0;
    nt.addEventListener('pointermove', function (e) {
      var n = performance.now(); if (n - lastDust < 45) return; lastDust = n;
      var d = document.createElement('i'); d.className = 'x-dust';
      d.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;--dx:' + ((Math.random() - .5) * 30).toFixed(1) + 'px;--dy:' + (10 + Math.random() * 30).toFixed(1) + 'px';
      nt.appendChild(d); setTimeout(function () { d.remove(); }, 950);
    });
    function onKey(e) {
      if (e.key === 'Escape') close(false);
      if (e.key === 'Tab') { var f = nt.querySelectorAll('button:not([disabled])'); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    }
    document.addEventListener('keydown', onKey);
    nt.querySelector('.x-close').addEventListener('click', function () { close(false); });
    function close(again) {
      cancelAnimationFrame(rafS); document.removeEventListener('keydown', onKey);
      nt.classList.remove('in'); nt.style.pointerEvents = 'none';
      setTimeout(function () { nt.remove(); document.documentElement.style.overflow = oldOverflow; if (again) sleigh(); else if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true }); }, 600);
    }
    if (reduce) { mode = 'end'; sl.style.display = 'none'; nt.querySelector('.x-hud').style.display = 'none'; tip.style.display = 'none'; caught = GOAL; ending(); }
    else rafS = requestAnimationFrame(tick);
  }

  /* opening moment: the screen is fogged over like a winter window; wipe it to see the site.
     shown once a day per visitor, never with reduced motion, tap "skip" any time. */
  function frost() {
    if (reduce || scrollY > 60 || document.documentElement.classList.contains('x-off')) return;
    var FK = 'trp-xmas-frost';
    try { if (localStorage.getItem(FK) === today && force !== '1') return; localStorage.setItem(FK, today); } catch (e) {}
    var box = document.createElement('div'); box.className = 'x-frost';
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'merry christmas from trp');
    box.innerHTML = '<canvas aria-hidden="true"></canvas><div class="x-msg"><h2>merry<br>christmas<em>from trp</em></h2><p><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V5a2 2 0 0 1 4 0v5"/><path d="M13 10V8a2 2 0 0 1 4 0v4a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 4 13.5V12a2 2 0 0 1 4 0"/></svg>wipe the frost off the window</p></div><button class="x-skip" type="button">skip</button>';
    document.body.appendChild(box);
    var c = box.querySelector('canvas'), g = c.getContext('2d'), msg = box.querySelector('.x-msg'), w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, 2);
    c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
    var grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(236,244,242,.94)'); grad.addColorStop(1, 'rgba(250,251,246,.9)');
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    for (var i = 0; i < (w * h) / 900; i++) { g.fillStyle = 'rgba(255,255,255,' + (Math.random() * .5) + ')'; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
    /* frost crystals growing in from the corners */
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineCap = 'round';
    function branch(x, y, a, len, wd, d) {
      if (d > 5 || len < 4) return;
      var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      g.lineWidth = wd; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      var n = 2 + (Math.random() * 2 | 0);
      for (var k = 0; k < n; k++) branch(x + (x2 - x) * (.4 + Math.random() * .6), y + (y2 - y) * (.4 + Math.random() * .6), a + (Math.random() - .5) * 1.6, len * (.45 + Math.random() * .2), wd * .7, d + 1);
    }
    var big = Math.min(w, h) * .32;
    [[0, 0, .8], [w, 0, 2.35], [0, h, -.8], [w, h, -2.35]].forEach(function (k) { for (var j = 0; j < 6; j++) branch(k[0], k[1], k[2] + (Math.random() - .5) * 1.3, big * (.5 + Math.random() * .5), 2.4, 0); });
    /* sample grid to measure how much has been wiped */
    var GX = 24, GY = 16, cells = new Uint8Array(GX * GY), cleared = 0, gone = false, lx = null, ly = null;
    g.globalCompositeOperation = 'destination-out';
    var brush = Math.max(46, Math.min(w, h) * .085);
    function wipe(x, y) {
      var steps = lx == null ? 1 : Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / (brush / 3)));
      for (var s2 = 1; s2 <= steps; s2++) {
        var cx = lx == null ? x : lx + (x - lx) * s2 / steps, cy = ly == null ? y : ly + (y - ly) * s2 / steps;
        var rg = g.createRadialGradient(cx, cy, 0, cx, cy, brush);
        rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(.6, 'rgba(0,0,0,.9)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, brush, 0, 6.283); g.fill();
        var gx0 = Math.max(0, ((cx - brush * .7) / w * GX) | 0), gx1 = Math.min(GX - 1, ((cx + brush * .7) / w * GX) | 0);
        var gy0 = Math.max(0, ((cy - brush * .7) / h * GY) | 0), gy1 = Math.min(GY - 1, ((cy + brush * .7) / h * GY) | 0);
        for (var yy = gy0; yy <= gy1; yy++) for (var xx = gx0; xx <= gx1; xx++) if (!cells[yy * GX + xx]) { cells[yy * GX + xx] = 1; cleared++; }
      }
      lx = x; ly = y;
      var p = cleared / (GX * GY);
      msg.style.opacity = Math.max(0, 1 - p * 3);
      if (p > .42) done();
    }
    function done() {
      if (gone) return; gone = true; clearTimeout(timer);
      box.style.opacity = '0'; box.style.pointerEvents = 'none'; gust();
      setTimeout(function () { box.remove(); }, 950);
    }
    var down = false;
    box.addEventListener('pointerdown', function (e) { if (e.target.closest('.x-skip')) return; down = true; lx = ly = null; wipe(e.clientX, e.clientY); });
    box.addEventListener('pointermove', function (e) { if (down || e.pointerType === 'mouse') wipe(e.clientX, e.clientY); });
    addEventListener('pointerup', function () { down = false; lx = ly = null; });
    box.addEventListener('pointerleave', function () { lx = ly = null; });
    box.querySelector('.x-skip').addEventListener('click', done);
    addEventListener('keydown', function k(e) { if (e.key === 'Escape') { done(); removeEventListener('keydown', k); } });
    var timer = setTimeout(done, 12000);
    box.querySelector('.x-skip').focus({ preventScroll: true });
  }

  function mount() {
    drawLights(); sizeSnow(); label();
    document.body.appendChild(cv); document.body.appendChild(lights); document.body.appendChild(pill);
    openPill();
    startSnow();
    frost();
    var t;
    addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { drawLights(); sizeSnow(); }, 150); });
    document.addEventListener('visibilitychange', function () { document.hidden ? stopSnow() : startSnow(); });
  }
  if (document.readyState === 'complete') mount(); else addEventListener('load', mount);
})();
