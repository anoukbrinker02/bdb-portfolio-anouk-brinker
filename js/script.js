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
  initKaderTiles();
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
const cycleStepData = [
  { title: 'Basisontwerp', desc: 'De leeruitkomsten vormen de basis voor het ontwerp van de toets. Past de vorm van de toets bij de LUKS (validiteit).' },
  { title: 'Toetsmatrijs', desc: 'Hoe verdeel je onderwerpen uit LUKS in de toets – dit is vooral de dekking.' },
  { title: 'Construeren & normeren', desc: 'Het daadwerkelijk maken van de toets, en het bepalen van de normering (wat krijgt daadwerkelijk hoeveel punten). Inclusief instructie voor docenten. Transparantie speelt hier een grote rol: weten studenten van tevoren wat er van ze wordt verwacht.' },
  { title: 'Afnemen', desc: 'Hierbij zijn vooral de omstandigheden belangrijk, met name voor de betrouwbaarheid. Zijn de omstandigheden vergelijkbaar voor alle studenten?' },
  { title: 'Beoordelen, verwerken en analyseren', desc: 'Houd rekening met de oordeelkundigheid van de docenten én triangulatie: beoordeel vanuit meerdere perspectieven. Bijvoorbeeld door meerdere docenten een toets te laten beoordelen en analyseren.' },
  { title: 'Resultaat registreren (OSIRIS) en communiceren', desc: 'Transparantie is belangrijk. Geef feedback mee aan de studenten. Daarin kun je het leereffect en onderwijseffect meenemen.' },
  { title: 'Evalueren en verbeteren', desc: 'Het is belangrijk om een toetsproces ook altijd te evalueren, zo verhoog je ook het onderwijseffect. Tip: evalueer niet alleen met docenten, maar betrek ook de studenten hierbij.' }
];

function initCycleItems() {
  const modal   = document.getElementById('modal-cycle');
  const titleEl = document.getElementById('cycle-modal-title');
  const descEl  = document.getElementById('cycle-modal-desc');
  if (!modal) return;

  document.querySelectorAll('.cycle-node').forEach(node => {
    node.addEventListener('click', () => {
      const step = parseInt(node.dataset.step, 10);
      const data = cycleStepData[step - 1];
      if (!data) return;
      titleEl.textContent = `Stap ${step}: ${data.title}`;
      descEl.textContent  = data.desc;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

/* ---- KWALITEITSCRITERIA ---- */
function initKwaliItems() {
  document.querySelectorAll('.kwali-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('active'));
  });
}

/* ---- KADERS ALS BLOKJES ---- */
function initKaderTiles() {
  const modal   = document.getElementById('modal-kader');
  const titleEl = document.getElementById('kader-modal-title');
  const bodyEl  = document.getElementById('kader-modal-body');
  if (!modal) return;
  document.querySelectorAll('.kader-tile').forEach(tile => {
    tile.addEventListener('click', () => {
      titleEl.textContent = tile.querySelector('.kader-tile-name').textContent;
      bodyEl.innerHTML    = tile.querySelector('.kader-tile-text').innerHTML;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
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
