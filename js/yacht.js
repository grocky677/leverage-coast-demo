(function () {
  'use strict';

  document.querySelectorAll('[data-yacht-show]').forEach(function (show) {
    var slides = Array.prototype.slice.call(show.querySelectorAll('.yacht-show__slide'));
    var counter = show.querySelector('[data-show-counter]');
    var prev = show.querySelector('[data-show-prev]');
    var next = show.querySelector('[data-show-next]');
    if (!slides.length) return;
    var index = 0;
    var timer = null;

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function render() {
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === index);
      });
      if (counter) counter.textContent = pad(index + 1) + ' / ' + pad(slides.length);
    }

    function go(step) {
      index = (index + step + slides.length) % slides.length;
      render();
    }

    function start() {
      stop();
      if (slides.length < 2) return;
      timer = window.setInterval(function () { go(1); }, 4500);
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    if (prev) prev.addEventListener('click', function () { go(-1); start(); });
    if (next) next.addEventListener('click', function () { go(1); start(); });
    render();
    start();
  });

  var toolbar = document.querySelector('[data-fleet-toolbar]');
  if (toolbar) {
    var typeSel = toolbar.querySelector('[data-filter-type]');
    var guestSel = toolbar.querySelector('[data-filter-guests]');
    var sizeSel = toolbar.querySelector('[data-filter-size]');
    var dealSel = toolbar.querySelector('[data-filter-deal]');
    var countEl = toolbar.querySelector('[data-fleet-count]');
    var cards = Array.prototype.slice.call(document.querySelectorAll('.fleet-card'));

    function apply() {
      var type = typeSel.value;
      var guests = guestSel.value ? parseInt(guestSel.value, 10) : 0;
      var size = sizeSel.value;
      var deal = dealSel.value;
      var shown = 0;
      cards.forEach(function (card) {
        var ok = true;
        if (type && card.getAttribute('data-type') !== type) ok = false;
        if (deal && card.getAttribute('data-deal') !== deal) ok = false;
        if (guests) {
          var g = parseInt(card.getAttribute('data-guests') || '0', 10);
          if (!g || g < guests) ok = false;
        }
        if (size) {
          var len = parseFloat(card.getAttribute('data-length') || '');
          if (!len) ok = false;
          else if (size === '15' && !(len <= 15)) ok = false;
          else if (size === '25' && !(len > 15 && len <= 25)) ok = false;
          else if (size === '99' && !(len > 25)) ok = false;
        }
        card.classList.toggle('is-hidden', !ok);
        if (ok) shown += 1;
      });
      document.querySelectorAll('[data-fleet-group]').forEach(function (group) {
        var visible = group.querySelectorAll('.fleet-card:not(.is-hidden)').length;
        group.classList.toggle('is-empty', visible === 0);
      });
      if (countEl) countEl.textContent = shown + ' yachts';
    }

    [typeSel, guestSel, sizeSel, dealSel].forEach(function (el) {
      el.addEventListener('change', apply);
    });
    apply();
  }
})();
