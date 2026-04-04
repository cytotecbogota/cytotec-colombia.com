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
            <li><a href="faqs.html">Preguntas Frecuentes</a></li>\
          </ul>\
        </div>\
      </div>\
      <div class="col-xl-2 col-lg-3 col-md-5 wow fadeInUp" data-wow-duration="1500ms" data-wow-delay="200ms">\
        <div class="footer-widget footer-widget--links">\
          <h2 class="footer-widget__title">enlaces <span>útiles</span></h2>\
          <ul class="list-unstyled footer-widget__links">\
            <li><a href="index.html">Inicio</a></li>\
            <li><a href="products.html">Productos</a></li>\
            <li><a href="metodo-ive.html">Método IVE</a></li>\
            <li><a href="faqs.html">FAQ</a></li>\
            <li><a href="contact.html">Contacto</a></li>\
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

  document.body.insertAdjacentHTML("beforeend", overlaysHtml);
})();
