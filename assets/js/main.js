/* C'Tea Cafe — interactions */
const EDIT = {
  phone: 'tel:+919552915666',
  whatsapp: 'https://wa.me/919552915666?text=Hi%20C%27Tea%20Cafe%2C%20I%27d%20like%20to%20know%20more',
  instagram: 'https://instagram.com/',
  order: '#order'
};

document.addEventListener('DOMContentLoaded', () => {
  /* ---- loader ---- */
  const loader = document.querySelector('.loader');
  window.addEventListener('load', () => setTimeout(() => loader?.classList.add('hide'), 350));
  setTimeout(() => loader?.classList.add('hide'), 1400);

  /* ---- scroll progress bar ---- */
  const bar = document.querySelector('.scroll-progress span');
  const nav = document.querySelector('.navbar');
  const dock = document.querySelector('.float-dock');
  const onScroll = () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    if (bar) bar.style.width = scrolled + '%';
    nav?.classList.toggle('scrolled', scrollY > 30);
    dock?.classList.toggle('show', scrollY > innerHeight * .5);
  };
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* ---- mobile menu (drawer) ---- */
  const mobile = document.querySelector('.mobile-menu');
  const backdrop = document.querySelector('.mobile-backdrop');
  const openMobile = () => { mobile?.classList.add('open'); backdrop?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMobile = () => { mobile?.classList.remove('open'); backdrop?.classList.remove('open'); document.body.style.overflow = ''; };
  document.querySelector('.menu-toggle')?.addEventListener('click', openMobile);
  document.querySelector('.mobile-menu-close')?.addEventListener('click', closeMobile);
  backdrop?.addEventListener('click', closeMobile);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMobile(); });
  mobile?.querySelectorAll('a').forEach(a => a.onclick = closeMobile);

  /* ---- open-now indicator (10:00–23:00 India time, daily) ---- */
  document.querySelectorAll('[data-open-status]').forEach(el => {
    const nowIST = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const hour = nowIST.getHours() + nowIST.getMinutes() / 60;
    const isOpen = hour >= 10 && hour < 23;
    el.innerHTML = `<span class="open-dot ${isOpen ? '' : 'closed'}"></span> ${isOpen ? 'Open now' : 'Opens 10 AM'} &middot; 10 AM&ndash;11 PM`;
  });

  /* ---- menu search (menu.html) ---- */
  const search = document.querySelector('#menuSearch');
  if (search) {
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let anyVisible = false;
      document.querySelectorAll('.menu-card').forEach(card => {
        const catName = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const items = card.querySelectorAll('.menu-item');
        let catMatches = q === '' || catName.includes(q);
        let itemMatchCount = 0;
        items.forEach(it => {
          const match = q === '' || it.textContent.toLowerCase().includes(q);
          it.classList.toggle('dimmed', q !== '' && !catMatches && !match);
          if (match) itemMatchCount++;
        });
        const show = q === '' || catMatches || itemMatchCount > 0;
        card.classList.toggle('no-match', !show);
        if (show) anyVisible = true;
      });
      document.querySelector('.no-results')?.classList.toggle('show', !anyVisible);
      if (q) { document.querySelectorAll('.filter').forEach(x => x.classList.remove('active')); }
      else { document.querySelector('.filter[data-filter="all"]')?.classList.add('active'); }
    });
  }

  /* ---- wire edit links ---- */
  document.querySelectorAll('[data-link]').forEach(a => { a.href = EDIT[a.dataset.link] || '#'; });

  /* ---- reveal on scroll (text + images), staggered ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-img, .divider').forEach(x => io.observe(x));

  /* ---- image fallback (graceful degrade if a hotlinked photo 404s) ---- */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => { img.classList.add('img-fallback'); }, { once: true });
  });

  /* ---- menu filter ---- */
  document.querySelectorAll('.filter').forEach(b => b.onclick = () => {
    document.querySelectorAll('.filter').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    document.querySelectorAll('.menu-card').forEach(c => c.classList.toggle('hidden', b.dataset.filter !== 'all' && c.dataset.group !== b.dataset.filter));
  });

  /* ---- lightbox ---- */
  const box = document.querySelector('.lightbox');
  document.querySelectorAll('.gallery-item img').forEach(i => i.onclick = () => {
    box.querySelector('img').src = i.src;
    box.classList.add('open');
  });
  box?.addEventListener('click', () => box.classList.remove('open'));

  /* ---- forms ---- */
  document.querySelectorAll('form').forEach(f => f.onsubmit = e => {
    e.preventDefault();
    const b = f.querySelector('button[type=submit]');
    if (b) { b.textContent = 'Thank you — we’ll get back to you shortly'; b.disabled = true; }
  });

  /* ---- order/reserve dropdowns ---- */
  document.querySelectorAll('.choice-toggle').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const menu = btn.nextElementSibling;
    const willOpen = !menu.classList.contains('open');
    document.querySelectorAll('.choice-menu.open').forEach(x => x !== menu && x.classList.remove('open'));
    menu.classList.toggle('open', willOpen);
    if (innerWidth <= 560) backdrop?.classList.toggle('open', willOpen);
  }));
  document.addEventListener('click', () => {
    const anyOpen = document.querySelectorAll('.choice-menu.open').length;
    document.querySelectorAll('.choice-menu.open').forEach(x => x.classList.remove('open'));
    if (anyOpen && !mobile?.classList.contains('open')) backdrop?.classList.remove('open');
  });

  /* ---- FAQ single-open ---- */
  document.querySelectorAll('.faq-item').forEach(d => d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.faq-item').forEach(o => o !== d && (o.open = false));
  }));
});
