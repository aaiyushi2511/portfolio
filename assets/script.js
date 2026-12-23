/* ===== Portfolio interactions ===== */
(function () {
  'use strict';

  // Preloader
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 250);
  });
  setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 1800);

  // Theme toggle with persistence
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('aayushi-theme');
  if (saved) root.setAttribute('data-theme', saved);
  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('aayushi-theme', next);
  });

  // Mobile nav
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

  // Typing effect
  const phrases = [
    'IT Engineering Student @ SVIT Vasad',
    'Frontend Developer Intern',
    'HTML • CSS • Bootstrap • Python',
    'Data Analysis & AI/ML Explorer'
  ];
  const typedEl = document.getElementById('typed');
  if (typedEl) {
    let p = 0, c = 0, deleting = false;
    function type() {
      const current = phrases[p];
      typedEl.textContent = current.slice(0, c);
      if (!deleting && c === current.length) {
        deleting = true; setTimeout(type, 1600); return;
      }
      if (deleting && c === 0) {
        deleting = false; p = (p + 1) % phrases.length; setTimeout(type, 350); return;
      }
      c += deleting ? -1 : 1;
      setTimeout(type, deleting ? 35 : 70);
    }
    type();
  }

  // Skills renderer
  const skillsGrid = document.getElementById('skillsGrid');
  (window.PORTFOLIO_SKILLS || []).forEach(skill => {
    const card = document.createElement('div');
    card.className = 'card skill-card reveal';
    card.innerHTML = `<h3>${skill.icon} ${skill.title}</h3><div class="skill-tags">${skill.tags.map(t => `<span>${t}</span>`).join('')}</div>`;
    skillsGrid?.appendChild(card);
  });

  // Projects renderer + filters
  const projects = window.PORTFOLIO_PROJECTS || [];
  const list = document.getElementById('projectsList');
  const filters = document.getElementById('projectFilters');
  const categories = [
    { key: 'all', label: 'All' },
    { key: 'web', label: 'Web' },
    { key: 'game', label: 'Game' },
    { key: 'data', label: 'Data' }
  ];
  function esc(str) {
    return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function renderProjects(filter) {
    if (!list) return;
    list.innerHTML = '';
    projects.filter(p => filter === 'all' || p.category === filter).forEach(p => {
      const card = document.createElement('article');
      card.className = 'card project-card reveal visible';
      card.innerHTML = `
        <div class="project-banner" style="background:${esc(p.gradient)}" aria-hidden="true">${esc(p.emoji)}</div>
        <h3>${esc(p.title)}</h3>
        <p class="desc">${esc(p.description)}</p>
        <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
        <div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
        ${p.url ? `<a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ''}
      `;
      list.appendChild(card);
    });
  }
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat.key === 'all' ? ' active' : '');
    btn.textContent = cat.label;
    btn.addEventListener('click', () => {
      filters?.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(cat.key);
    });
    filters?.appendChild(btn);
  });
  renderProjects('all');

  // Scroll reveal + active nav + back to top
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop?.classList.toggle('show', window.scrollY > 500);
    let current = 'home';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 150) current = s.id; });
    nav?.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
  }, { passive: true });

  // Copy email
  document.getElementById('copyEmail')?.addEventListener('click', async e => {
    const email = e.currentTarget.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      const original = e.currentTarget.textContent;
      e.currentTarget.textContent = '✓ Copied!';
      setTimeout(() => { e.currentTarget.textContent = original; }, 1800);
    } catch (_) {
      window.location.href = 'mailto:' + email;
    }
  });

  // Contact form -> mailto (no backend, no third-party)
  document.getElementById('contactForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.name.value.trim();
    const from = f.email.value.trim();
    const subject = f.subject.value.trim() || 'Portfolio enquiry';
    const message = f.message.value.trim();
    const body = `Hi Aayushi,\n\n${message}\n\nFrom: ${name} (${from})`;
    window.location.href = `mailto:mpaayushishah001060@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const note = document.getElementById('formNote');
    if (note) note.textContent = 'Your email app should open with the message ready to send.';
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Subtle animated background particles
  const canvas = document.getElementById('bg-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    let w, h, dots = [];
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      dots = Array.from({ length: Math.min(60, Math.floor(w / 22)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.8 + .4, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const dark = root.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = dark ? 'rgba(150,140,255,.55)' : 'rgba(106,17,203,.35)';
      dots.forEach(d => {
        d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize);
    draw();
  }
})();
