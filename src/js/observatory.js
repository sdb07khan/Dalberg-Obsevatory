/* The Dalberg Observatory: page behaviour (THE LIVE FILE)
   Vanilla, one IIFE, no globals, no jQuery. Touches only [data-do-*] hooks and .do-* elements,
   so it cannot clash with the theme's custom.js / functions.js / newDesign.js. */
(function () {
  'use strict';

  // 1. Mark the current section in the Observatory sub-nav (data-do-page on <body>).
  var current = document.body.getAttribute('data-do-page');
  if (current) {
    document.querySelectorAll('.do-subnav .page-nav li[data-do-page]').forEach(function (li) {
      li.classList.toggle('is-active', li.getAttribute('data-do-page') === current);
    });
  }

  // 2. Subscribe form. Placeholder behaviour for local review; on live this block is replaced by
  //    the existing Mailchimp embed (same pink box).
  document.querySelectorAll('.do-observatory .do-subscribe__form').forEach(function (form) {
    var msg = form.parentNode.querySelector('.do-subscribe__msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var ok = input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (msg) msg.textContent = ok ? 'Thank you. (Demo only: nothing was sent.)' : 'Please enter a valid email address.';
      if (ok) form.reset();
    });
  });
})();
