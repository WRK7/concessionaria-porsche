const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

const siteLoader = document.querySelector('.site-loader');
const loaderWord = document.querySelector('.loader-wrapper');
let loaderHasChangedWord = false;

const setLoaderWord = (word) => {
  if (!loaderWord) return;

  loaderWord.dataset.loaderWord = word;
  loaderWord.setAttribute('aria-label', word);
  loaderWord.querySelectorAll('.loader-letter').forEach((letter) => letter.remove());

  [...word].forEach((character, index) => {
    const letter = document.createElement('span');
    letter.className = 'loader-letter';
    letter.style.setProperty('--letter-index', index);
    letter.textContent = character;
    loaderWord.insertBefore(letter, loaderWord.querySelector('.loader'));
  });
};

const loaderWordTimer = window.setTimeout(() => {
  if (siteLoader?.classList.contains('site-loader--leaving')) return;

  loaderHasChangedWord = true;
  setLoaderWord('PORSCHE');
}, 1200);

const dismissLoader = () => {
  window.clearTimeout(loaderWordTimer);

  const visibleFor = loaderHasChangedWord ? 350 : 700;
  window.setTimeout(() => {
    document.body.classList.remove('is-loading');
    siteLoader?.classList.add('site-loader--leaving');
  }, visibleFor);
};

if (document.readyState === 'complete') {
  dismissLoader();
} else {
  window.addEventListener('load', dismissLoader, { once: true });
}

const statementNodes = document.querySelectorAll('.statement-node');

const placeStatementNode = (node, withDelay = false) => {
  node.style.setProperty('--node-x', `${8 + Math.random() * 84}%`);
  node.style.setProperty('--node-y', `${12 + Math.random() * 76}%`);
  if (withDelay) node.style.setProperty('--node-delay', `${Math.random() * -5}s`);
};

statementNodes.forEach((node) => {
  placeStatementNode(node, true);
  node.addEventListener('animationiteration', () => placeStatementNode(node));
});

document.addEventListener('mousemove', (event) => {
  if (!cursor || !follower) return;

  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;

  window.setTimeout(() => {
    follower.style.left = `${event.clientX}px`;
    follower.style.top = `${event.clientY}px`;
  }, 100);
});

document.querySelectorAll('a, button').forEach((element) => {
  element.addEventListener('mouseenter', () => {
    cursor?.classList.add('active');
    follower?.classList.add('active');
  });

  element.addEventListener('mouseleave', () => {
    cursor?.classList.remove('active');
    follower?.classList.remove('active');
  });
});

const mobileToggle = document.querySelector('.mobile-toggle');
const navLinks = document.querySelector('.nav-links');

mobileToggle?.addEventListener('click', () => {
  mobileToggle.classList.toggle('active');
  navLinks?.classList.toggle('active');
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function handleAnchorClick(event) {
    event.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));

    target?.scrollIntoView({ behavior: 'smooth' });
    navLinks?.classList.remove('active');
    mobileToggle?.classList.remove('active');
  });
});

const stats = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats');
let statsAnimated = false;

const animateStats = () => {
  if (statsAnimated || !statsSection) return;

  if (statsSection.getBoundingClientRect().top >= window.innerHeight * 0.8) return;

  statsAnimated = true;
  stats.forEach((stat) => {
    const target = Number.parseInt(stat.dataset.value, 10);
    let current = 0;
    const increment = target / 50;
    const timer = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        window.clearInterval(timer);
      }
      stat.textContent = Math.floor(current);
    }, 30);
  });
};

window.addEventListener('scroll', animateStats, { passive: true });
animateStats();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('revealed');
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
);

document.querySelectorAll('.service-item, .work-card, .value-item').forEach((element) => observer.observe(element));

const cinematicSection = document.querySelector('.cinematic');
const cinematicSticky = document.querySelector('.cinematic-sticky');
const cinematicVideo = document.querySelector('.cinematic-video');
const cinematicTitle = document.querySelector('.cinematic-title');
const cinematicMetrics = document.querySelector('.cinematic-metrics');

const updateCinematic = () => {
  if (!cinematicSection || !cinematicVideo) return;

  const rect = cinematicSection.getBoundingClientRect();
  const scrollable = cinematicSection.offsetHeight - window.innerHeight;
  const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

  if (cinematicTitle) {
    cinematicTitle.style.transform = `translateY(${progress * -18}vh) scale(${1 - progress * 0.18})`;
    cinematicTitle.style.opacity = String(1 - progress * 0.55);
  }

  if (cinematicMetrics) {
    cinematicMetrics.style.opacity = String(Math.min(Math.max((progress - 0.08) * 1.4, 0), 1));
  }

  cinematicSticky?.style.setProperty('--cinematic-opacity', String(1 - progress * 0.35));
};

cinematicVideo?.addEventListener('loadedmetadata', updateCinematic);
window.addEventListener('scroll', updateCinematic, { passive: true });
window.addEventListener('resize', updateCinematic);
updateCinematic();
