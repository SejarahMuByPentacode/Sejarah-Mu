/* ============================================================
   script.js – Sejarah-Mu  (VERSI PERBAIKAN)
   Kelompok PENTACODE | 2026
   ============================================================ */


/* ============================================================
   1. HAMBURGER MENU (Mobile – index.html)
   ============================================================ */
var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}


/* ============================================================
   2. NAVBAR SCROLL EFFECT (index.html)
   ============================================================ */
var navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}


/* ============================================================
   3. SMOOTH SCROLL (index.html)
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ============================================================
   4. ANIMASI FADE-IN SAAT SCROLL (index.html)
   ============================================================ */
var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in').forEach(function (el) {
  fadeObserver.observe(el);
});


/* ============================================================
   5. ACTIVE NAVBAR LINK (index.html)
   ============================================================ */
var sections    = document.querySelectorAll('section[id]');
var navLinkEls  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', function () {
  var current = '';
  sections.forEach(function (s) {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinkEls.forEach(function (l) {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});


/* ============================================================
   6. FALLBACK GAMBAR GAGAL MUAT
   ============================================================ */
document.querySelectorAll('img').forEach(function (img) {
  img.addEventListener('error', function () {
    if (!this.dataset.fb) {
      this.dataset.fb = '1';
      this.alt = 'Gambar belum tersedia';
      this.style.minHeight        = '100px';
      this.style.background       = 'rgba(255,255,255,0.05)';
      this.style.display          = 'block';
    }
  });
});


/* ============================================================
   7. JEJAK BELAJAR – localStorage
      Fungsi-fungsi ini dipakai oleh belajar.html
   ============================================================ */
var STORAGE_KEY = 'sejarahmu_progress_v2';

/* Semua id subbab yang ada di belajar.html */
var ALL_SUBBABS = [
  'bab1-intro','bab1-sub1','bab1-sub2','bab1-sub3',
  'bab2-intro','bab2-sub1','bab2-sub2','bab2-sub3','bab2-sub4','bab2-sub5','bab2-sub6',
  'bab3-intro','bab3-sub1','bab3-sub2',
  'bab4-intro','bab4-sub1','bab4-sub2'
];

function getProgress() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { done: [] };
  } catch (e) { return { done: [] }; }
}

function saveProgress(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
  catch (e) { console.warn('localStorage tidak tersedia.'); }
}

function markDone(id) {
  var data = getProgress();
  if (!data.done.includes(id)) { data.done.push(id); saveProgress(data); }
}

function isDone(id) {
  return getProgress().done.includes(id);
}

function resetProgress() {
  if (confirm('Yakin ingin menghapus semua jejak belajar?')) {
    localStorage.removeItem(STORAGE_KEY);
    location.reload();
  }
}

function getPercentage() {
  return Math.round((getProgress().done.length / ALL_SUBBABS.length) * 100);
}

/* Update progress bar, persentase, dan ikon ✔ di sidebar */
function updateProgressUI() {
  var pct  = getPercentage();
  var done = getProgress().done.length;

  var fill  = document.getElementById('progressFill');
  var pctEl = document.getElementById('progressPct');
  var doneEl= document.getElementById('progressDone');

  if (fill)   fill.style.width    = pct + '%';
  if (pctEl)  pctEl.textContent   = pct + '%';
  if (doneEl) doneEl.textContent  = done + ' / ' + ALL_SUBBABS.length + ' sub-bab selesai';

  /* Centang ✔ di tiap tombol sub-bab */
  document.querySelectorAll('.subbab-link').forEach(function (link) {
    var icon = link.querySelector('.done-icon');
    if (icon) icon.textContent = isDone(link.dataset.subbabId) ? '✔' : '';
  });
}

/* Update tombol "Tandai Selesai" */
function updateMarkBtn(subbabId) {
  var btn = document.getElementById('markDoneBtn');
  if (!btn) return;
  var done = isDone(subbabId);
  btn.textContent = done ? '✔ Sudah Selesai' : '☐ Tandai Selesai';
  btn.disabled    = done;
  btn.classList.toggle('done', done);
}


/* ============================================================
   8. HALAMAN BELAJAR – Navigasi sidebar & tampil konten
   ============================================================ */
function initLearningPage() {
  /* Hanya jalan di belajar.html */
  if (!document.getElementById('lmsMain')) return;

  /* --- Tampilkan satu panel, sembunyikan semua lainnya --- */
  function showPanel(targetId, subbabId) {
    document.querySelectorAll('.content-panel').forEach(function (p) {
      p.style.display = 'none';
    });
    var panel = document.getElementById(targetId);
    if (panel) {
      panel.style.display = 'block';
      /* Scroll ke atas konten */
      window.scrollTo({ top: 0, behavior: 'smooth' });
      var main = document.getElementById('lmsMain');
      if (main) main.scrollTop = 0;
    }
    window.currentSubbabId = subbabId || null;
    if (subbabId) updateMarkBtn(subbabId);
  }

  /* --- Accordion bab di sidebar --- */
  document.querySelectorAll('.bab-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var list   = this.nextElementSibling;
      var isOpen = list.classList.contains('open');

      /* Tutup semua */
      document.querySelectorAll('.subbab-list').forEach(function (l) { l.classList.remove('open'); });
      document.querySelectorAll('.bab-toggle').forEach(function (b) { b.classList.remove('open', 'active'); });

      /* Toggle yang diklik */
      if (!isOpen) {
        list.classList.add('open');
        this.classList.add('open', 'active');
      }
    });
  });

  /* --- Klik sub-bab: tampilkan konten --- */
  document.querySelectorAll('.subbab-link').forEach(function (link) {
    link.addEventListener('click', function () {
      showPanel(this.dataset.target, this.dataset.subbabId);

      /* Highlight link aktif */
      document.querySelectorAll('.subbab-link').forEach(function (l) { l.classList.remove('active'); });
      this.classList.add('active');

      /* Tutup sidebar di mobile */
      if (window.innerWidth <= 860) {
        var sidebar = document.querySelector('.lms-sidebar');
        if (sidebar) sidebar.classList.remove('open');
      }
    });
  });

  /* --- Toggle sidebar mobile --- */
  var sidebarToggle = document.getElementById('sidebarToggle');
  var sidebar       = document.querySelector('.lms-sidebar');
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', function () {
      sidebar.classList.toggle('open');
    });
  }

  /* --- Tombol "Tandai Selesai" --- */
  var markDoneBtn = document.getElementById('markDoneBtn');
  if (markDoneBtn) {
    markDoneBtn.addEventListener('click', function () {
      if (window.currentSubbabId) {
        markDone(window.currentSubbabId);
        updateMarkBtn(window.currentSubbabId);
        updateProgressUI();
      }
    });
  }

  /* --- Tombol Reset Progress --- */
  var resetBtn = document.getElementById('resetProgressBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetProgress);

  /* --- Buka accordion & panel pertama secara otomatis --- */
  var firstToggle = document.querySelector('.bab-toggle');
  var firstList   = document.querySelector('.subbab-list');
  if (firstToggle && firstList) {
    firstToggle.classList.add('open', 'active');
    firstList.classList.add('open');
  }

  var firstLink = document.querySelector('.subbab-link');
  if (firstLink) {
    firstLink.classList.add('active');
    showPanel(firstLink.dataset.target, firstLink.dataset.subbabId);
  }

  /* --- Perbarui tampilan progress --- */
  updateProgressUI();
}

/* Jalankan setelah DOM selesai dimuat */
document.addEventListener('DOMContentLoaded', function () {
  initLearningPage();
});