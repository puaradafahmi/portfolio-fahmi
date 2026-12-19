(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<div class="scroll-progress__bar"></div>';
  document.body.prepend(progress);
  const progressBar = progress.firstElementChild;

  const topButton = document.createElement('button');
  topButton.className = 'back-to-top';
  topButton.type = 'button';
  topButton.setAttribute('aria-label', 'Kembali ke atas');
  topButton.title = 'Kembali ke atas';
  topButton.textContent = '↑';
  document.body.append(topButton);
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));

  const revealTargets = document.querySelectorAll(
    '.section-label, .about-content, .profile-image, .expertise h2, .section-intro, .service, .works-heading, .project, .statement > *, .contact > *'
  );
  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    // Keep all section entrances vertical for a consistent slide language.
    element.dataset.slide = 'from-bottom';
    if (element.matches('.section-label,.works-heading')) element.dataset.slide = 'from-top';
    if (element.classList.contains('service')) element.style.transitionDelay = (index % 5) * 65 + 'ms';
    if (element.classList.contains('project')) element.style.transitionDelay = (index % 3) * 100 + 'ms';
  });

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    revealTargets.forEach(element => observer.observe(element));
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }

  const navLinks = [...document.querySelectorAll('.navbar nav a[href^="#"]')];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(section => navObserver.observe(section));
  }

  let ticking = false;
  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progressBar.style.width = (ratio * 100).toFixed(2) + '%';
    topButton.classList.toggle('is-visible', window.scrollY > 500);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { window.requestAnimationFrame(updateScrollUI); ticking = true; }
  }, { passive: true });
  updateScrollUI();

  if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const hero = document.querySelector('.hero');
    const orbit = document.querySelector('.hero-orbit');
    if (hero && orbit) {
      hero.addEventListener('pointermove', event => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        orbit.style.transform = 'translate3d(' + (x * -15).toFixed(1) + 'px,' + (y * -13).toFixed(1) + 'px,0) rotateY(' + (x * 5).toFixed(1) + 'deg) rotateX(' + (y * -4).toFixed(1) + 'deg)';
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { orbit.style.transform = ''; });
    }

    document.querySelectorAll('.project').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty('--pointer-x', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--pointer-y', (y * 100).toFixed(1) + '%');
        card.style.transform = 'perspective(900px) rotateX(' + ((.5 - y) * 4).toFixed(2) + 'deg) rotateY(' + ((x - .5) * 5).toFixed(2) + 'deg) translateY(-5px)';
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  });
})();