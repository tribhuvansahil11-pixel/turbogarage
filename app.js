(function () {
  'use strict';

  /* Six cars, one per gear. Names are original. Fan project. */
  var CARS = [
    {
      name: 'Noctis GT', tag: 'Grand tourer · 2026', img: 'assets/car1.webp', color: '#5b8cff',
      detail: { part: 'Detail 01 — Headlights', line: 'Four squares of light.', origin: '36% 50%', zoom: 2.6 },
      rare: '1 of 60', km: '412 km', price: '₹4.85 Cr',
      specs: { Engine: '4.0 L twin-turbo V8', Power: '720 hp', '0–100 km/h': '3.1 s', 'Top speed': '325 km/h', Year: '2026', Drive: 'Rear-wheel drive' }
    },
    {
      name: 'Vanta RS', tag: 'Track special · 2025', img: 'assets/car2.webp', color: '#ff4d4d',
      detail: { part: 'Detail 02 — Engine cover', line: 'Eight litres. Four turbos.', origin: '62% 52%', zoom: 2.7 },
      rare: '1 of 40', km: '280 km', price: '₹3.60 Cr',
      specs: { Engine: '3.8 L twin-turbo flat-six', Power: '690 hp', '0–100 km/h': '2.9 s', 'Top speed': '315 km/h', Year: '2025', Drive: 'Rear-wheel drive' }
    },
    {
      name: 'Solace 600', tag: 'Open roadster · 2026', img: 'assets/car3.webp', color: '#cfd6e2',
      detail: { part: 'Detail 03 — Taillight', line: 'One line, end to end.', origin: '70% 52%', zoom: 2.6 },
      rare: '1 of 90', km: '95 km', price: '₹2.95 Cr',
      specs: { Engine: '3.0 L inline-six', Power: '560 hp', '0–100 km/h': '3.4 s', 'Top speed': '300 km/h', Year: '2026', Drive: 'Rear-wheel drive' }
    },
    {
      name: 'Ember R', tag: 'Mid-engine supercar · 2026', img: 'assets/car4.webp', color: '#ff8a3d',
      detail: { part: 'Detail 04 — Wheel and brake', line: 'Ten spokes. One nut.', origin: '30% 70%', zoom: 2.7 },
      rare: '1 of 25', km: '640 km', price: '₹5.40 Cr',
      specs: { Engine: '3.9 L twin-turbo V8', Power: '780 hp', '0–100 km/h': '2.8 s', 'Top speed': '330 km/h', Year: '2026', Drive: 'All-wheel drive' }
    },
    {
      name: 'Halcyon S', tag: "Gentleman's grand tourer · 2026", img: 'assets/car5.webp', color: '#3ddc97',
      detail: { part: 'Detail 05 — Grille', line: 'Nine slats. No chrome.', origin: '42% 58%', zoom: 2.7 },
      rare: '1 of 75', km: '2,140 km', price: '₹3.20 Cr',
      specs: { Engine: '3.5 L twin-turbo V8', Power: '640 hp', '0–100 km/h': '3.5 s', 'Top speed': '310 km/h', Year: '2026', Drive: 'Rear-wheel drive' }
    },
    {
      name: 'Apex V12', tag: 'Flagship hypercar · 2026', img: 'assets/car6.webp', color: '#e2b64d',
      detail: { part: 'Detail 06 — Rear wing', line: 'Downforce, not décor.', origin: '68% 40%', zoom: 2.4 },
      rare: '1 of 12', km: '150 km', price: '₹9.75 Cr',
      specs: { Engine: '8.0 L quad-turbo W16', Power: '1,480 hp', '0–100 km/h': '2.4 s', 'Top speed': '420 km/h', Year: '2026', Drive: 'All-wheel drive' }
    }
  ];

  function $(id) { return document.getElementById(id); }

  /* =====================================================
     The drive: one pinned stage, driven by scroll progress
     ===================================================== */
  var drive = $('drive');
  var stage = $('stage');
  var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
  var carScene = $('carScene');
  var carImg = $('carImg');
  var carMedia = carScene.querySelector('.car-media');
  var streaks = carScene.querySelector('.streaks');
  var carDetail = $('carDetail');
  var carReveal = $('carReveal');
  var detailPart = $('detailPart');
  var detailLine = $('detailLine');
  var carGearLabel = $('carGearLabel');
  var carName = $('carName');
  var carTag = $('carTag');
  var rowRare = $('rowRare');
  var rowKm = $('rowKm');
  var rowPrice = $('rowPrice');
  var hudGear = $('hudGear');
  var speedNum = $('speedNum');

  /* door drive-in + showroom stage refs */
  var doorScene = $('doorScene');
  var doorBg = doorScene.querySelector('.door-bg');
  var doorCopy = $('doorCopy');
  var driveCar = $('driveCar');
  var driveCarImg = $('driveCarImg');
  var showfloorScene = $('showfloorScene');
  var showfloorBg = showfloorScene.querySelector('.showfloor-bg');

  /* =====================================================
     Live 360 turntables: every car spins on its own axis
     with four views (front, side, rear, other side).
     ===================================================== */
  var spinners = [];
  var spinPrev = 0;
  var spinRaf = null;

  /* Cut-out views of each car, with the angle of each view.
     All views are the same size and stand on the same line, so the car
     stays glued to the plate and turns with it. The other half of the
     circle is the same views mirrored. */
  var SPIN_SHOTS = {
    1: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180],
    2: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180],
    3: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180],
    4: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180],
    5: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180],
    6: [0, 12, 25, 35, 45, 57, 70, 80, 90, 102, 115, 125, 135, 147, 160, 170, 180]
  };

  function spinFrames(i) {
    var list = SPIN_SHOTS[i + 1] || SPIN_SHOTS[1];
    var out = list.map(function (a) {
      return { src: 'assets/spin/' + (i + 1) + '_' + a + '.webp', ang: a, flip: false };
    });
    for (var k = list.length - 2; k >= 1; k--) {
      out.push({ src: 'assets/spin/' + (i + 1) + '_' + list[k] + '.webp', ang: 360 - list[k], flip: true });
    }
    return out;
  }

  /* pick the two views around an angle and the blend between them */
  function pickFrames(fr, a) {
    var n = fr.length;
    var k = 0;
    for (var j = 0; j < n; j++) {
      if (fr[j].ang <= a) k = j;
      else break;
    }
    var a0 = fr[k].ang;
    var a1 = k + 1 < n ? fr[k + 1].ang : fr[0].ang + 360;
    var f = clamp((a - a0) / (a1 - a0), 0, 1);
    return { k: k, nxt: (k + 1) % n, t: f * f * (3 - 2 * f) };
  }

  function makeSpin(c, i, speed, start) {
    var el = document.createElement('div');
    el.className = 'spin360';
    el.setAttribute('aria-hidden', 'true');
    /* the round turntable plate the car stands on */
    var plate = document.createElement('div');
    plate.className = 'tt-plate';
    plate.innerHTML = '<span class="tt-shadow"></span><span class="tt-disc"></span>';
    el.appendChild(plate);
    /* the views of the car, stacked and cross-faded */
    var shots = document.createElement('div');
    shots.className = 'tt-shots';
    el.appendChild(shots);
    var frames = spinFrames(i);
    var imgs = frames.map(function (f, k) {
      var im = document.createElement('img');
      im.className = 'vw';
      im.src = f.src;
      im.alt = '';
      im.decoding = 'async';
      if (k > 1) im.loading = 'lazy';
      if (f.flip) im.style.transform = 'scaleX(-1)';
      shots.appendChild(im);
      return im;
    });
    var sp = { el: el, frames: frames, imgs: imgs, angle: start || 0, speed: speed, active: false, a: -1, b: -1 };
    drawSpin(sp);
    spinners.push(sp);
    return sp;
  }

  function drawSpin(sp) {
    var a = ((sp.angle % 360) + 360) % 360;
    var p = pickFrames(sp.frames, a);
    if (sp.a !== p.k || sp.b !== p.nxt) {
      if (sp.a >= 0 && sp.a !== p.k && sp.a !== p.nxt) sp.imgs[sp.a].style.opacity = '0';
      if (sp.b >= 0 && sp.b !== p.k && sp.b !== p.nxt) sp.imgs[sp.b].style.opacity = '0';
      sp.a = p.k;
      sp.b = p.nxt;
    }
    /* true cross-fade: the current view fades out as the next fades in */
    sp.imgs[p.k].style.opacity = (1 - p.t).toFixed(3);
    sp.imgs[p.nxt].style.opacity = p.t.toFixed(3);
    /* the plate turns with the car, full circle */
    sp.el.style.setProperty('--rot', a.toFixed(2) + 'deg');
  }

  function spinLoop(t) {
    if (!spinPrev) spinPrev = t;
    var dt = Math.min(64, t - spinPrev) / 1000;
    spinPrev = t;
    var any = false;
    for (var i = 0; i < spinners.length; i++) {
      var sp = spinners[i];
      if (!sp.active) continue;
      sp.angle += sp.speed * dt;
      drawSpin(sp);
      any = true;
    }
    spinRaf = any ? requestAnimationFrame(spinLoop) : null;
    if (!any) spinPrev = 0;
  }
  function wakeSpin() {
    if (!spinRaf) { spinPrev = 0; spinRaf = requestAnimationFrame(spinLoop); }
  }

  /* the six cars on the showroom floor inside the scroll stage */
  var miniFloor = $('miniFloor');
  var miniSpins = [];
  var miniTiles = CARS.map(function (c, i) {
    var d = document.createElement('div');
    d.className = 'mini';
    d.style.setProperty('--c', c.color);
    d.innerHTML = '<span class="mini-ring" aria-hidden="true"></span>' +
      '<div class="mini-lbl"><b>' + c.name + '</b><i>' + c.price + '</i></div>';
    var msp = makeSpin(c, i, 34, i * 47);
    d.insertBefore(msp.el, d.querySelector('.mini-lbl'));
    miniFloor.appendChild(d);
    miniSpins.push(msp);
    return d;
  });

  /* scroll progress windows (0 to 1) */
  var HERO_END = 0.06;
  var CARS_START = 0.06;
  var CARS_END = 0.72;
  var ROAD_END = 0.80;
  var DOOR_END = 0.90;

  var carIdx = -1;
  var activeScene = 'hero';
  var ticking = false;

  /* ---------- small SVG helper ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function mk(tag, attrs, parent) {
    var el = document.createElementNS(NS, tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- gear stick: H pattern, gears 1 to 6 ---------- */
  var gearSvg = $('gearSvg');
  var GX = [30, 70, 110], GT = 46, GB = 154, GM = 100;
  /* the stick route: 1 -> 2 -> 3 -> 4 -> 5 -> 6, through the centre bar */
  var gearVerts = [
    [GX[0], GT], [GX[0], GB],            /* 1, 2 */
    [GX[0], GM], [GX[1], GM], [GX[1], GT], /* gate to 3 */
    [GX[1], GB],                          /* 4 */
    [GX[1], GM], [GX[2], GM], [GX[2], GT], /* gate to 5 */
    [GX[2], GB]                           /* 6 */
  ];
  var gearAnchors = [0, 1, 4, 5, 8, 9];
  var gearCum = [0];
  for (var vi = 1; vi < gearVerts.length; vi++) {
    var va = gearVerts[vi - 1], vb = gearVerts[vi];
    gearCum.push(gearCum[vi - 1] + Math.hypot(vb[0] - va[0], vb[1] - va[1]));
  }
  var centerLen = gearCum[2];

  var gateStroke = 'rgba(255,255,255,.22)';
  GX.forEach(function (x) {
    mk('line', { x1: x, y1: GT, x2: x, y2: GB, stroke: gateStroke, 'stroke-width': 6, 'stroke-linecap': 'round' }, gearSvg);
  });
  mk('line', { x1: GX[0], y1: GM, x2: GX[2], y2: GM, stroke: gateStroke, 'stroke-width': 6, 'stroke-linecap': 'round' }, gearSvg);

  var gearPathD = 'M ' + gearVerts.map(function (v) { return v.join(' '); }).join(' L ');
  var gearPath = mk('path', { d: gearPathD, fill: 'none', stroke: 'none' }, gearSvg);

  var gearLabelPos = [
    [GX[0], 28], [GX[0], 184], [GX[1], 28], [GX[1], 184], [GX[2], 28], [GX[2], 184]
  ];
  var gearLabels = gearLabelPos.map(function (pos, i) {
    var t = mk('text', {
      x: pos[0], y: pos[1], 'text-anchor': 'middle', 'font-size': 11,
      'font-family': "'IBM Plex Mono', monospace", fill: 'rgba(255,255,255,.4)'
    }, gearSvg);
    t.textContent = String(i + 1);
    return t;
  });

  var gearDot = mk('circle', { r: 6, cx: gearVerts[2][0], cy: gearVerts[2][1], fill: '#5b8cff' }, gearSvg);

  /* g: 0..5, fractional between gears; null means neutral (centre bar) */
  function gearLength(g) {
    if (g === null) return centerLen;
    if (g <= 0) return gearCum[gearAnchors[0]];
    if (g >= 5) return gearCum[gearAnchors[5]];
    var i = Math.floor(g), f = g - i;
    return gearCum[gearAnchors[i]] + (gearCum[gearAnchors[i + 1]] - gearCum[gearAnchors[i]]) * f;
  }
  function setGearDot(g, color) {
    var pt = gearPath.getPointAtLength(gearLength(g));
    gearDot.setAttribute('cx', pt.x.toFixed(2));
    gearDot.setAttribute('cy', pt.y.toFixed(2));
    if (color) gearDot.setAttribute('fill', color);
  }
  function markGearLabel(idx) {
    gearLabels.forEach(function (t, i) {
      t.setAttribute('fill', i === idx ? '#ffffff' : 'rgba(255,255,255,.4)');
    });
  }

  /* ---------- speedometer ---------- */
  var speedoSvg = $('speedoSvg');
  var SX = 80, SY = 80;
  function pol(ang, r) {
    var rad = ang * Math.PI / 180;
    return [SX + r * Math.sin(rad), SY - r * Math.cos(rad)];
  }
  function arcPath(r, a0, a1) {
    var p0 = pol(a0, r), p1 = pol(a1, r);
    return 'M ' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A ' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }
  mk('circle', { cx: SX, cy: SY, r: 77, fill: 'rgba(5,5,6,.6)', stroke: 'rgba(255,255,255,.14)', 'stroke-width': 1 }, speedoSvg);

  var speedArc = mk('path', { d: arcPath(65, -120, 120), fill: 'none', stroke: '#5b8cff', 'stroke-width': 2, 'stroke-linecap': 'round' }, speedoSvg);
  var speedArcLen = speedArc.getTotalLength();
  speedArc.setAttribute('stroke-dasharray', '0 ' + speedArcLen.toFixed(1));

  for (var ang = -120; ang <= 120; ang += 20) {
    var major = ((ang + 120) % 40 === 0);
    var tp0 = pol(ang, major ? 52 : 55), tp1 = pol(ang, 58);
    mk('line', {
      x1: tp0[0].toFixed(2), y1: tp0[1].toFixed(2), x2: tp1[0].toFixed(2), y2: tp1[1].toFixed(2),
      stroke: 'rgba(255,255,255,' + (major ? '.6' : '.28') + ')', 'stroke-width': major ? 2 : 1.2
    }, speedoSvg);
  }
  [[-120, '0'], [0, '210'], [120, '420']].forEach(function (pair) {
    var pt = pol(pair[0], 42);
    var t = mk('text', {
      x: pt[0].toFixed(2), y: (pt[1] + 3).toFixed(2), 'text-anchor': 'middle', 'font-size': 9,
      'font-family': "'IBM Plex Mono', monospace", fill: 'rgba(244,241,234,.5)'
    }, speedoSvg);
    t.textContent = pair[1];
  });

  var speedNeedle = mk('g', { transform: 'rotate(-120 80 80)' }, speedoSvg);
  mk('line', { x1: SX, y1: SY, x2: SX, y2: SY - 46, stroke: '#f4f1ea', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, speedNeedle);
  mk('circle', { cx: SX, cy: SY, r: 5, fill: '#f4f1ea' }, speedoSvg);
  mk('circle', { cx: SX, cy: SY, r: 2, fill: '#050506' }, speedoSvg);

  function setSpeed(p, color) {
    speedNeedle.setAttribute('transform', 'rotate(' + (-120 + p * 240).toFixed(2) + ' 80 80)');
    speedArc.setAttribute('stroke', color);
    speedArc.setAttribute('stroke-dasharray', (speedArcLen * p).toFixed(1) + ' ' + speedArcLen.toFixed(1));
    speedNum.textContent = String(Math.round(p * 420));
  }

  /* ---------- scene + car logic ---------- */
  function setScene(name) {
    if (name === activeScene) return;
    activeScene = name;
    scenes.forEach(function (s) {
      s.classList.toggle('active', s.getAttribute('data-scene') === name);
    });
    stage.classList.toggle('arrived', name === 'showroom');
  }

  function setCar(idx) {
    carIdx = idx;
    var c = CARS[idx];
    stage.style.setProperty('--accent', c.color);
    carScene.style.setProperty('--accent', c.color);

    carImg.src = c.img;
    carImg.alt = c.name + ', ' + c.tag;

    detailPart.textContent = c.detail.part;
    detailLine.textContent = c.detail.line;
    carGearLabel.textContent = 'Gear ' + (idx + 1);
    carName.textContent = c.name;
    carTag.textContent = c.tag;
    rowRare.textContent = c.rare;
    rowKm.textContent = c.km;
    rowPrice.textContent = c.price;

    /* slide the new car in, with three speed streaks behind it */
    carMedia.classList.remove('enter');
    void carMedia.offsetWidth;
    carMedia.classList.add('enter');

    streaks.classList.remove('run');
    void streaks.offsetWidth;
    streaks.classList.add('run');
  }

  /* s: 0..1 inside one car chapter.
     First zoom on one detail, then the reveal: rare first, km, price last. */
  function setSub(s, c) {
    var detailMode = s < 0.42;
    carDetail.classList.toggle('on', detailMode);
    carReveal.classList.toggle('on', !detailMode);

    if (detailMode) {
      carImg.style.transformOrigin = c.detail.origin;
      carImg.style.transform = 'scale(' + c.detail.zoom + ')';
    } else {
      carImg.style.transformOrigin = '50% 50%';
      carImg.style.transform = 'scale(1.02)';
    }

    rowRare.classList.toggle('on', !detailMode && s >= 0.52);
    rowKm.classList.toggle('on', !detailMode && s >= 0.66);
    rowPrice.classList.toggle('on', !detailMode && s >= 0.80);
  }

  function update() {
    var max = drive.offsetHeight - window.innerHeight;
    var p = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;

    var scene = 'showroom';
    if (p < HERO_END) scene = 'hero';
    else if (p < CARS_END) scene = 'car';
    else if (p < ROAD_END) scene = 'road';
    else if (p < DOOR_END) scene = 'door';
    setScene(scene);

    var accent = carIdx >= 0 ? CARS[carIdx].color : '#5b8cff';

    if (scene === 'car') {
      var seg = (CARS_END - CARS_START) / CARS.length;
      var raw = (p - CARS_START) / seg;
      var idx = Math.min(CARS.length - 1, Math.floor(raw));
      var s = clamp(raw - idx, 0, 1);
      var c = CARS[idx];

      if (idx !== carIdx) setCar(idx);

      setSub(s, c);
      setGearDot(idx + Math.min(s, 0.999), c.color);
      hudGear.textContent = String(idx + 1);
      markGearLabel(idx);
      setSpeed(p, c.color);
    } else if (scene === 'hero') {
      setGearDot(null, '#5b8cff');
      hudGear.textContent = 'N';
      markGearLabel(-1);
      setSpeed(p, '#5b8cff');
    } else if (scene === 'door') {
      /* the car drives up to the door and into the showroom */
      var dp = clamp((p - ROAD_END) / (DOOR_END - ROAD_END), 0, 1);
      var e = dp * dp * (3 - 2 * dp);
      var last = CARS[carIdx >= 0 ? carIdx : CARS.length - 1];
      if (driveCarImg.getAttribute('src') !== last.img) driveCarImg.src = last.img;
      doorBg.style.transform = 'scale(' + (1.04 + e * 0.24).toFixed(3) + ')';
      var dx = (-40 + 40 * e).toFixed(2);
      var dy = (20 - 18 * e).toFixed(2);
      var ds = (1.15 - 0.95 * e).toFixed(3);
      var dfade = 1 - clamp((dp - 0.72) / 0.24, 0, 1);
      driveCar.style.transform = 'translate(' + dx + 'vw,' + dy + 'vh) translate(-50%,-50%) scale(' + ds + ')';
      driveCar.style.opacity = dfade.toFixed(3);
      doorCopy.style.opacity = (1 - clamp((dp - 0.4) / 0.22, 0, 1)).toFixed(3);
      setGearDot(5, accent);
      hudGear.textContent = '6';
      markGearLabel(5);
      setSpeed(p, accent);
    } else {
      /* inside the showroom: the six cars roll onto the floor one by one */
      var sp = clamp((p - DOOR_END) / (1 - DOOR_END), 0, 1);
      showfloorBg.style.transform = 'scale(' + (1.14 - sp * 0.12).toFixed(3) + ')';
      for (var ti = 0; ti < miniTiles.length; ti++) {
        miniTiles[ti].classList.toggle('on', sp > 0.1 + ti * 0.085);
      }
      setGearDot(5, accent);
      hudGear.textContent = '6';
      markGearLabel(5);
      setSpeed(p, accent);
    }

    /* spin the showroom floor cars only while that scene is on screen */
    for (var mi = 0; mi < miniSpins.length; mi++) {
      miniSpins[mi].active = scene === 'showroom' && miniTiles[mi].classList.contains('on');
    }
    wakeSpin();
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* =====================================================
     Showroom: turntables, floating labels, spec sheets
     ===================================================== */
  var floor = $('floor');
  var cardSpins = [];
  var cardIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var idx = Number(en.target.dataset.i);
      var sp = cardSpins[idx];
      if (sp) { sp.active = en.isIntersecting; wakeSpin(); }
    });
  }, { threshold: 0.12 }) : null;

  CARS.forEach(function (c, i) {
    var card = document.createElement('article');
    card.className = 'car-card';
    card.dataset.i = String(i);
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Open spec sheet for ' + c.name);
    card.style.setProperty('--c', c.color);
    card.innerHTML =
      '<div class="turntable">' +
        '<div class="ring" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="floatlabel">' +
        '<span class="dot" aria-hidden="true"></span>' +
        '<span class="lbl"><b>' + c.name + '</b><i>' + c.price + '</i></span>' +
      '</div>';
    var cardSpin = makeSpin(c, i, 26, i * 60);
    card.querySelector('.turntable').appendChild(cardSpin.el);
    cardSpins.push(cardSpin);
    card.addEventListener('click', function () { openSheet(i); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSheet(i);
      }
    });
    floor.appendChild(card);
    if (cardIO) cardIO.observe(card);
    else cardSpins[i].active = true;
    wakeSpin();
  });

  var sheet = $('sheet');
  var sheetRare = $('sheetRare');
  var sheetName = $('sheetName');
  var sheetTag = $('sheetTag');
  var sheetSpecs = $('sheetSpecs');
  var sheetKm = $('sheetKm');
  var sheetPrice = $('sheetPrice');
  var sheetBack = $('sheetBack');
  var sheetOpen = false;
  var lastFocus = null;

  /* ---------- 360 degree viewer: drag (or arrow keys) to spin the car ---------- */
  var viewer = $('viewer');
  var viewerStage = $('viewerStage');
  var vwImgs = [];
  var vwFrames = [];
  var vwTag = $('vwAngle');
  var vwAngle = 0;
  var vwDragging = false;
  var vwLastX = 0;
  var vwLastMove = 0;
  var vwRaf = null;
  var vwPrev = 0;

  function showViews(i) {
    var c = CARS[i];
    vwFrames = spinFrames(i);
    viewerStage.innerHTML = '';
    vwImgs = vwFrames.map(function (f, k) {
      var im = document.createElement('img');
      im.className = 'vw';
      im.src = f.src;
      im.alt = k === 0 ? c.name + ', 360 degree view' : '';
      im.decoding = 'async';
      if (f.flip) im.style.transform = 'scaleX(-1)';
      viewerStage.appendChild(im);
      return im;
    });
  }

  function renderView() {
    var a = ((vwAngle % 360) + 360) % 360;
    var p = pickFrames(vwFrames, a);
    for (var k = 0; k < vwImgs.length; k++) vwImgs[k].style.opacity = '0';
    vwImgs[p.k].style.opacity = (1 - p.t).toFixed(3);
    if (p.t > 0.001) vwImgs[p.nxt].style.opacity = p.t.toFixed(3);
    vwTag.textContent = Math.round(a) + '°';
  }

  function vwLoop(t) {
    if (!sheetOpen) { vwRaf = null; return; }
    if (!vwPrev) vwPrev = t;
    var dt = Math.min(64, t - vwPrev) / 1000;
    vwPrev = t;
    if (!vwDragging && t - vwLastMove > 1600) {
      /* gentle auto spin while the user is not touching it */
      vwAngle += dt * 22;
      renderView();
    }
    vwRaf = requestAnimationFrame(vwLoop);
  }

  viewer.addEventListener('pointerdown', function (e) {
    vwDragging = true;
    vwLastX = e.clientX;
    vwLastMove = performance.now();
    viewer.classList.add('dragging');
    try { viewer.setPointerCapture(e.pointerId); } catch (err) {}
  });
  viewer.addEventListener('pointermove', function (e) {
    if (!vwDragging) return;
    var dx = e.clientX - vwLastX;
    vwLastX = e.clientX;
    vwAngle += dx * 0.55;
    vwLastMove = performance.now();
    renderView();
  });
  function endDrag() {
    if (!vwDragging) return;
    vwDragging = false;
    vwLastMove = performance.now();
    viewer.classList.remove('dragging');
  }
  viewer.addEventListener('pointerup', endDrag);
  viewer.addEventListener('pointercancel', endDrag);
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      vwAngle += (e.key === 'ArrowRight' ? 30 : -30);
      vwLastMove = performance.now();
      renderView();
    }
  });

  function openSheet(i) {
    var c = CARS[i];
    showViews(i);
    vwAngle = 0;
    vwPrev = 0;
    renderView();
    if (!vwRaf) vwRaf = requestAnimationFrame(vwLoop);
    sheetRare.textContent = c.rare;
    sheetName.textContent = c.name;
    sheetTag.textContent = c.tag;
    sheetKm.textContent = c.km;
    sheetPrice.textContent = c.price;

    var rows = '';
    for (var k in c.specs) {
      rows += '<div><dt>' + k + '</dt><dd>' + c.specs[k] + '</dd></div>';
    }
    sheetSpecs.innerHTML = rows;

    sheet.style.setProperty('--accent', c.color);

    lastFocus = document.activeElement;
    sheet.hidden = false;
    requestAnimationFrame(function () { sheet.classList.add('open'); });
    document.body.classList.add('locked');
    sheetOpen = true;
    sheetBack.focus();
  }

  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false;
    endDrag();
    sheet.classList.remove('open');
    document.body.classList.remove('locked');
    setTimeout(function () {
      if (!sheetOpen) sheet.hidden = true;
    }, 380);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  sheetBack.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
  });
})();
