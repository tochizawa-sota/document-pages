(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  function initDeck(deck) {
    var stage = deck.querySelector('.sd-stage');
    var slides = Array.prototype.slice.call(deck.querySelectorAll('.sd-slide'));
    if (!stage || !slides.length) return;

    var prev = deck.querySelector('[data-slide-prev]');
    var next = deck.querySelector('[data-slide-next]');
    var currentEl = deck.querySelector('[data-slide-current]');
    var totalEl = deck.querySelector('[data-slide-total]');
    var progress = deck.querySelector('[data-slide-progress]');
    var fullscreen = deck.querySelector('[data-slide-fullscreen]');
    var share = deck.querySelector('[data-slide-share]');
    var toast = deck.querySelector('.sd-share-toast');
    var notesPanel = deck.querySelector('.sd-notes-panel');
    var index = 0;
    var controlsTimer = null;
    var touchStartX = null;

    function hashIndex() {
      var m = window.location.hash.match(/^#slide-(\d+)$/);
      if (!m) return null;
      var n = Number(m[1]);
      if (!Number.isFinite(n)) return null;
      return Math.max(0, Math.min(slides.length - 1, n - 1));
    }

    function updateNotes() {
      if (!notesPanel || notesPanel.hidden) return;
      var notes = slides[index].querySelector('.sd-notes');
      notesPanel.innerHTML = notes ? notes.innerHTML : '<span style="opacity:.6">このスライドにノートはありません。</span>';
    }

    function setSlide(nextIndex, options) {
      options = options || {};
      index = Math.max(0, Math.min(slides.length - 1, nextIndex));
      slides.forEach(function (slide, i) {
        var active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      if (currentEl) currentEl.textContent = String(index + 1);
      if (totalEl) totalEl.textContent = String(slides.length);
      if (progress) progress.style.width = (((index + 1) / slides.length) * 100).toFixed(4) + '%';
      if (!options.keepHash) {
        var hash = '#slide-' + (index + 1);
        if (window.location.hash !== hash) history.replaceState(null, '', hash);
      }
      updateNotes();
      showControls();
    }

    function showControls() {
      stage.classList.add('sd-controls-visible');
      window.clearTimeout(controlsTimer);
      controlsTimer = window.setTimeout(function () {
        stage.classList.remove('sd-controls-visible');
      }, 1800);
    }

    function go(delta) { setSlide(index + delta); }

    function toggleFullscreen() {
      if (document.fullscreenElement) {
        document.exitFullscreen && document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen();
      }
    }

    function toggleNotes() {
      if (!notesPanel) return;
      notesPanel.hidden = !notesPanel.hidden;
      updateNotes();
      showControls();
    }

    async function shareCurrent() {
      var url = window.location.href.split('#')[0] + '#slide-' + (index + 1);
      var title = slides[index].getAttribute('data-title') || document.title;
      try {
        if (navigator.share && location.protocol !== 'file:') {
          await navigator.share({ title: title, url: url });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
          flashToast('現在のスライドURLをコピーしました');
        } else {
          window.prompt('現在のスライドURL', url);
        }
      } catch (e) {
        if (e && e.name !== 'AbortError') window.prompt('現在のスライドURL', url);
      }
    }

    function flashToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.setTimeout(function () { toast.classList.remove('is-visible'); }, 1500);
    }

    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    if (fullscreen) fullscreen.addEventListener('click', toggleFullscreen);
    if (share) share.addEventListener('click', shareCurrent);

    stage.addEventListener('mousemove', showControls);
    stage.addEventListener('focusin', showControls);
    stage.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
      showControls();
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (touchStartX == null || !e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) < 42) return;
      go(dx < 0 ? 1 : -1);
    }, { passive: true });

    document.addEventListener('keydown', function (e) {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      var handled = true;
      switch (e.key) {
        case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': go(1); break;
        case 'ArrowLeft': case 'ArrowUp': case 'PageUp': go(-1); break;
        case 'Home': setSlide(0); break;
        case 'End': setSlide(slides.length - 1); break;
        case 'f': case 'F': toggleFullscreen(); break;
        case 'n': case 'N': toggleNotes(); break;
        default: handled = false;
      }
      if (handled) e.preventDefault();
    });

    window.addEventListener('hashchange', function () {
      var fromHash = hashIndex();
      if (fromHash != null && fromHash !== index) setSlide(fromHash, { keepHash: true });
    });

    var initial = hashIndex();
    setSlide(initial == null ? 0 : initial, { keepHash: initial != null });
  }

  ready(function () {
    document.querySelectorAll('[data-slide-deck]').forEach(initDeck);
  });
})();
