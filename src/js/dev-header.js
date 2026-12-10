/* DEV ONLY (not shipped). Re-creates the bits of the theme's custom.js / functions.js that the
   global header and the .sub-page-nav-wrapper bar rely on, so the page behaves like live. */
(function () {
  var header = document.querySelector('header');
  var burger = document.querySelector('header .hamburguer');
  if (burger) burger.addEventListener('click', function () { header.classList.toggle('open'); });
  window.addEventListener('scroll', function () { if (header) header.classList.remove('open'); }, { passive: true });

  // business template: submenu items toggle on click
  document.querySelectorAll('header nav li').forEach(function (li) {
    var sub = li.querySelector(':scope > ul');
    if (!sub) return;
    li.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      li.classList.toggle('active');
      sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
    });
  });

  // functions.js: sub-page-nav
  var bar = document.querySelector('.sub-page-nav-wrapper');
  var expand = document.querySelector('.expand-page-nav');
  if (bar && expand) expand.addEventListener('click', function () { bar.classList.toggle('is-expand'); });
})();
