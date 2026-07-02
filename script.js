/* ============================================================
   BERT WEIGEL – Startseite JavaScript
   ============================================================ */

// ─── Kategorie-Karten rendern ─────────────────────────────────
function renderCategories() {
  const grid = document.getElementById('category-grid');

  grid.innerHTML = Object.entries(CATEGORY_META).map(([key, meta], i) => {
    const count = ARTWORKS.filter(a => a.category === key).length;
    return `
      <a href="kollektion.html?k=${key}"
         class="category-card fade-in"
         style="transition-delay:${i * 80}ms">
        <!-- Hintergrund: Gradient + Bild -->
        <div class="category-card-bg" style="background:${meta.gradient}"></div>
        <img src="${meta.img}" alt="${meta.label}" loading="lazy" onerror="this.style.opacity='0'">
        <!-- Overlay -->
        <div class="category-card-overlay"></div>
        <!-- Inhalt -->
        <div class="category-card-content">
          <div class="category-card-dot" style="background:${meta.dot}"></div>
          <p class="category-card-desc">${meta.description}</p>
          <h3 class="category-card-title">${meta.label}</h3>
          <div class="category-card-footer">
            <span class="category-card-count">${count} Werke</span>
            <span class="category-card-arrow">Kollektion ansehen →</span>
          </div>
        </div>
      </a>
    `;
  }).join('');

  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll('.category-card').forEach(el => el.classList.add('visible'));
  }));
}

// ─── Mobile Menu ──────────────────────────────────────────────
const menuBtn       = document.getElementById('menu-btn');
const mobileMenu    = document.getElementById('mobile-menu');
const menuIconOpen  = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

menuBtn.addEventListener('click', () => {
  const open = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', open);
  menuIconOpen.classList.toggle('hidden', !open);
  menuIconClose.classList.toggle('hidden', open);
});

mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
  });
});

// ─── Navbar beim Scrollen ─────────────────────────────────────
const navGlass = document.querySelector('.glass-nav');
window.addEventListener('scroll', () => {
  navGlass.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Smooth Scroll ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
  });
});

// ─── Fade-In Observer ─────────────────────────────────────────
const fadeObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); fadeObserver.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ─── Init ─────────────────────────────────────────────────────
renderCategories();
