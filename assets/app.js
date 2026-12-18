/* XOffice — interazioni comuni: cornice (menu, footer, carrello), cursore, transizioni, reveal, scroll. */
(function () {
  var D = document, W = window, X = W.XO, html = D.documentElement;
  html.classList.remove('no-js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var page = D.body.getAttribute('data-page') || '';
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var eur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2 });
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  X.eur = function (n) { return eur.format(n); };

  /* ---------- Logo ---------- */
  var LOGO = '<path d="M137.2,78.09v21.83c0,.42.65,2.11.88,2.6,2.56,5.43,10.86,5.83,14.25,1,.23-.32,1.22-2.31,1.22-2.53v-22.9h34.58v29.61c-.85,14.8-12.63,27.03-27.47,28.52-9.86-.48-20.26.61-30.05,0-14.47-.89-26.38-13.14-27.46-27.47v-30.66s34.04,0,34.04,0Z"/><path d="M89.75,135.67h-34.05v-21.02c0-7.34-10.12-10.37-14.7-5.05-.6.69-1.92,3.15-1.92,3.98v22.1H5.3l-.17-29.28c.27-14.61,12.45-27.63,27.1-28.58,10.03-.65,20.75.52,30.85,0,12.1.34,26.66,13.94,26.66,26.12v31.74Z"/><path d="M103.15,70.32v-29.32c1.22-14.05,12.95-26.28,27.2-27.2,10.09-.65,20.91.49,31.08.05,14.37,1.78,25.83,13.79,26.72,28.21v28.27h-34.19s-.4-.37-.4-.4v-20.89c0-.25-.99-2.16-1.23-2.52-3.27-4.94-11.81-4.48-14.25.98-.2.46-.88,2.52-.88,2.87v19.95h-34.05Z"/><path d="M38.81,13.81v21.56c0,1.2,1.43,4.02,2.31,4.93,3.5,3.6,10.87,2.88,13.3-1.66.23-.43,1.02-2.4,1.02-2.73V13.81h34.05v32c0,.65-.7,3.08-.94,3.88-3.33,11.4-13.83,19.09-25.47,20.35-17.97-1.32-38.71,5.15-51.86-10.58-2.4-2.87-6.17-10.23-6.17-13.92V13.81h33.78Z"/><path d="M404.48,102.19v4.15c0,3.35,2.9,9.5,4.98,12.16,10.05,12.85,25.72,7.87,39.86,8.92,4.55.97,5.01,6.6.74,8.38-16.4-.13-33.07,3.25-45.45-10.05-10.48-11.26-8.63-24.94-8.43-39.25.55-39.03,53.81-44.25,63.59-9.17,1.4,5.01,1.95,16.34,1.25,21.47-.15,1.09-1.32,3.37-2.52,3.37h-54.02ZM452.47,93.89v-10.31c0-2.19-1.82-6.87-2.9-8.88-8.03-14.9-28.94-16.72-39.71-3.7-2.27,2.75-5.37,9.31-5.37,12.85v10.04h47.99Z"/><path d="M268.03,133.4c-.16.8-1.51,2.2-2.31,2.52-3.21,1.28-6.17-.74-6.27-4.13l-.02-92.67c.65-11.32,8.18-20.85,18.99-24.15,8.14-2.49,18.22-.52,26.72-1.13,4.3,1.66,4.73,7,.22,8.76-11.74.95-25.27-3.3-33.54,7.47-1.43,1.86-3.8,6.78-3.8,9.06v22.9h29.36c.08,0,1.18.66,1.35.8,1.72,1.45,2.01,4.21.63,5.99-.26.34-1.72,1.51-1.97,1.51h-29.36v63.07Z"/><path d="M212,62.02h29.36c.35,0,2.17,1.79,2.34,2.21.46,1.12.37,3.34-.33,4.35-.29.41-1.89,1.74-2.28,1.74h-29.09v62.54c0,.11-.55,1.25-.68,1.46-2.11,3.24-7.57,2.34-7.9-1.73V37.5c1.09-9.43,6.96-17.52,15.64-21.33,9.3-4.08,19.64-1.77,29.54-2.37,4.27.51,4.66,7.37.74,8.79-11.89.95-26.09-3.43-34.08,8.01-1.04,1.5-3.27,6.01-3.27,7.72v23.7Z"/><path d="M370.11,53.8c3.94-.29,10.26-.44,14.14-.09,5.75.51,5.19,7.92,1.04,8.56-4.32.67-10.41-.32-15.01,0-10.79.77-20.77,9.93-21.81,20.8-.53,5.5-.65,20.15.32,25.33,1.99,10.73,11.75,18.81,22.62,19.13,3.27.1,12.71-.95,15.09.51,3.13,1.93,2.44,7-1.21,7.87-6.94-.27-14.27.79-21.03-.92-13.15-3.33-23.48-15.27-24.4-28.92-.49-7.33-.69-22.25,1.28-29.01,3.8-13.05,15.39-22.29,28.97-23.28Z"/><path d="M318.89,54.05c3.14-.64,5.46.84,5.71,4.08v74.2c-.49,4.5-6.53,5.47-8.33,1.35-.6-25.39-.08-50.91-.26-76.35.12-1.39,1.53-3,2.88-3.28Z"/><path d="M484.85,118.33c12.05-1.77,13.76,15.99,2.85,17.31-12.03,1.46-13.47-15.75-2.85-17.31ZM484.84,120.2c-7.22,1.23-7,12.61.23,13.57,11.03,1.47,10.64-15.42-.23-13.57Z"/><path d="M319.16,29.94c4.63-.96,7.32,4.64,3.69,7.44-3.13,2.41-7.4-.38-6.82-4.13.2-1.29,1.86-3.04,3.13-3.3Z"/><path d="M483.3,122.28c1.98-.28,6.03-.68,6.42,2.03.34,2.34-1.67,2.76-1.6,2.92.12.27.76.63,1.01,1.13.22.43.89,2.99.87,3.42-2.89.95-1.92-1.52-2.84-3.06-.4-.67-1.84-1.42-1.99-.43-.27,1.77,1.01,4.12-1.87,3.62v-9.64ZM485.18,126.57c3.55.3,3.52-3.32,0-2.95v2.95Z"/>';
  var sprite = D.createElement('div');
  sprite.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="logo" viewBox="0 0 500 150">' + LOGO + '</symbol></svg>';
  D.body.prepend(sprite.firstChild);
  var logo = function (h) { return '<svg viewBox="0 0 500 150" style="height:' + (h || 22) + 'px;width:auto" aria-hidden="true"><use href="#logo"/></svg>'; };

  /* ---------- Cornice: menu ---------- */
  var NAV = [['index.html', 'Home', 'home'], ['about.html', 'About', 'about'], ['progetti.html', 'Progetti', 'progetti'], ['store.html', 'Store', 'store'], ['contatti.html', 'Contatti', 'contatti']];
  if (X.careers) NAV.splice(4, 0, ['lavora-con-noi.html', 'Lavora con noi', 'careers']);
  var SHEET = NAV;
  var activeKey = { progetto: 'progetti', prodotto: 'store', carrello: 'store', checkout: 'store', ordine: 'store', spedizioni: 'store', resi: 'store' }[page] || page;
  var hdr = D.createElement('header');
  hdr.className = 'nav';
  hdr.innerHTML =
    '<a class="brand" href="index.html" aria-label="XOffice, home">' + logo() + '</a>' +
    '<nav class="links" aria-label="Menu principale"><span class="blob"></span>' +
    NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === activeKey ? ' class="is-active" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
    '<div class="nav-r"><a class="pill pill--ink" href="contatti.html" data-mag>Parla con un esperto <span class="ar">→</span></a>' +
    '<button class="cart-btn is-empty" type="button" data-open-cart aria-label="Apri il carrello">Carrello <b data-cart-count>0</b></button>' +
    '<button class="burger" type="button" aria-expanded="false" aria-controls="sheet">Menu</button></div>';
  D.body.prepend(hdr);

  var sheet = D.createElement('div');
  sheet.className = 'sheet'; sheet.id = 'sheet'; sheet.setAttribute('aria-hidden', 'true');
  sheet.innerHTML = '<div class="top">' + logo() + '<button type="button">Chiudi</button></div><ol>' +
    SHEET.map(function (n, i) { return '<li style="transition-delay:' + (0.15 + i * 0.06) + 's"><a href="' + n[0] + '">' + n[1] + '</a></li>'; }).join('') +
    '</ol><p class="foot">+39 06 5078 0120 · info@xoffice.it · Via Baldovinetti 101, Roma</p>';
  D.body.appendChild(sheet);
  var burger = $('.burger', hdr);
  function setSheet(v) {
    sheet.classList.toggle('is-open', v); sheet.setAttribute('aria-hidden', !v);
    burger.setAttribute('aria-expanded', v); D.body.style.overflow = v ? 'hidden' : '';
    if (v) $('button', sheet).focus();
  }
  burger.addEventListener('click', function () { setSheet(true); });
  $('button', sheet).addEventListener('click', function () { setSheet(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') { setSheet(false); setCart(false); } });

  /* pillola scura che segue la voce del menu */
  var links = $('.links', hdr), blob = $('.blob', links);
  function moveBlob(a) {
    if (!a) { blob.style.opacity = 0; return; }
    blob.style.left = a.offsetLeft + 'px'; blob.style.width = a.offsetWidth + 'px'; blob.style.opacity = 1;
  }
  var cur0 = $('.is-active', links);
  requestAnimationFrame(function () { moveBlob(cur0); });
  $$('a', links).forEach(function (a) {
    a.addEventListener('mouseenter', function () { $$('a', links).forEach(function (x) { x.classList.toggle('is-active', x === a); }); moveBlob(a); });
  });
  links.addEventListener('mouseleave', function () { $$('a', links).forEach(function (x) { x.classList.toggle('is-active', x === cur0); }); moveBlob(cur0); });
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { moveBlob(cur0); });

  /* nasconde il menu quando si scende, lo mostra quando si risale */
  var lastY = scrollY;
  addEventListener('scroll', function () {
    var y = scrollY;
    hdr.classList.toggle('is-hidden', y > lastY && y > 400 && !sheet.classList.contains('is-open'));
    lastY = y;
  }, { passive: true });

  /* ---------- Footer ---------- */
  var ft = D.createElement('footer');
  ft.className = 'ft';
  ft.innerHTML = '<div class="wrap"><div class="cols">' +
    '<div>' + logo(30) + '<p class="muted" style="margin-top:14px;max-width:32ch">Design, arredo ufficio e soluzioni contract. Consulenza, progettazione e realizzazione dal 2007.</p></div>' +
    '<div><h4>XOffice</h4><ul><li><a href="about.html">About</a></li><li><a href="progetti.html">Progetti</a></li><li><a href="index.html#metodo">Metodo</a></li><li><a href="contatti.html">Contatti</a></li>' + (X.careers ? '<li><a href="lavora-con-noi.html">Lavora con noi</a></li>' : '') + '</ul></div>' +
    '<div><h4>Store</h4><ul><li><a href="store.html">Store</a></li><li><a href="store.html?vista=nuovi">Nuovi arrivi</a></li><li><a href="spedizioni.html">Spedizioni</a></li><li><a href="resi.html">Resi</a></li></ul></div>' +
    '<div><h4>Contatti</h4><ul><li><a href="tel:+390650780120">+39 06 5078 0120</a></li><li><a href="mailto:info@xoffice.it">info@xoffice.it</a></li><li><a href="mailto:commerciale@xoffice.it">commerciale@xoffice.it</a></li><li>Via Baldovinetti 101, 00142 Roma</li></ul></div>' +
    '</div><div class="certs"><div class="ct"><b>Certificazioni</b><span>ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, parità di genere UNI/PdR 125:2022 e marchio Impresa Rosa Regione Lazio. Clicca su un marchio per aprire la certificazione.</span></div><div class="cert-map"><img loading="lazy" src="img/certificazioni-2026.png" alt="Certificazioni ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, parità di genere UNI/PdR 125:2022 e marchio Impresa Rosa Regione Lazio"><button type="button" data-cert="0" data-cursor="Apri" aria-label="Apri la certificazione ISO 9001:2015"></button><button type="button" data-cert="1" data-cursor="Apri" aria-label="Apri la certificazione ISO 14001:2015"></button><button type="button" data-cert="2" data-cursor="Apri" aria-label="Apri la certificazione ISO 45001:2018"></button><button type="button" data-cert="3" data-cursor="Apri" aria-label="Apri la certificazione parità di genere UNI/PdR 125:2022"></button><button type="button" data-cert="4" data-cursor="Apri" aria-label="Apri il marchio Impresa Rosa Regione Lazio"></button></div></div>' +
    '<p class="giant" aria-hidden="true">' + 'XOFFICE.'.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</p>' +
    '<div class="legal"><p class="co-data">© 2026 X&nbsp;Office&nbsp;S.r.l. · Via A. Baldovinetti 101, 00142 Roma · P.IVA&nbsp;IT10183221000 · C.F.&nbsp;10183221000 · REA&nbsp;RM&#8209;1215337 · Capitale sociale&nbsp;€&nbsp;50.000 · PEC&nbsp;<a href="mailto:xoffice@legalmail.it">xoffice@legalmail.it</a></p><nav aria-label="Note legali"><a href="parita-di-genere.html">Politica parità di genere</a><a href="termini.html">Termini e condizioni</a><a href="privacy.html">Privacy Policy</a><a href="cookie.html">Cookie Policy</a><a href="#" class="iubenda-cs-preferences-link">Le tue preferenze relative alla privacy</a><a href="#" class="iubenda-cs-uspr-link">Notice at Collection</a></nav></div></div>';
  D.body.appendChild(ft);

  /* ---------- Carrello ---------- */
  var KEY = 'xo-cart';
  function clean(c) { return (Array.isArray(c) ? c : []).filter(function (i) { return i && Number.isInteger(i.q) && i.q > 0; }).map(function (i) { return { id: i.id, q: Math.min(i.q, X.shop.maxQty) }; }); }
  function load() { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return clean(W.__cart); } }
  function save(c) { W.__cart = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} render(); }
  function prod(id) { return X.products.filter(function (p) { return p.id === id; })[0]; }
  X.cart = {
    items: function () { return load().filter(function (i) { return prod(i.id); }); },
    add: function (id, q) { var c = load(), f = c.filter(function (i) { return i.id === id; })[0]; if (f) f.q = Math.min(f.q + q, X.shop.maxQty); else c.push({ id: id, q: Math.min(q, X.shop.maxQty) }); save(c); },
    set: function (id, q) { var c = load().map(function (i) { if (i.id === id) i.q = Math.min(q, X.shop.maxQty); return i; }).filter(function (i) { return i.q > 0; }); save(c); },
    total: function () { return X.cart.items().reduce(function (s, i) { return s + prod(i.id).price * i.q; }, 0); },
    count: function () { return X.cart.items().reduce(function (s, i) { return s + i.q; }, 0); },
    shipping: function (t) { return t === 0 || t >= X.shop.freeShippingFrom ? 0 : X.shop.shippingFlat; },
    clear: function () { save([]); }
  };
  var drawer = D.createElement('div');
  drawer.className = 'drawer'; drawer.setAttribute('aria-hidden', 'true');
  drawer.innerHTML = '<div class="bg" data-close></div><aside role="dialog" aria-modal="true" aria-label="Carrello"><header><h2 class="cond">Carrello</h2><button type="button" data-close>Chiudi</button></header><div class="items"></div><footer></footer></aside>';
  D.body.appendChild(drawer);
  function setCart(v) { drawer.classList.toggle('is-open', v); drawer.setAttribute('aria-hidden', !v); D.body.style.overflow = v ? 'hidden' : ''; if (v) $('[data-close]:not(.bg)', drawer).focus(); }
  $$('[data-close]', drawer).forEach(function (b) { b.addEventListener('click', function () { setCart(false); }); });
  D.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open-cart]'); if (o) { e.preventDefault(); setCart(true); }
    var q = e.target.closest('[data-q]');
    if (q) { var id = q.getAttribute('data-id'), it = X.cart.items().filter(function (i) { return i.id === id; })[0]; if (it) X.cart.set(id, it.q + (+q.getAttribute('data-q'))); }
    var rm = e.target.closest('[data-rm]'); if (rm) X.cart.set(rm.getAttribute('data-rm'), 0);
  });
  function lines() {
    return X.cart.items().map(function (i) {
      var p = prod(i.id);
      return '<div class="ci"><img src="' + p.imgs[0] + '" alt=""><div><h4>' + esc(p.name) + '</h4><small>' + esc(p.brand) + ' · ' + esc(p.size) + '</small>' +
        '<div class="qty"><button type="button" data-q="-1" data-id="' + p.id + '" aria-label="Togli uno">−</button><output>' + i.q + '</output><button type="button" data-q="1" data-id="' + p.id + '" aria-label="Aggiungi uno">+</button></div></div>' +
        '<div class="p">' + X.eur(p.price * i.q) + '<button type="button" class="rm" data-rm="' + p.id + '">Rimuovi</button></div></div>';
    }).join('');
  }
  X.cart.lines = lines;
  function render() {
    var n = X.cart.count(), t = X.cart.total();
    $$('.cart-btn').forEach(function (cb) { var was = cb.classList.contains('is-empty'); cb.classList.toggle('is-empty', n === 0); if (was && n > 0) { cb.classList.remove('is-new'); void cb.offsetWidth; cb.classList.add('is-new'); } });
    $$('[data-cart-count]').forEach(function (b) { if (b.textContent !== String(n)) { b.textContent = n; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
    $('.items', drawer).innerHTML = n ? lines() : '<div class="empty"><p>Il carrello è vuoto.</p><a class="pill pill--ink" href="store.html">Vai allo store <span class="ar">→</span></a></div>';
    $('footer', drawer).innerHTML = n ? '<div class="tot"><span>Subtotale</span><b>' + X.eur(t) + '</b></div><p class="note" style="opacity:1;color:var(--smoke)">' + (t >= 195 ? 'Spedizione gratuita in Italia.' : 'Spedizione in Italia: € 15,00. Gratuita da € 195,00.') + '</p><a class="pill pill--ink" style="justify-content:center" href="checkout.html">Procedi al checkout <span class="ar">→</span></a><a class="pill pill--ghost" style="justify-content:center" href="carrello.html">Vedi il carrello</a>' : '';
    D.dispatchEvent(new Event('cart:change'));
  }
  render();
  var toast = D.createElement('div'); toast.className = 'toast'; toast.setAttribute('role', 'status'); D.body.appendChild(toast);
  var tt;
  X.toast = function (h) { toast.innerHTML = h; toast.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('is-on'); }, 3200); };
  X.addToCart = function (id, q, fromEl) {
    var p = prod(id); X.cart.add(id, q || 1);
    var target = $('.cart-btn b');
    if (fromEl && target && !reduce) {
      var a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
      var im = D.createElement('img'); im.className = 'fly'; im.src = p.imgs[0]; im.alt = '';
      im.style.left = (a.left + a.width / 2 - 35) + 'px'; im.style.top = (a.top + a.height / 2 - 35) + 'px';
      D.body.appendChild(im);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        im.style.transform = 'translate(' + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,' + (b.top + b.height / 2 - a.top - a.height / 2) + 'px) scale(.2)'; im.style.opacity = '.3';
      }); });
      setTimeout(function () { im.remove(); }, 850);
    }
    X.toast(esc(p.name) + ' aggiunto al carrello <a href="#" data-open-cart>Apri</a>');
  };

  /* ---------- Cursore ---------- */
  if (fine && !reduce) {
    html.classList.add('has-cur');
    var ring = D.createElement('div'), dot = D.createElement('div');
    ring.className = 'cur'; ring.innerHTML = '<span></span>'; dot.className = 'cur-dot';
    D.body.append(ring, dot);
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, label = $('span', ring);
    addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    var snap = null, sw = 38, sh = 38, cw = 38, ch = 38;
    var SNAP = '.pill, .brand, .links a, .burger, .cart-btn, .play, .filters button, .nav-steps .pill';
    function unsnap() { snap = null; ring.classList.remove('is-snap'); ring.style.width = ring.style.height = ring.style.margin = ring.style.borderRadius = ''; }
    (function loop() {
      var tx = mx, ty = my;
      if (snap) {
        if (!snap.isConnected) unsnap();
        else {
          var r = snap.getBoundingClientRect(), cs = getComputedStyle(snap);
          tx = r.left + r.width / 2 + (mx - (r.left + r.width / 2)) * 0.12;
          ty = r.top + r.height / 2 + (my - (r.top + r.height / 2)) * 0.12;
          sw = r.width + 12; sh = r.height + 12;
          cw += (sw - cw) * 0.25; ch += (sh - ch) * 0.25;
          ring.style.width = cw + 'px'; ring.style.height = ch + 'px'; ring.style.margin = (-ch / 2) + 'px 0 0 ' + (-cw / 2) + 'px';
          var br = parseFloat(cs.borderTopLeftRadius) || 0; ring.style.borderRadius = (br ? br + 6 : 10) + 'px';
        }
      } else { cw = ch = 38; }
      rx += (tx - rx) * 0.3; ry += (ty - ry) * 0.3;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      requestAnimationFrame(loop);
    })();
    D.addEventListener('mouseover', function (e) {
      var t = e.target;
      if (t.closest('#iubenda-cs-banner,#iubenda-iframe,.iubenda-cs-container')) { ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); return; }
      var lab = t.closest('[data-cursor]');
      ring.classList.remove('is-link', 'is-label', 'is-text', 'is-small', 'is-hidden');
      var sn = t.closest(SNAP);
      if (sn && !sn.closest('[data-cursor]')) { if (snap !== sn) { snap = sn; ring.classList.add('is-snap'); } dot.classList.add('is-hidden'); return; }
      if (snap) unsnap();
      if (lab) { label.textContent = lab.getAttribute('data-cursor'); ring.classList.add('is-label'); dot.classList.add('is-hidden'); return; }
      dot.classList.remove('is-hidden');
      var chooser = t.closest('.seg label, .consent, .roles label, .lv label, .qopts label, input[type=radio], input[type=checkbox], select');
      if (chooser) { ring.classList.add('is-link'); return; }
      if (t.closest('input,textarea')) { ring.classList.add('is-text'); return; }
      var l = t.closest('a,button,label,summary,[role=button]');
      if (l) {
        var small = l.closest('.ft,.legal,.legaltxt,.doc,.crumb,.callout,.info,.consent,p,li,td,.tl,.acc,.cats') && !l.classList.contains('pill');
        if (small) { ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); } else { ring.classList.remove('is-hidden'); ring.classList.add('is-link'); }
      } else ring.classList.remove('is-hidden');
    });
    D.addEventListener('mouseleave', function () { ring.classList.add('is-hidden'); dot.classList.add('is-hidden'); });
    D.addEventListener('mouseenter', function () { ring.classList.remove('is-hidden'); dot.classList.remove('is-hidden'); });
    D.addEventListener('mousedown', function () { ring.style.scale = '.8'; });
    D.addEventListener('mouseup', function () { ring.style.scale = ''; });

    /* bottoni magnetici */
    D.addEventListener('mousemove', function (e) {
      $$('[data-mag]').forEach(function (m) {
        var r = m.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy);
        var cl = function (v) { return Math.max(-2, Math.min(2, v)); };
        if (d < Math.max(r.width * 0.5, 50)) { m.style.transform = 'translate(' + cl(dx * 0.03) + 'px,' + cl(dy * 0.03) + 'px)'; m.style.transition = 'transform .4s'; }
        else if (m.style.transform) { m.style.transform = ''; m.style.transition = 'transform .6s cubic-bezier(.2,.7,.1,1)'; }
      });
    }, { passive: true });
  }

  /* ---------- Transizione di pagina ---------- */
  var curtain = D.createElement('div');
  curtain.className = 'curtain'; curtain.setAttribute('aria-hidden', 'true'); curtain.innerHTML = logo(60);
  D.body.appendChild(curtain);
  var prog = D.createElement('div'); prog.className = 'progress'; D.body.appendChild(prog);
  var first = !sessionStorageGet('xo-v');
  function sessionStorageGet(k) { try { var v = sessionStorage.getItem(k); sessionStorage.setItem(k, '1'); return v; } catch (e) { return '1'; } }
  if (reduce) curtain.remove();
  else {
    if (first) curtain.classList.add('is-loading');
    setTimeout(function () { curtain.classList.add('is-out'); }, first ? 900 : 60);
    D.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      var href = a.getAttribute('href') || '';
      if (!/\.html(\?|#|$)/.test(href) || /^https?:/.test(href)) return;
      if (href.split('#')[0] === location.pathname.split('/').pop() && href.indexOf('#') > -1) return;
      e.preventDefault();
      curtain.classList.remove('is-out', 'is-loading'); curtain.classList.add('is-start');
      void curtain.offsetWidth;
      curtain.classList.remove('is-start'); curtain.classList.add('is-in');
      setTimeout(function () { location.href = href; }, 620);
    });
    addEventListener('pageshow', function (e) { if (e.persisted) { curtain.classList.remove('is-in'); curtain.classList.add('is-out'); } });
  }

  /* ---------- Testi a parole ---------- */
  function split(el) {
    var walk = function (node) {
      $$(':scope > *', node).forEach(walk);
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType !== 3 || !n.textContent.trim()) return;
        var frag = D.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(D.createTextNode(' ')); return; }
          var s = D.createElement('span'); s.className = 'w'; s.innerHTML = '<i>' + esc(w) + '</i>'; frag.appendChild(s);
        });
        n.replaceWith(frag);
      });
    };
    walk(el);
    $$('.w > i', el).forEach(function (i, k) { i.style.transitionDelay = (k * 0.045) + 's'; });
  }
  X.reveal = function (root) {
    $$('[data-split]', root).forEach(function (el) { if (!el.__s) { el.__s = 1; el.classList.add('split'); split(el); } });
    if (!('IntersectionObserver' in W) || reduce) { $$('.rv,.clip,.split', root).forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv,.clip,.split', root).forEach(function (e) { if (!e.classList.contains('is-in')) io.observe(e); });
  };

  /* ---------- Contatori ---------- */
  function counters() {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var el = en.target, to = +el.getAttribute('data-count'), pre = el.getAttribute('data-pre') || '', t0 = performance.now(), dur = 1600;
        if (reduce) { el.textContent = pre + to; return; }
        (function f(t) { var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + Math.round(to * e); if (p < 1) requestAnimationFrame(f); })(t0);
      });
    }, { threshold: .5 });
    $$('[data-count]').forEach(function (e) { io.observe(e); });
  }

  /* ---------- Scroll: parallasse, strisce, fasi orizzontali, barra ---------- */
  var tracks = $$('.track'), vel = 0, lastS = scrollY, off = tracks.map(function () { return 0; });
  /* Sezione orizzontale: bloccata su desktop (mouse/touchpad, Mac e Windows), impilata su telefono e tablet touch */
  var hsMq = [matchMedia('(max-width:700px)'), matchMedia('(max-width:900px) and (pointer:coarse)')];
  function hsOff() { return reduce || hsMq[0].matches || hsMq[1].matches; }
  function hsSync() { D.documentElement.classList.toggle('hs-off', hsOff()); $$('.hs').forEach(function (h) { h._max = null; }); }
  hsSync(); addEventListener('resize', hsSync); addEventListener('load', hsSync);
  if (D.fonts) D.fonts.ready.then(hsSync); /* i font cambiano le larghezze */
  function frame() {
    var y = scrollY, dy = y - lastS; lastS = y;
    vel += (dy - vel) * 0.1;
    var h = D.documentElement.scrollHeight - innerHeight;
    prog.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (!reduce) {
      tracks.forEach(function (t, i) {
        var dir = t.getAttribute('data-dir') === 'r' ? -1 : 1, w = t.scrollWidth / 2;
        off[i] -= (0.6 + Math.min(Math.abs(vel) * 0.25, 14)) * dir;
        if (off[i] <= -w) off[i] += w; if (off[i] > 0) off[i] -= w;
        t.style.transform = 'translateX(' + off[i] + 'px)';
      });
      $$('[data-par]').forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        var k = parseFloat(el.getAttribute('data-par')) || 0.15;
        el.style.transform = 'translate3d(0,' + ((r.top + r.height / 2 - innerHeight / 2) * -k) + 'px,0)';
      });
    }
    $$('.hs').forEach(function (hs) {
      var rail = $('.rail', hs), bar = $('.bar i', hs);
      if (hsOff()) { rail.style.transform = ''; hs._x = 0; return; }
      if (hs._max == null || hs._w !== innerWidth) {
        var last = rail.lastElementChild;
        hs._max = Math.max(0, last.offsetLeft + last.offsetWidth - (rail.clientWidth - parseFloat(getComputedStyle(rail).paddingLeft)));
        hs._w = innerWidth;
      }
      var r = hs.getBoundingClientRect(), tot = Math.max(1, hs.offsetHeight - innerHeight);
      var p = Math.min(1, Math.max(0, -r.top / tot)), target = -p * hs._max;
      // Ammorbidisce gli scatti della rotellina (Windows): segue lo scroll senza saltare
      var x = hs._x == null || reduce ? target : hs._x + (target - hs._x) * 0.22;
      if (Math.abs(target - x) < 0.5) x = target;
      hs._x = x;
      rail.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      if (bar) bar.style.width = (p * 100) + '%';
    });
    requestAnimationFrame(frame);
  }

  /* ---------- Componenti ---------- */
  X.partnersHTML = function () {
    var one = X.partners.map(function (p) { return '<img loading="lazy" src="' + X.logoSrc(p[0]) + '" alt="' + p[1] + '">'; }).join('');
    return one + one.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
  };
  X.productCard = function (p) {
    return '<a class="pcard rv" href="prodotto.html?id=' + p.id + '" data-cursor="Scopri"><div class="im"><img loading="lazy" src="' + p.imgs[0] + '" alt="' + esc(p.name) + '"><img loading="lazy" src="' + p.imgs[1] + '" alt="">' +
      (p.isNew ? '<span class="badge">Nuovo</span>' : '') +
      '<div class="quick"><button class="pill pill--ink" type="button" data-add="' + p.id + '">Aggiungi al carrello +</button></div></div>' +
      '<div class="meta"><div><h3>' + esc(p.name) + '</h3><p class="b">' + esc(p.brand) + ' · ' + esc(p.designer) + '</p></div><span class="pr">' + X.eur(p.price) + '</span></div></a>';
  };
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); X.addToCart(b.getAttribute('data-add'), 1, b);
  }, true);

  /* lista progetti con anteprima che segue il cursore */
  X.floatList = function (list) {
    if (!list || !fine) return;
    var fl = D.createElement('div'); fl.className = 'float'; fl.innerHTML = '<div class="in"></div>'; D.body.appendChild(fl);
    var inn = $('.in', fl), imgs = {}, fx = 0, fy = 0, tx = 0, ty = 0, on = false;
    $$('[data-img]', list).forEach(function (row) {
      var src = row.getAttribute('data-img');
      if (!imgs[src]) { var im = D.createElement('img'); im.src = src; im.alt = ''; inn.appendChild(im); imgs[src] = im; }
      row.addEventListener('mouseenter', function () { on = true; fl.classList.add('is-on'); Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle('is-on', k === src); }); });
    });
    list.addEventListener('mouseleave', function () { on = false; fl.classList.remove('is-on'); });
    addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function loop() {
      fx += (tx - fx) * 0.12; fy += (ty - fy) * 0.12;
      var w = fl.offsetWidth, h = fl.offsetHeight;
      fl.style.left = Math.min(innerWidth - w - 16, fx + 40) + 'px'; fl.style.top = Math.max(16, Math.min(innerHeight - h - 16, fy - h / 2)) + 'px';
      inn.style.transform = 'rotate(' + Math.max(-8, Math.min(8, (tx - fx) * 0.04)) + 'deg)';
      requestAnimationFrame(loop);
    })();
  };

  /* certificazioni */
  var CERTS = [
    { k: 'ISO 9001:2015', t: 'Qualità', d: 'Sistema di gestione per la qualità: processi documentati e miglioramento continuo, dal brief alla consegna.', file: '' },
    { k: 'ISO 14001:2015', t: 'Ambiente', d: 'Sistema di gestione ambientale: controllo e riduzione dell\u2019impatto delle attività sull\u2019ambiente.', file: '' },
    { k: 'ISO 45001:2018', t: 'Salute e sicurezza', d: 'Sistema di gestione per la salute e la sicurezza nei luoghi di lavoro (lo standard che sostituisce OHSAS 18001).', file: '' },
    { k: 'UNI/PdR 125:2022', t: 'Parità di genere', d: 'Sistema di gestione per la parità di genere. Certificato n. 4200_26_PDG del 03/09/2026, emesso da Amtivo Italia S.r.l.', file: '', page: 'parita-di-genere.html' },
    { k: 'Impresa Rosa', t: 'Regione Lazio', d: 'Marchio “Impresa Rosa” della Regione Lazio, legato al progetto “XOFFICE IMPRESA ROSA 2025” e alla certificazione sulla parità di genere.', file: '', page: 'parita-di-genere.html' }
  ];
  X.certs = CERTS;

  /* Metadati delle pagine che dipendono da ?id= (prodotto e progetto); per le altre li aggiunge scripts/seo.mjs. */
  var SITE = 'https://www.xoffice.it/';
  X.seo = function (o) {
    var url = SITE + o.path, image = new URL(o.image, SITE).href;
    function head(tag, key, name, attr, value) {
      var el = $(tag + '[' + key + '="' + name + '"]', D.head);
      if (!el) { el = D.createElement(tag); el.setAttribute(key, name); D.head.appendChild(el); }
      el.setAttribute(attr, value);
    }
    D.title = o.title;
    head('link', 'rel', 'canonical', 'href', url);
    head('meta', 'name', 'description', 'content', o.description);
    head('meta', 'property', 'og:title', 'content', o.title);
    head('meta', 'property', 'og:description', 'content', o.description);
    head('meta', 'property', 'og:url', 'content', url);
    head('meta', 'property', 'og:image', 'content', image);
    if (o.data) {
      var s = D.createElement('script'); s.type = 'application/ld+json';
      s.textContent = JSON.stringify(Object.assign({ '@context': 'https://schema.org', url: url }, o.data));
      D.head.appendChild(s);
    }
  };
  var cm = D.createElement('div'); cm.className = 'cm'; cm.setAttribute('role', 'dialog'); cm.setAttribute('aria-modal', 'true'); cm.setAttribute('aria-label', 'Certificazioni');
  cm.innerHTML = '<div class="in"><div class="top"><span class="tag">Certificazioni XOffice</span><button type="button" data-cx>Chiudi</button></div><div class="tabs">' + CERTS.map(function (c, i) { return '<button type="button" data-ct="' + i + '">' + c.k + '</button>'; }).join('') + '</div><div data-cb></div></div>';
  D.body.appendChild(cm);
  function showCert(i) {
    var c = CERTS[i];
    $$('[data-ct]', cm).forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    $('[data-cb]', cm).innerHTML = '<h3>' + c.k + ' <span class="it">' + c.t + '</span></h3><p class="muted">' + c.d + '</p><dl><div><dt>Intestatario</dt><dd>X Office S.r.l.</dd></div><div><dt>Sede</dt><dd>Via A. Baldovinetti 101, 00142 Roma</dd></div><div><dt>Norma</dt><dd>' + c.k + '</dd></div></dl><div class="acts">' +
      (c.file ? '<a class="pill pill--ink" href="' + c.file + '" target="_blank" rel="noopener">Apri il certificato (PDF) <span class="ar">↗</span></a>' : '<a class="pill pill--ink" href="mailto:info@xoffice.it?subject=' + encodeURIComponent('Richiesta copia certificato ' + c.k) + '">Richiedi una copia <span class="ar">→</span></a>') +
      (c.page ? '<a class="pill pill--ghost" href="' + c.page + '">Leggi la politica <span class="ar">→</span></a>' : '') + '</div>';
  }
  function setCm(v) { cm.classList.toggle('is-open', v); D.body.style.overflow = v ? 'hidden' : ''; }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cert]'); if (b) { showCert(+b.getAttribute('data-cert')); setCm(true); $('[data-cx]', cm).focus(); }
    var t = e.target.closest('[data-ct]'); if (t) showCert(+t.getAttribute('data-ct'));
    if (e.target === cm || e.target.closest('[data-cx]')) setCm(false);
  });
  addEventListener('keydown', function (e) { if (e.key === 'Escape') setCm(false); });

  /* banner cookie iubenda: i colori sono scritti inline dal servizio, li riallineo allo stile del sito */
  function iubStyle() {
    var c = D.querySelector('#iubenda-cs-banner .iubenda-cs-content');
    if (!c || c.__xo) return; c.__xo = 1;
    [['background-color', '#16130F'], ['color', '#FBF9F5'], ['font-size', '14px'], ['font-family', '"Archivo", Arial, sans-serif']].forEach(function (p) { c.style.setProperty(p[0], p[1], 'important'); });
    $$('#iubenda-cs-paragraph a, #iubenda-cs-paragraph strong', c).forEach(function (a) { a.style.setProperty('color', '#FBF9F5', 'important'); });
    $$('.iubenda-cs-customize-btn', c).forEach(function (b) { b.style.setProperty('color', '#CFC6B8', 'important'); b.style.setProperty('background-color', 'transparent', 'important'); });
    $$('.iubenda-cs-reject-btn', c).forEach(function (b) { b.style.setProperty('color', '#FBF9F5', 'important'); b.style.setProperty('background-color', 'transparent', 'important'); });
    $$('.iubenda-cs-accept-btn', c).forEach(function (b) { b.style.setProperty('color', '#16130F', 'important'); b.style.setProperty('background-color', '#FBF9F5', 'important'); });
  }
  if ('MutationObserver' in W) new MutationObserver(iubStyle).observe(D.body, { childList: true, subtree: true });

  /* lightbox per le gallerie */
  X.lightbox = function (list, title) {
    var lb = D.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Galleria ' + title);
    lb.innerHTML = '<header><span>' + esc(title) + '</span><button type="button" data-x>Chiudi</button></header><div class="st" data-cursor="Avanti"><img alt=""></div><footer><button type="button" data-p>← Prec.</button><span data-c></span><button type="button" data-n>Succ. →</button></footer>';
    D.body.appendChild(lb);
    var im = $('img', lb), c = $('[data-c]', lb), i = 0, last;
    function show(k) { i = (k + list.length) % list.length; im.classList.add('out'); setTimeout(function () { im.src = list[i]; im.alt = title + ', foto ' + (i + 1); im.onload = function () { im.classList.remove('out'); }; }, 180); c.textContent = (i + 1) + ' / ' + list.length; }
    function open(k) { last = D.activeElement; lb.classList.add('is-open'); D.body.style.overflow = 'hidden'; show(k); $('[data-x]', lb).focus(); }
    function close() { lb.classList.remove('is-open'); D.body.style.overflow = ''; if (last) last.focus(); }
    $('[data-x]', lb).onclick = close; $('[data-p]', lb).onclick = function () { show(i - 1); }; $('[data-n]', lb).onclick = function () { show(i + 1); };
    $('.st', lb).onclick = function (e) { if (e.target === im) show(i + 1); else close(); };
    addEventListener('keydown', function (e) { if (!lb.classList.contains('is-open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    var sx = 0; lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    return open;
  };

  /* accordion valori */
  $$('.val').forEach(function (v) {
    $('button', v).addEventListener('click', function () {
      var o = v.getAttribute('aria-expanded') === 'true';
      $$('.val').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      v.setAttribute('aria-expanded', String(!o));
    });
  });

  /* luce che segue il mouse nel riquadro contatti */
  $$('.cta .box').forEach(function (b) {
    b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--mx', (e.clientX - r.left) + 'px'); b.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  });

  /* video in pausa/riproduzione */
  $$('[data-toggle-video]').forEach(function (btn) {
    var v = $('video', btn.closest('.frame'));
    btn.addEventListener('click', function () { if (v.paused) { v.play(); btn.textContent = 'Pausa'; } else { v.pause(); btn.textContent = 'Play'; } });
  });

  /* moduli: email precompilata verso XOffice */
  $$('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var body = $$('input,select,textarea', form).filter(function (i) { return i.name && (i.type !== 'radio' || i.checked); })
        .map(function (i) { return i.getAttribute('data-l') + ': ' + i.value; }).join('\n');
      location.href = 'mailto:info@xoffice.it?subject=' + encodeURIComponent(form.getAttribute('data-mailto')) + '&body=' + encodeURIComponent(body);
      var ok = $('.ok', form); if (ok) ok.hidden = false;
    });
  });

  W.addEventListener('DOMContentLoaded', function () {});
  /* blocco "Lavora con noi" nelle pagine (compare solo se la sezione è attiva) */
  $$('[data-careers]').forEach(function (el) {
    if (!X.careers) { el.remove(); return; }
    el.innerHTML = '<div class="wrap"><a class="jobs-teaser rv" href="lavora-con-noi.html" data-cursor="Scopri"><span class="tag">Lavora con noi</span><span class="cond jt">Portaci ciò <span class="it">che ci manca.</span></span><span class="jd">Gli anni di esperienza non sono un vincolo: conta il valore che puoi portare a XOffice e che oggi non abbiamo.</span><span class="go" aria-hidden="true">\u2192</span></a></div>';
  });
  X.start = function () {
    $$('[data-partners]').forEach(function (t) { t.innerHTML = X.partnersHTML(); });
    tracks = $$('.track'); off = tracks.map(function () { return 0; });
    X.reveal(D);
    if ('IntersectionObserver' in W) counters();
    requestAnimationFrame(frame);
  };
})();
