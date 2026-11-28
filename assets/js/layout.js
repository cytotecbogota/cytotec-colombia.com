(function () {
  // Detect active page
  var page = window.location.pathname.split("/").pop() || "index.html";
  if (page === "") page = "index.html";

  var navItems = [
    { href: "index.html", label: "Inicio" },
    { href: "products.html", label: "Productos" },
    { href: "metodo-ive.html", label: "Método IVE" },
    { href: "contact.html", label: "Contacto" },
  ];

  var navListHtml = navItems
    .map(function (item) {
      var active = page === item.href ? ' class="current"' : "";
      return (
        "<li" +
        active +
        '><a href="' +
        item.href +
        '">' +
        item.label +
        "</a></li>"
      );
    })
    .join("\n                  ");

  /* ─────────────────── HEADER ─────────────────── */
  var headerHtml =
    '\
<header class="main-header main-header--two sticky-header sticky-header--normal">\
  <div class="container-fluid">\
    <div class="main-header__inner">\
      <div class="main-header__logo logo-retina">\
        <a href="index.html">\
          <img src="assets/images/logo-dark.png" alt="Cytotec Colombia" width="164" />\
        </a>\
      </div>\
      <div class="main-header__right">\
        <div class="main-header__sidebar-btn sidebar-btn__toggler">\
          <span></span><span></span><span></span>\
        </div>\
        <nav class="main-header__nav main-menu" aria-label="Navegación principal">\
          <ul class="main-menu__list">\
            ' +
    navListHtml +
    '\
          </ul>\
        </nav>\
        <div class="mobile-nav__btn mobile-nav__toggler">\
          <span></span><span></span><span></span>\
        </div>\
        <div class="main-header__call">\
          <span class="main-header__call__icon"><i class="icon-telephone"></i></span>\
          <div class="main-header__call__content">\
            <p class="main-header__call__title">contáctanos</p>\
            <h4 class="main-header__call__number"><a href="tel:3245040176">324 504 0176</a></h4>\
          </div>\
        </div>\
        <a href="https://wa.me/+573245040176" target="_blank" rel="noopener noreferrer" class="mediox-btn main-header__btn">\
          <span>solicitar ahora</span>\
          <span class="mediox-btn__icon"><i class="icon-up-right-arrow"></i></span>\
        </a>\
      </div>\
    </div>\
  </div>\
</header>';

  /* ─────────────────── FOOTER ─────────────────── */
  var footerHtml =
    '\
<footer class="main-footer section-space-top">\
  <div class="main-footer__bg" style="background-image: url(assets/images/shapes/footer-bg.png)"></div>\
  <div class="container">\
    <div class="row gutter-y-40">\
      <div class="col-xl-4 col-lg-6 col-md-7 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="00ms">\
        <div class="footer-widget footer-widget--about">\
          <div class="footer-widget__logo logo-retina">\
            <a href="index.html"><img src="assets/images/logo-light.png" alt="Cytotec Colombia" width="164" /></a>\
          </div>\
          <p class="footer-widget__about-text">Cytotec Colombia ofrece información clara, precios transparentes y atención discreta para personas que buscan opciones de medicación abortiva en Bogotá y toda Colombia.</p>\
          <a href="https://wa.me/+573245040176" target="_blank" rel="noopener noreferrer" class="footer-widget__btn">\
            <span>solicitar ahora</span>\
            <span class="footer-widget__btn__icon"><i class="icon-up-right-arrow"></i></span>\
          </a>\
        </div>\
      </div>\
      <div class="col-xl-2 col-lg-3 col-md-5 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">\
        <div class="footer-widget footer-widget--links">\
          <h2 class="footer-widget__title">nuestros <span>Productos</span></h2>\
          <ul class="list-unstyled footer-widget__links">\
            <li><a href="products.html">4 Pastillas — $90.000</a></li>\
            <li><a href="products.html">8 Pastillas — $160.000</a></li>\
            <li><a href="products.html">12 Pastillas — $220.000</a></li>\
            <li><a href="metodo-ive.html">Método IVE</a></li>\
          </ul>\
        </div>\
      </div>\
      <div class="col-xl-2 col-lg-3 col-md-5 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="200ms">\
        <div class="footer-widget footer-widget--links">\
          <h2 class="footer-widget__title">enlaces <span>útiles</span></h2>\
          <ul class="list-unstyled footer-widget__links">\
            <li><a href="index.html">Página de inicio</a></li>\
            <li><a href="products.html">Productos y precios</a></li>\
            <li><a href="metodo-ive.html">Guía sobre IVE</a></li>\
            <li><a href="contact.html">Canales de contacto</a></li>\
          </ul>\
        </div>\
      </div>\
      <div class="col-xl-4 col-lg-6 col-md-7 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="300ms">\
        <div class="footer-widget footer-widget--links">\
          <h2 class="footer-widget__title">Compartir esta página</h2>\
          <ul class="list-unstyled footer-widget__links">\
            <li><a data-share="whatsapp" href="#" target="_blank" rel="noopener noreferrer">Compartir en WhatsApp</a></li>\
            <li><a data-share="facebook" href="#" target="_blank" rel="noopener noreferrer">Facebook</a></li>\
            <li><a data-share="x" href="#" target="_blank" rel="noopener noreferrer">X</a></li>\
            <li><a data-share="telegram" href="#" target="_blank" rel="noopener noreferrer">Telegram</a></li>\
          </ul>\
        </div>\
      </div>\
    </div>\
    <div class="main-footer__bottom">\
      <div class="main-footer__info">\
        <div class="main-footer__info__bg"></div>\
        <div class="row main-footer__info__row gutter-y-40">\
          <div class="main-footer__info__col-1 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="00ms">\
            <div class="main-footer__contact">\
              <span class="main-footer__contact__icon"><i class="icon-location"></i></span>\
              <div class="main-footer__contact__content">\
                <p class="main-footer__contact__title">cobertura</p>\
                <h4 class="main-footer__contact__text">Bogotá y toda Colombia</h4>\
              </div>\
            </div>\
          </div>\
          <div class="main-footer__info__col-2 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="100ms">\
            <div class="main-footer__contact">\
              <span class="main-footer__contact__icon"><i class="icon-email"></i></span>\
              <div class="main-footer__contact__content">\
                <p class="main-footer__contact__title">correo electrónico</p>\
                <h4 class="main-footer__contact__text"><a href="mailto:info@cytotecbogota.com.co">info@cytotecbogota.com.co</a></h4>\
              </div>\
            </div>\
          </div>\
          <div class="main-footer__info__col-3 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="200ms">\
            <div class="main-footer__contact">\
              <span class="main-footer__contact__icon"><i class="icon-telephone"></i></span>\
              <div class="main-footer__contact__content">\
                <p class="main-footer__contact__title">WhatsApp / llamadas</p>\
                <h4 class="main-footer__contact__text"><a href="tel:3245040176">324 504 0176</a></h4>\
              </div>\
            </div>\
          </div>\
        </div>\
      </div>\
      <p class="main-footer__copyright">\
        &copy; Copyright <span class="dynamic-year"></span> Cytotec Colombia. Todos los derechos reservados.\
      </p>\
    </div>\
  </div>\
</footer>';

  /* ─────────────────── OVERLAYS (mobile-nav, search, sidebar, scroll-top) ─────────────────── */
  var overlaysHtml =
    '\
<div class="mobile-nav__wrapper">\
  <div class="mobile-nav__overlay mobile-nav__toggler"></div>\
  <div class="mobile-nav__content">\
    <span class="mobile-nav__close mobile-nav__toggler"><i class="icon-close"></i></span>\
    <div class="logo-box logo-retina">\
      <a href="index.html" aria-label="Cytotec Colombia"><img src="assets/images/logo-light.png" width="164" alt="Cytotec Colombia" /></a>\
    </div>\
    <div class="mobile-nav__container"></div>\
    <ul class="mobile-nav__contact list-unstyled">\
      <li>\
        <span class="mobile-nav__contact__icon"><i class="fa fa-envelope"></i></span>\
        <a href="mailto:info@cytotecbogota.com.co">info@cytotecbogota.com.co</a>\
      </li>\
      <li>\
        <span class="mobile-nav__contact__icon"><i class="fa fa-phone-alt"></i></span>\
        <a href="tel:3245040176">324 504 0176</a>\
      </li>\
    </ul>\
  </div>\
</div>\
<div class="search-popup">\
  <div class="search-popup__overlay search-toggler"></div>\
  <div class="search-popup__content">\
    <form role="search" method="get" class="search-popup__form" action="#">\
      <input type="text" id="search" placeholder="Buscar..." />\
      <button type="submit" aria-label="buscar" class="mediox-btn"><i class="icon-search"></i></button>\
    </form>\
  </div>\
</div>\
<aside class="sidebar-one">\
  <div class="sidebar-one__overlay sidebar-btn__toggler"></div>\
  <div class="sidebar-one__content">\
    <span class="sidebar-one__close sidebar-btn__toggler"><i class="icon-close"></i></span>\
    <div class="sidebar-one__logo sidebar-one__item logo-retina">\
      <a href="index.html" aria-label="Cytotec Colombia"><img src="assets/images/logo-light.png" width="164" alt="Cytotec Colombia" /></a>\
    </div>\
    <div class="sidebar-one__about sidebar-one__item">\
      <p class="sidebar-one__about__text">Información clara sobre Cytotec, Cytil y pastillas abortivas. Atención discreta por WhatsApp. Envíos a Bogotá y toda Colombia.</p>\
    </div>\
    <div class="sidebar-one__info sidebar-one__item">\
      <h4 class="sidebar-one__title">Contacto</h4>\
      <ul class="sidebar-one__info__list">\
        <li>\
          <span class="sidebar-one__info__icon sidebar-one__info__icon--location"><i class="icon-location"></i></span>\
          <address>Bogotá y toda Colombia</address>\
        </li>\
        <li>\
          <span class="sidebar-one__info__icon"><i class="icon-paper-plane"></i></span>\
          <a href="mailto:info@cytotecbogota.com.co">info@cytotecbogota.com.co</a>\
        </li>\
        <li>\
          <span class="sidebar-one__info__icon"><i class="icon-telephone"></i></span>\
          <a href="tel:3245040176">324 504 0176</a>\
        </li>\
      </ul>\
    </div>\
    <div class="sidebar-one__newsletter sidebar-one__item">\
      <label class="sidebar-one__title" for="sidebar-email">Contacto directo</label>\
      <a href="https://wa.me/+573245040176" target="_blank" rel="noopener noreferrer" class="footer-widget__btn" style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;">\
        <span>Escribir por WhatsApp</span>\
        <span class="footer-widget__btn__icon"><i class="icon-up-right-arrow"></i></span>\
      </a>\
    </div>\
  </div>\
</aside>\
<a href="#" data-target="html" class="scroll-to-target scroll-to-top">\
  <span class="scroll-to-top__text">back top</span>\
  <span class="scroll-to-top__wrapper"><span class="scroll-to-top__inner"></span></span>\
</a>';

  /* ─────────────────── INJECT ─────────────────── */
  var headerEl = document.getElementById("site-header");
  if (headerEl) headerEl.outerHTML = headerHtml;

  var footerEl = document.getElementById("site-footer");
  if (footerEl) footerEl.outerHTML = footerHtml;

  var shareUrl = encodeURIComponent(window.location.href.split("#")[0]);
  var shareText = encodeURIComponent(document.title);
  var shareTargets = {
    whatsapp: "https://wa.me/?text=" + shareText + "%20" + shareUrl,
    facebook: "https://www.facebook.com/sharer/sharer.php?u=" + shareUrl,
    x: "https://twitter.com/intent/tweet?url=" + shareUrl + "&text=" + shareText,
    telegram: "https://t.me/share/url?url=" + shareUrl + "&text=" + shareText,
  };
  document.querySelectorAll("[data-share]").forEach(function (link) {
    link.href = shareTargets[link.dataset.share] || "#";
  });

  document.body.insertAdjacentHTML("beforeend", overlaysHtml);

  /* ─────────────────── FLOATING WHATSAPP BUTTON ─────────────────── */
  var waStyle = document.createElement('style');
  waStyle.textContent = [
    '.wa-float{position:fixed;bottom:28px;left:24px;z-index:9999;display:flex;align-items:center;gap:10px;background:#25d366;color:#fff;border-radius:50px;padding:12px 20px 12px 14px;box-shadow:0 6px 24px rgba(37,211,102,.45),0 2px 8px rgba(0,0,0,.18);cursor:pointer;text-decoration:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:15px;font-weight:600;letter-spacing:.01em;transition:background .25s ease,transform .25s ease,box-shadow .25s ease,padding .25s ease;opacity:0;transform:translateY(30px);animation:wa-slide-in .55s cubic-bezier(.34,1.4,.64,1) .8s forwards;will-change:transform,opacity;-webkit-tap-highlight-color:transparent}',
    '.wa-float:hover,.wa-float:focus-visible{background:#1ebe5d;transform:translateY(-3px) scale(1.04);box-shadow:0 10px 32px rgba(37,211,102,.55),0 4px 12px rgba(0,0,0,.2);color:#fff;text-decoration:none}',
    '.wa-float:active{transform:translateY(0) scale(.98)}',
    '.wa-float__icon{flex-shrink:0;width:30px;height:30px;display:flex;align-items:center;justify-content:center;position:relative}',
    '.wa-float__icon svg{width:30px;height:30px;fill:#fff;display:block}',
    '.wa-float__icon::before{content:"";position:absolute;inset:-6px;border-radius:50%;border:2.5px solid rgba(255,255,255,.6);animation:wa-pulse 2.5s ease-out infinite;pointer-events:none}',
    '.wa-float__dot{position:absolute;top:-3px;right:-3px;width:11px;height:11px;background:#ff3b3b;border-radius:50%;border:2px solid #25d366;animation:wa-dot-blink 2.5s ease-in-out infinite}',
    '.wa-float__label{white-space:nowrap;line-height:1;user-select:none}',
    '@keyframes wa-slide-in{to{opacity:1;transform:translateY(0)}}',
    '@keyframes wa-pulse{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(1.55);opacity:0}}',
    '@keyframes wa-dot-blink{0%,100%{opacity:1}50%{opacity:.2}}',
    '@media(max-width:768px){.wa-float{padding:11px 16px 11px 12px;font-size:13px;gap:8px;bottom:20px;left:16px}.wa-float__icon,.wa-float__icon svg{width:26px;height:26px}}',
    '@media(max-width:480px){.wa-float{padding:13px;border-radius:50%;gap:0;bottom:18px;left:14px}.wa-float__label{display:none}.wa-float__icon,.wa-float__icon svg{width:28px;height:28px}}'
  ].join('');
  document.head.appendChild(waStyle);

  var waHtml = '<a href="https://wa.me/+573245040176?text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n." class="wa-float" target="_blank" rel="noopener noreferrer" aria-label="Cont\u00e1ctanos por WhatsApp">'
    + '<span class="wa-float__icon" aria-hidden="true">'
    + '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-label="WhatsApp"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
    + '<span class="wa-float__dot" aria-hidden="true"></span>'
    + '</span>'
    + '<span class="wa-float__label">Escr\u00edbenos</span>'
    + '</a>';
  document.body.insertAdjacentHTML('beforeend', waHtml);
})();
