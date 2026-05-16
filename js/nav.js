// nav.js — shared navigation logic
(function() {
  const NAV_HTML = `
  <nav class="navbar" id="mainNav">
    <a href="index.html" class="nav-brand">
      <span class="brand-icon">🪲</span>
      <span>Insect<span style="color:var(--green)">Detect</span></span>
    </a>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav-links" id="navLinks">
      <li><a href="index.html"      data-page="index">🏠 Home</a></li>
      <li><a href="detection.html"  data-page="detection">🔬 Detect</a></li>
      <li><a href="encyclopedia.html" data-page="encyclopedia">📖 Encyclopedia</a></li>
      <li><a href="dashboard.html"  data-page="dashboard">📊 Dashboard</a></li>
      <li><a href="about.html"      data-page="about">👥 About</a></li>
      <li><a href="detection.html"  class="nav-cta" data-page="detect-cta">⚡ Detect Now</a></li>
    </ul>
  </nav>`;

  // Inject navbar
  document.body.insertAdjacentHTML('afterbegin', NAV_HTML);

  // Active link
  const page = location.pathname.split('/').pop().replace('.html','') || 'index';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === page) a.classList.add('active');
  });

  // Scroll effect
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Hamburger
  const ham = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  ham.addEventListener('click', () => {
    links.classList.toggle('open');
    ham.setAttribute('aria-expanded', links.classList.contains('open'));
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();
