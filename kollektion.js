/* ============================================================
   Kollektionsseite – liest ?k= aus der URL und rendert die Galerie
   ============================================================ */

const params = new URLSearchParams(window.location.search);
const currentCat = params.get('k') || 'heiligendamm';
const meta = CATEGORY_META[currentCat];

// Seiten-Titel & Header befüllen
document.title = `${meta.label} – Bert Weigel`;
document.getElementById('cat-label').textContent   = meta.label;
document.getElementById('cat-desc').textContent    = meta.description;
document.getElementById('cat-count').textContent   =
  ARTWORKS.filter(a => a.category === currentCat).length + ' Werke';

// ─── Galerie rendern ──────────────────────────────────────────
function renderGallery() {
  const works   = ARTWORKS.filter(a => a.category === currentCat);
  const gallery = document.getElementById('gallery');

  gallery.innerHTML = works.map((art, i) => `
    <div class="gallery-card"
         style="transition-delay:${i * 45}ms"
         onclick="openLightbox(${art.id})"
         role="button" tabindex="0"
         aria-label="${art.title} öffnen"
         onkeydown="if(event.key==='Enter'||event.key===' ')openLightbox(${art.id})">
      <div class="gallery-card-bg" style="background:${art.gradient}"></div>
      <img src="${art.img}" alt="${art.title}" loading="lazy" onerror="this.style.opacity='0'">
      <div class="gallery-card-overlay">
        <div class="gallery-card-info">
          <div class="gallery-card-title">${art.title}</div>
          <div class="gallery-card-meta">${art.technique}&ensp;·&ensp;${art.size}</div>
        </div>
      </div>
    </div>
  `).join('');

  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll('.gallery-card').forEach(el => el.classList.add('visible'));
  }));
}

// ─── Lightbox ─────────────────────────────────────────────────
function openLightbox(id) {
  const art = ARTWORKS.find(a => a.id === id);
  if (!art) return;

  document.getElementById('lightbox-category').textContent  = meta.label;
  document.getElementById('lightbox-title').textContent     = art.title;
  document.getElementById('lightbox-technique').textContent = art.technique;
  document.getElementById('lightbox-size').textContent      = art.size;
  document.getElementById('lightbox-contact').href =
    `mailto:bert.weigel@gmx.de?subject=Anfrage: ${encodeURIComponent(art.title)}`;

  document.getElementById('lightbox-img-container').innerHTML = `
    <div style="position:absolute;inset:0;background:${art.gradient}"></div>
    <img src="${art.img}" alt="${art.title}"
         style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"
         onerror="this.style.opacity='0'">
  `;

  const lb = document.getElementById('lightbox');
  lb.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('open')));
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { lb.style.display = 'none'; }, 300);
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ─── Navbar ───────────────────────────────────────────────────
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

const navGlass = document.querySelector('.glass-nav');
window.addEventListener('scroll', () => {
  navGlass.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Fade-In Observer ─────────────────────────────────────────
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

// ─── Init ─────────────────────────────────────────────────────
renderGallery();
