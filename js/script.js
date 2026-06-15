/* BDB Portfolio — Anouk Brinker | script.js */

document.addEventListener('DOMContentLoaded', () => {
  initLucide();
  initNavbar();
  initFlashcards();
  initAccordions();
  initTheoryTiles();
  initAssessmentCards();
  initModals();
  initCycleItems();
  initKwaliItems();
  initStatBars();
});

/* ---- LUCIDE ---- */
function initLucide() {
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

/* ---- NAVBAR ---- */
function initNavbar() {
  const burger = document.getElementById('nav-burger');
  const mobile = document.getElementById('nav-mobile');
  if (burger && mobile) {
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      mobile.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!mobile.contains(e.target) && !burger.contains(e.target)) {
        mobile.classList.remove('open');
      }
    });
  }
  // highlight active link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ---- FLASHCARDS ---- */
function initFlashcards() {
  document.querySelectorAll('.flashcard').forEach(fc => {
    fc.setAttribute('tabindex', '0');
    fc.setAttribute('role', 'button');
    fc.setAttribute('aria-label', 'Klik om de kaart om te draaien');
    fc.addEventListener('click', () => fc.classList.toggle('flipped'));
    fc.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fc.classList.toggle('flipped'); }
    });
  });
}

/* ---- ACCORDIONS ---- */
function initAccordions() {
  document.querySelectorAll('.acc-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item  = trigger.closest('.acc-item');
      const body  = item.querySelector('.acc-body');
      const inner = item.querySelector('.acc-body-in');
      const isOpen = item.classList.contains('open');

      // close siblings
      const list = item.closest('.acc-list');
      if (list) {
        list.querySelectorAll('.acc-item.open').forEach(o => {
          if (o !== item) {
            o.classList.remove('open');
            o.querySelector('.acc-body').style.maxHeight = '0';
          }
        });
      }

      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = '0';
      } else {
        item.classList.add('open');
        body.style.maxHeight = inner.scrollHeight + 'px';
      }
    });
  });
}

/* ---- THEORY TILES ---- */
function initTheoryTiles() {
  document.querySelectorAll('.theory-tile').forEach(tile => {
    const header = tile.querySelector('.tt-header');
    const body   = tile.querySelector('.tt-body');
    const inner  = tile.querySelector('.tt-body-in');
    if (!header || !body) return;

    header.addEventListener('click', () => {
      const isOpen = tile.classList.contains('open');
      // close all
      document.querySelectorAll('.theory-tile.open').forEach(t => {
        t.classList.remove('open');
        t.querySelector('.tt-body').style.maxHeight = '0';
      });
      if (!isOpen) {
        tile.classList.add('open');
        body.style.maxHeight = inner.scrollHeight + 'px';
      }
    });
  });
}

/* ---- ASSESSMENT CARDS ---- */
function initAssessmentCards() {
  document.querySelectorAll('.acard').forEach(card => {
    const head  = card.querySelector('.acard-head');
    const body  = card.querySelector('.acard-body');
    const inner = card.querySelector('.acard-body-in');
    if (!head || !body) return;

    head.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');
      document.querySelectorAll('.acard.open').forEach(c => {
        c.classList.remove('open');
        c.querySelector('.acard-body').style.maxHeight = '0';
      });
      if (!isOpen) {
        card.classList.add('open');
        body.style.maxHeight = inner.scrollHeight + 'px';
      }
    });
  });
}

/* ---- MODALS ---- */
function initModals() {
  document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const overlay = document.getElementById(trigger.dataset.modal);
      if (overlay) { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
    });
  });
  document.querySelectorAll('.modal-x').forEach(btn => {
    btn.addEventListener('click', closeModals);
  });
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) closeModals(); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });
}
function closeModals() {
  document.querySelectorAll('.modal-overlay.open').forEach(o => o.classList.remove('open'));
  document.body.style.overflow = '';
}

/* ---- TOETSCYCLUS ---- */
function initCycleItems() {
  document.querySelectorAll('.cycle-item').forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.cycle-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ---- KWALITEITSCRITERIA ---- */
function initKwaliItems() {
  document.querySelectorAll('.kwali-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('active'));
  });
}

/* ---- STAT BARS ---- */
function initStatBars() {
  const bars = document.querySelectorAll('.stat-fill[data-width]');
  if (!bars.length) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.width;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => { bar.style.width = '0'; observer.observe(bar); });
}
