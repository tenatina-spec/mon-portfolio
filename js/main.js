(() => {
  // --- Mobile menu toggle ---
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }

  // --- Active nav link based on current page ---
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // --- Footer year ---
  const y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();

  // --- Portfolio filters ---
  const filterBar = document.querySelector('.filters');
  if (filterBar) {
    filterBar.addEventListener('click', e => {
      const btn = e.target.closest('.filter');
      if (!btn) return;
      filterBar.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.filter;
      document.querySelectorAll('.project').forEach(p => {
        const match = cat === 'all' || p.dataset.cat === cat;
        p.classList.toggle('hidden', !match);
      });
    });
  }

  // --- Contact form (simulated submit) ---
  const form = document.querySelector('.form');
  if (form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn ? submitBtn.innerHTML : '';
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!submitBtn) return;
      submitBtn.innerHTML = 'Message envoyé ✓';
      form.reset();
      setTimeout(() => { submitBtn.innerHTML = originalLabel; }, 4000);
    });
  }
})();
