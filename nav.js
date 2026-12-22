// Hamburger menu and Services dropdown for the site navigation
(function () {
  var nav = document.querySelector('.abi-nav');
  if (!nav) return;

  var burger = nav.querySelector('.abi-nav__burger');
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
  });

  function closeMenu() {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', false);
  }

  nav.querySelectorAll('.abi-nav__has-sub').forEach(function (item) {
    var btn = item.querySelector('.abi-nav__sub-toggle');
    function setOpen(open) {
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
    }
    btn.addEventListener('click', function () {
      item.classList.remove('is-dismissed');
      setOpen(!item.classList.contains('is-open'));
    });
    // Escape closes the dropdown, whether it was opened by keyboard or by hovering
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (item.querySelector('.abi-nav__sub').contains(document.activeElement)) btn.focus();
      setOpen(false);
      item.classList.add('is-dismissed');
    });
    item.addEventListener('mouseleave', function () { item.classList.remove('is-dismissed'); });
    // Close when keyboard focus moves on
    item.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !item.contains(e.relatedTarget)) setOpen(false);
    });
  });

  // Close the menu when clicking outside it or pressing Escape
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      burger.focus();
    }
  });

  // Highlight the current page
  // Links are clean URLs like "/About"; the address bar may show "/About", "/About.html" or "/"
  function clean(path) {
    return decodeURIComponent(path).replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
  }
  var page = clean(location.pathname);
  nav.querySelectorAll('.abi-nav__menu a').forEach(function (a) {
    if (clean(a.getAttribute('href')) === page) a.setAttribute('aria-current', 'page');
  });
})();

// Click-to-load Google map: nothing loads from Google (and no Google cookies are set)
// until the visitor clicks "Show map".
(function () {
  document.querySelectorAll('.abi-map-consent').forEach(function (box) {
    box.querySelector('.abi-map-consent__load').addEventListener('click', function () {
      var frame = document.createElement('iframe');
      frame.className = 'YMEQtf';
      frame.src = box.getAttribute('data-map-src');
      frame.title = box.getAttribute('data-map-label');
      frame.setAttribute('aria-label', box.getAttribute('data-map-label'));
      frame.setAttribute('frameborder', '0');
      frame.setAttribute('allowfullscreen', '');
      frame.style.cssText = 'position:absolute;inset:0;';
      box.replaceWith(frame);
      frame.focus(); // keep keyboard users in place, since the button is gone
    });
  });
})();
