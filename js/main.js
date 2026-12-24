/* ──────────────────────────────────
   Navigation — sticky + hamburger
   ────────────────────────────────── */

const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  highlightActiveNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

/* ──────────────────────────────────
   Theme toggle (dark / light)
   ────────────────────────────────── */

const themeToggle = document.getElementById('themeToggle');
const themeIcon   = themeToggle.querySelector('i');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
  localStorage.setItem('theme', theme);
}

applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
});

/* ──────────────────────────────────
   Active nav link on scroll
   ────────────────────────────────── */

const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

function highlightActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 110) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle(
      'active-nav',
      link.getAttribute('href') === `#${current}`
    );
  });
}

/* ──────────────────────────────────
   Scroll-triggered animations
   ────────────────────────────────── */

const animatedEls = document.querySelectorAll('.fade-in, .fade-up');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

animatedEls.forEach(el => observer.observe(el));

/* ──────────────────────────────────
   Project Filtering
   ────────────────────────────────── */

function initFilter(filterBarId, gridId) {
  const buttons = document.querySelectorAll(`#${filterBarId} .filter-btn`);
  const cards   = document.querySelectorAll(`#${gridId} .project-card`);

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

initFilter('autoFilters', 'automationGrid');
initFilter('analyticsFilters', 'analyticsGrid');

function initCourseFilters() {
  const bar = document.getElementById('courseFilters');
  const buttons = bar.querySelectorAll('button');
  const courses = document.querySelectorAll('#courseGrid .cert-card');
  const toggle = document.getElementById('courseToggle');
  const previewSize = 6;

  function showCourses(theme, expanded = false) {
    const showAll = theme === 'all';
    buttons.forEach(button => {
      const selected = button.dataset.filter === theme;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    courses.forEach((course, index) => {
      course.hidden = showAll
        ? !expanded && index >= previewSize
        : course.dataset.category !== theme;
    });
    toggle.hidden = !showAll || courses.length <= previewSize;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show fewer courses' : 'View all courses';
  }

  buttons.forEach(button => {
    const theme = button.dataset.filter;
    const count = Array.from(courses).filter(course =>
      theme === 'all' || course.dataset.category === theme
    ).length;
    button.hidden = count === 0;
    button.append(` (${count})`);
    button.addEventListener('click', () => showCourses(theme));
  });

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    showCourses('all', !expanded);
    if (expanded) bar.scrollIntoView({ block: 'center' });
  });

  showCourses('all');
  bar.hidden = false;
}

initCourseFilters();

/* ──────────────────────────────────
   Smooth scroll offset for fixed nav
   ────────────────────────────────── */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-height')) || 68;
    window.scrollTo({
      top: target.offsetTop - offset,
      behavior: 'smooth'
    });
  });
});
