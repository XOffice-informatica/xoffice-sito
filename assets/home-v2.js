/* XOffice — Home v2: regia dello scrolling narrativo.
   - Scroll morbido (Lenis) su desktop con mouse/touchpad
   - Ogni [data-scene] riceve il suo avanzamento (0→1) e aggiorna la propria animazione
   - Capitolo 03: plastico 3D in three.js, 532 volumi = 532 progetti realizzati */
(function () {
  var D = document, W = window, X = W.XO, html = D.documentElement;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a), 0, 1); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var eout = function (t) { return 1 - Math.pow(1 - t, 3); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var VH = innerHeight; addEventListener('resize', function () { VH = innerHeight; });

  /* ---------- Scroll morbido ---------- */
  var lenis = null;
  if (!reduce && fine && W.Lenis && !navigator.webdriver) {
    lenis = new W.Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var t = D.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { duration: 1.8 }); else t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  function prog(el) {
    var r = el.getBoundingClientRect(), tot = el.offsetHeight - VH;
    return tot > 0 ? clamp(-r.top / tot, 0, 1) : (r.top < VH ? 1 : 0);
  }
  function near(el) { var r = el.getBoundingClientRect(); return r.bottom > -VH * .3 && r.top < VH * 1.3; }

  var scenes = [];
  function scene(el, fn) { if (el) scenes.push({ el: el, fn: fn, last: -1 }); }

  /* ---------- 00 · Hero ---------- */
  var hero = $('.v-hero');
  scene(hero, function (p) { $('.stick', hero).style.setProperty('--q', ease(seg(p, 0.08, 0.9)).toFixed(4)); });

  /* ---------- 01 · Manifesto parola per parola ---------- */
  var man = $('.man');
  var tokens = [];
  (function splitWords(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        if (!n.textContent.trim()) return;
        var f = D.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(D.createTextNode(' ')); return; }
          var s = D.createElement('span'); s.className = 'w'; s.textContent = w; f.appendChild(s); tokens.push(s);
        });
        n.replaceWith(f);
      } else if (n.classList && n.classList.contains('chip')) tokens.push(n);
      else splitWords(n);
    });
  })(man);
  scene($('.v-man'), function (p, el) {
    el.style.setProperty('--p', p.toFixed(4));
    var n = seg(p, 0.04, 0.7) * tokens.length;
    tokens.forEach(function (t, i) { t.classList.toggle('on', i < n); });
  });

  /* ---------- 02 · Tempo: anni a rullo ---------- */
  var MS = [
    [2007, 'Nasce XOffice', 'Roma', 'Michelangiolo Bernabei e Jennifer Kler fondano XOffice a Roma: arredo ufficio, interior design e contract con un unico interlocutore.', 'img/xo-consulenza.jpg'],
    [2016, 'I grandi headquarter', 'Fendi, ENEL, SAP, PwC', 'Fendi a Roma, ENEL, SAP, PwC, Cassa Depositi e Prestiti, World Food Programme e l’aeroporto di Fiumicino per ADR.', 'img/pr-fendi.jpg'],
    [2017, 'Nasce il Jungle Office', 'XO Hub, Roma', '500 mq di open space con piante selezionate in Olanda. Nello stesso anno LUISS Business School e l’aeroporto di Ciampino.', X.hub[0]],
    [2019, 'Al tavolo ADI', 'Innovazione nel design', 'Michelangiolo Bernabei siede per il settore contract al tavolo di lavoro ADI sull’innovazione nella distribuzione del design.', 'img/xo-progettazione.jpg'],
    [2020, 'Il lavoro dopo la pandemia', 'Office Observer', 'Siamo ospiti dello speciale podcast di Office Observer su come cambiano gli uffici dopo l’emergenza.', 'img/xo-realizzazione.jpg'],
    [2023, 'Lusso e hospitality', 'Dior, citizenM', 'Dior a Milano, Padova e Parigi, citizenM a Roma, Cassa Depositi e Prestiti ed ENEL.', X.cdn + '35e_DiorParigi%2024.jpg'],
    [2024, 'Palazzo Chigi e Dior Parigi', 'Progetti completati', 'Si chiudono i cantieri di Dior a Parigi e di Palazzo Chigi. A OLMeet Roma il nostro CEO interviene sulla biofilia negli spazi di lavoro.', 'img/pr-siae.jpg'],
    [2025, 'Nuovi progetti', 'MAXXI, ESA, WAC', 'Caffetteria Palombini al MAXXI, ESA Engineering, WAC a Milano, ENEL a Genova, Clinica Pascali.', 'img/pr-palombini.jpg'],
    [2026, 'Il prossimo capitolo', 'Oggi', 'Arriva la certificazione per la parità di genere UNI/PdR 125. Il prossimo progetto lo scriviamo insieme. <a href="contatti.html">Parliamone →</a>', 'img/pr-wac.jpg']
  ];
  var tsec = $('.v-time');
  if (tsec) {
    var odo = $('[data-odo]', tsec), msBox = $('[data-ms]', tsec), rail = $('[data-rail]', tsec), bg = $('.bg', tsec), since = $('[data-since]', tsec);
    var cols = [];
    for (var k = 0; k < 4; k++) {
      var c = D.createElement('span'); c.className = 'odo';
      var s = D.createElement('span');
      for (var d = 0; d <= 10; d++) { var i = D.createElement('i'); i.textContent = d % 10; s.appendChild(i); }
      c.appendChild(s); odo.appendChild(c); cols.unshift(s); // cols[0] = unità
    }
    msBox.innerHTML = MS.map(function (m) { return '<article><h3>' + m[1] + ' <span class="it">' + m[2] + '</span></h3><p>' + m[3] + '</p></article>'; }).join('');
    rail.innerHTML = MS.map(function (m) { return '<li>' + m[0] + '</li>'; }).join('');
    bg.innerHTML = MS.map(function (m) { return '<div style="background-image:url(\'' + m[4] + '\')"></div>'; }).join('');
    var arts = $$('article', msBox), lis = $$('li', rail), bgs = $$('div', bg), cur = -1;
    var setYear = function (v) {
      for (var k = 0; k < 4; k++) {
        var pow = Math.pow(10, k), pos;
        if (k === 0) pos = v % 10;
        else { var r = v % pow, thr = pow - 1; pos = Math.floor(v / pow) % 10 + (r > thr ? r - thr : 0); }
        cols[k].style.transform = 'translate3d(0,' + (-pos / 11 * 100).toFixed(3) + '%,0)';
      }
    };
    scene(tsec, function (p) {
      var M = MS.length - 1, u = seg(p, 0.03, 0.95) * M, i = Math.min(M - 1, Math.floor(u)), f = u - i;
      var f2 = ease(seg(f, 0.5, 1));
      var v = MS[i][0] + (MS[i + 1][0] - MS[i][0]) * f2;
      setYear(v);
      since.textContent = Math.max(0, Math.floor(v + 0.001) - 2007);
      var a = Math.round(i + f2);
      if (a !== cur) {
        cur = a;
        arts.forEach(function (e, j) { e.classList.toggle('on', j === a); });
        bgs.forEach(function (e, j) { e.classList.toggle('on', j === a); });
        lis.forEach(function (e, j) { e.classList.toggle('on', j <= a); });
      }
      rail.style.setProperty('--rp', (u / M).toFixed(4));
    });
  }

  /* ---------- 03 · Plastico 3D ---------- */
  var city = $('.v-city');
  (function initCity() {
    if (!city) return;
    var countBox = $('.count', city), cv = $('canvas', city), countEl = $('[data-city-count]', city), caps = $$('[data-cap]', city), labBox = $('[data-labels]', city);
    var fail = function () { city.classList.add('no-gl'); cv.remove(); $('.fallback', city).hidden = false; scene(city, function (p) { caps.forEach(function (c, i) { c.classList.toggle('on', i === (p < .4 ? 0 : p < .7 ? 1 : 2)); }); }); };
    var T = W.THREE; if (!T) return fail();
    var renderer;
    try { renderer = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return fail(); }
    var small = innerWidth < 700;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.5 : 2));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;

    var BONE = 0xF2EDE4, scene3 = new T.Scene();
    scene3.fog = new T.Fog(BONE, 70, 140);
    var cam = new T.PerspectiveCamera(30, 1, 0.5, 400);
    scene3.add(new T.HemisphereLight(0xffffff, 0xcfc4b2, 0.95));
    var sun = new T.DirectionalLight(0xfff4e6, 1.35);
    sun.position.set(-18, 34, 14); sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    var sc = sun.shadow.camera; sc.left = -30; sc.right = 30; sc.top = 24; sc.bottom = -24; sc.near = 1; sc.far = 90;
    sun.shadow.bias = -0.0004; sun.shadow.radius = 4;
    scene3.add(sun);

    var ground = new T.Mesh(new T.PlaneGeometry(400, 400), new T.ShadowMaterial({ opacity: 0.13 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene3.add(ground);

    // griglia 28 × 19 = 532, con viali ogni 7 colonne e 5 file
    var COLS = 28, ROWS = 19, N = COLS * ROWS, GX = 0.62, GZ = 0.62;
    var W0 = COLS + Math.floor((COLS - 1) / 7) * GX, H0 = ROWS + Math.floor((ROWS - 1) / 5) * GZ;
    var board = new T.Mesh(new T.BoxGeometry(W0 + 2.4, 0.35, H0 + 2.4), new T.MeshStandardMaterial({ color: 0xE6DED1, roughness: 0.95 }));
    board.position.y = -0.18; board.receiveShadow = true; board.castShadow = true; scene3.add(board);

    var geo = new T.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
    var mat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0 });
    var mesh = new T.InstancedMesh(geo, mat, N);
    mesh.castShadow = true; mesh.receiveShadow = true; mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene3.add(mesh);

    var LM = [[5, 3, 'Fendi', 'Roma'], [21, 2, 'Dior', 'Parigi'], [13, 9, 'Palazzo Chigi', 'Roma'], [25, 11, 'ADR', 'Fiumicino'], [3, 12, 'MAXXI', 'Roma'], [17, 15, 'ENEL', 'Genova'], [9, 17, 'LUISS', 'Roma'], [26, 17, 'PwC', 'Milano'], [11, 5, 'SAP', 'Roma'], [19, 7, 'citizenM', 'Roma']];
    var lmIdx = {}; LM.forEach(function (l, j) { lmIdx[l[1] * COLS + l[0]] = j; });
    var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(20070);
    var P = [];
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var x = c + Math.floor(c / 7) * GX - (W0 - 1) / 2, z = r + Math.floor(r / 5) * GZ - (H0 - 1) / 2;
      var dc = Math.hypot(x / (W0 / 2), z / (H0 / 2));
      var lm = lmIdx[r * COLS + c];
      var hh = lm != null ? 6.2 + (lm % 3) * 1.1 : 0.35 + Math.pow(rnd(), 2.6) * 3.4 + Math.max(0, 1 - dc) * 1.6;
      var th = rnd() * Math.PI * 2, rad = 18 + rnd() * 26;
      P.push({
        x: x, z: z, w: 0.74 + rnd() * 0.12, d: 0.74 + rnd() * 0.12, h: hh, lm: lm,
        sx: Math.cos(th) * rad, sy: 14 + rnd() * 34, sz: Math.sin(th) * rad,
        rx: (rnd() - .5) * 6, ry: (rnd() - .5) * 6, rz: (rnd() - .5) * 6,
        del: clamp(dc * 0.62 + rnd() * 0.38, 0, 1), del2: rnd()
      });
    }
    var ink = new T.Color(0x16130F), white = new T.Color(0xFBF9F5), tmpC = new T.Color();
    for (var j = 0; j < N; j++) mesh.setColorAt(j, white);

    // etichette dei progetti simbolo
    labBox.innerHTML = LM.map(function (l) { return '<div class="lab"><span>' + esc(l[2]) + '<em>' + esc(l[3]) + '</em></span></div>'; }).join('');
    var labs = $$('.lab', labBox), lmList = P.filter(function (q) { return q.lm != null; }).sort(function (a, b) { return a.lm - b.lm; });

    var o = new T.Object3D(), v3 = new T.Vector3(), tgt = new T.Vector3();
    var KF = [ // avanzamento, distanza, inclinazione (da verticale), rotazione
      [0.00, 92, 0.78, 0.55], [0.40, 80, 0.06, 0.0], [0.72, 64, 0.98, 0.72], [1.00, 50, 1.18, -0.42]
    ];
    function camAt(p, t) {
      var i = 0; while (i < KF.length - 2 && p > KF[i + 1][0]) i++;
      var a = KF[i], b = KF[i + 1], f = ease(seg(p, a[0], b[0]));
      var R = a[1] + (b[1] - a[1]) * f, ph = a[2] + (b[2] - a[2]) * f, thv = a[3] + (b[3] - a[3]) * f + Math.sin(t * 0.00025) * 0.03;
      var asp = cam.aspect; if (asp < 1) R *= 1 + (1 - asp) * 1.25;
      scene3.fog.near = R * 1.05; scene3.fog.far = R * 2.4;
      cam.position.set(R * Math.sin(ph) * Math.sin(thv), R * Math.cos(ph), R * Math.sin(ph) * Math.cos(thv));
      tgt.set(0, 1.4 * seg(p, 0.4, 1), 0);
      cam.lookAt(tgt);
    }

    function build(p) {
      var land = seg(p, 0.05, 0.4), grow = seg(p, 0.44, 0.74), dark = eout(seg(p, 0.7, 0.8)), landed = 0;
      for (var i = 0; i < N; i++) {
        var q = P[i], t = eout(seg(land, q.del * 0.78, q.del * 0.78 + 0.22));
        if (t > 0.97) landed++;
        var g = ease(seg(grow, q.del2 * 0.45, q.del2 * 0.45 + 0.55));
        var hFlat = 0.16, h = hFlat + (q.h - hFlat) * g, k = 1 - t;
        o.position.set(q.sx + (q.x - q.sx) * t, q.sy * k, q.sz + (q.z - q.sz) * t);
        o.rotation.set(q.rx * k, q.ry * k, q.rz * k);
        var sc0 = 0.5 + 0.5 * Math.min(1, t * 2);
        o.scale.set(q.w * sc0, Math.max(0.001, (t < 1 ? 0.6 * k + h * t : h)) * sc0, q.d * sc0);
        o.updateMatrix(); mesh.setMatrixAt(i, o.matrix);
        if (q.lm != null) { tmpC.copy(white).lerp(ink, dark); mesh.setColorAt(i, tmpC); }
      }
      mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      board.scale.set(1, 1, 1); board.material.opacity = 1;
      board.position.y = -0.18 - (1 - seg(land, 0.55, 1)) * 0.0;
      board.visible = land > 0.35;
      countEl.textContent = Math.round(landed * (N / N));
      var ci = p < 0.42 ? 0 : p < 0.7 ? 1 : 2;
      caps.forEach(function (c, i) { c.classList.toggle('on', i === ci && p > 0.01); });
      return grow;
    }

    function size() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    }
    size(); addEventListener('resize', size);

    var ps = 0, target = 0, first = true;
    scene(city, function (p) { target = p; });
    (function loop(t) {
      requestAnimationFrame(loop);
      if (!near(city)) return;
      ps += (target - ps) * (reduce ? 1 : 0.14);
      if (Math.abs(target - ps) < 0.0004) ps = target;
      build(ps); camAt(ps, t || 0);
      city._busy = ps > 0.42;
      renderer.render(scene3, cam);
      // etichette ancorate alla cima degli edifici
      var show = seg(ps, 0.78, 0.86), w = cv.clientWidth, h = cv.clientHeight;
      countBox.style.opacity = (1 - show).toFixed(3);
      var placed = [];
      var items = lmList.map(function (q, i) {
        var g = ease(seg(seg(ps, 0.44, 0.74), q.del2 * 0.45, q.del2 * 0.45 + 0.55));
        v3.set(q.x, 0.16 + (q.h - 0.16) * g + 0.15, q.z).project(cam);
        return { i: i, x: (v3.x * .5 + .5) * w, y: (-v3.y * .5 + .5) * h, ok: v3.z < 1 };
      }).sort(function (a, b) { return b.y - a.y; });
      items.forEach(function (it) {
        var L = labs[it.i], lw = (L.firstChild.offsetWidth || 90), lhH = 30;
        var lx = clamp(it.x, 12, w - lw - (w > 1100 ? 70 : 12));
        var lh = 40, top = it.y - lh - lhH;
        // sposta l'etichetta più in alto finché non tocca le altre
        for (var n = 0; n < 12; n++) {
          var hit = placed.some(function (r) { return lx - 12 < r.x + r.w && lx + lw + 12 > r.x && top - 6 < r.y + r.h && top + lhH + 6 > r.y; });
          if (!hit) break;
          lh += 34; top = it.y - lh - lhH;
        }
        var on = show > (it.i / lmList.length) * 0.9 && it.ok && top > 70;
        if (on) placed.push({ x: lx, y: top, w: lw, h: lhH });
        L.style.setProperty('--lh', lh + 'px');
        L.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,' + top.toFixed(1) + 'px,0)';
        L.classList.toggle('on', on);
      });
      first = false;
    })();
  })();

  /* ---------- 04 · Numeri a tutto schermo ---------- */
  var nsec = $('.v-num');
  if (nsec) {
    var slides = $$('.slide', nsec), idx = $('[data-num-idx]', nsec), nN = slides.length;
    slides.forEach(function (s) { var b = $('b', s); s._b = b; s._to = +b.getAttribute('data-to'); s._pre = b.getAttribute('data-pre') || ''; s._suf = b.getAttribute('data-suf') || ''; });
    scene(nsec, function (p, el) {
      el.style.setProperty('--p', p.toFixed(4));
      var u = seg(p, 0, 0.96) * nN;
      slides.forEach(function (s, i) {
        var inn = ease(seg(u, i - (i ? 0.08 : 0), i + 0.3)), out = i < nN - 1 ? ease(seg(u, i + 0.78, i + 1.02)) : 0;
        s.style.setProperty('--in', inn.toFixed(4)); s.style.setProperty('--out', out.toFixed(4));
        s.style.visibility = inn > 0 && out < 1 ? 'visible' : 'hidden';
        var val = Math.round(s._to * eout(seg(u, i, i + 0.6)));
        var txt = s._pre + val + (s._suf ? '<small>' + s._suf + '</small>' : '');
        if (s._b._t !== txt) { s._b.innerHTML = txt; s._b._t = txt; }
      });
      idx.textContent = '0' + Math.min(nN, Math.floor(u) + 1) + ' / 0' + nN;
    });
  }

  /* ---------- 05 · Clienti ---------- */
  var rowsBox = $('[data-rows]');
  if (rowsBox) {
    var NAMES = [
      ['Fendi', 'Dior', 'Palazzo Chigi', 'ENEL', 'SAP', 'PwC', 'Porsche', 'citizenM', 'Cassa Depositi e Prestiti'],
      ['ADR Fiumicino', 'World Food Programme', 'LUISS', 'INAIL', 'Edison', 'Enav', 'Siae', 'Angelini Pharma', 'Alitalia'],
      ['MAXXI', 'IBL Banca', 'GESAC Napoli', 'ESA Engineering', 'Clinica Pascali', 'ALD Automotive', 'Roma Servizi per la Mobilità', 'WAC Milano', 'ADR Ciampino']
    ];
    rowsBox.innerHTML = NAMES.map(function (row, ri) {
      var one = row.map(function (n, i) { return '<span' + ((i + ri) % 4 === 3 ? ' class="o"' : '') + '>' + esc(n) + '</span>'; }).join('');
      return '<div class="crow" data-dir="' + (ri % 2 ? 1 : -1) + '">' + one + one + '</div>';
    }).join('');
    var crows = $$('.crow', rowsBox);
    scene($('.v-cli'), function () {
      var r = rowsBox.getBoundingClientRect(), base = VH - r.top;
      crows.forEach(function (c) {
        var dir = +c.getAttribute('data-dir'), w = c.scrollWidth / 2;
        var x = dir < 0 ? -base * 0.45 : -w * 0.6 + base * 0.45;
        c.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      });
    });
  }

  /* ---------- 06 · Storie: carte impilate ---------- */
  var cardsBox = $('[data-cards]');
  if (cardsBox) {
    cardsBox.innerHTML = X.projects.map(function (p) {
      return '<div class="card"><a href="progetto.html?id=' + p.id + '" data-cursor="Apri"><img loading="lazy" src="' + p.img + '" alt="' + esc(p.name + ' ' + p.sub) + '">' +
        '<div class="ct"><span class="n">' + p.n + '<small style="font-size:.4em;opacity:.6"> / 0' + X.projects.length + '</small></span><span>' + esc(p.sector) + ' · ' + esc(p.place) + (p.year ? ' · ' + p.year : '') + '</span></div>' +
        '<div class="cb"><h3>' + esc(p.name) + ' <span class="it">' + esc(p.sub) + '</span></h3><div class="meta"><p>' + esc(p.lead) + '</p><div class="chips"><span>' + esc(p.role) + '</span></div><span class="open">Apri il progetto <span aria-hidden="true">→</span></span></div></div></a></div>';
    }).join('');
    var cards = $$('.card', cardsBox);
    scene($('.v-stack'), function () {
      cards.forEach(function (c, i) {
        var a = c.firstChild, rt = c.getBoundingClientRect().top, n = cards[i + 1];
        var q = n ? clamp(1 - n.getBoundingClientRect().top / VH, 0, 1) : 0;
        a.style.setProperty('--s', (1 - q * 0.07).toFixed(4));
        a.style.setProperty('--d', q.toFixed(3));
        a.style.setProperty('--e', clamp(1 - rt / VH, 0, 1).toFixed(3));
      });
    });
  }

  /* ---------- Video XO Company che si apre ---------- */
  var band = $('.v-band');
  scene(band, function (p, el) {
    var r = el.getBoundingClientRect();
    el.style.setProperty('--p', eout(clamp((VH - r.top) / (VH * 0.95), 0, 1)).toFixed(4));
  });

  /* ---------- Indice dei capitoli ---------- */
  var chap = $('.chapters'), links = $$('a', chap), targets = links.map(function (a) { return D.getElementById(a.getAttribute('data-ch')); });

  /* ---------- Ciclo ---------- */
  (function loop() {
    scenes.forEach(function (s) {
      if (!near(s.el) && s.last !== -1) return;
      var p = prog(s.el);
      s.fn(p, s.el); s.last = p;
    });
    var mid = VH * 0.5, act = -1;
    targets.forEach(function (t, i) { if (!t) return; var r = t.getBoundingClientRect(); if (r.top <= mid && r.bottom >= mid) act = i; });
    // l'indice resta visibile solo nei capitoli 01–04, dove il lato destro è libero
    chap.classList.toggle('is-on', act > -1 && act <= 3 && !(act === 2 && city && city._busy));
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === act); });
    requestAnimationFrame(loop);
  })();
})();
