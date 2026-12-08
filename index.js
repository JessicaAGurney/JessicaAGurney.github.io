// Menu: tap the 3 lines to open Home, About Me, Services, Contact Us.
document.addEventListener('DOMContentLoaded', function () {
  var body = document.body;
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('nav.menu');

  function closeMenu() {
    body.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle) {
    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      if (body.classList.contains('menu-open')) { closeMenu(); }
      else {
        body.classList.add('menu-open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (nav) {
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('click', function (event) {
    if (body.classList.contains('menu-open') && nav && !nav.contains(event.target)) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') { closeMenu(); }
  });
});