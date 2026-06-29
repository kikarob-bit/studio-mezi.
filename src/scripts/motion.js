import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  initCursor();
  initProjectGalleries();
  initMobileNav();

  const lenis = new Lenis({
    duration: 1.35,
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.8,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  gsap.fromTo(
    '.hero__logo',
    { y: 48, opacity: 0, scale: 0.94, filter: 'invert(1) contrast(1.18) blur(12px)' },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      filter: 'invert(1) contrast(1.18) blur(0px) drop-shadow(0 0 28px rgba(255, 116, 58, 0.16))',
      duration: 1.6,
      ease: 'power4.out',
      delay: 0.12,
    },
  );

  gsap.fromTo(
    '.hero .line .word, .hero .reveal',
    { y: 34, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1.15,
      ease: 'power3.out',
      stagger: 0.08,
      delay: 0.55,
    },
  );

  gsap.to('[data-parallax]', {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.utils.toArray('.section').forEach((section) => {
    gsap.fromTo(
      section.querySelectorAll('.reveal'),
      { y: 56, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.15,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
        },
      },
    );
  });

  gsap.utils.toArray('.line').forEach((line) => {
    gsap.fromTo(
      line.querySelectorAll('.word'),
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.035,
        scrollTrigger: {
          trigger: line,
          start: 'top 82%',
        },
      },
    );
  });

  gsap.utils.toArray('.project').forEach((project) => {
    const images = project.querySelectorAll('[data-gallery-image]');
    const words = project.querySelectorAll('.word');

    gsap.fromTo(
      images,
      { scale: 1.16 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: project,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );

    gsap.fromTo(
      words,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.04,
        scrollTrigger: {
          trigger: project,
          start: 'top 55%',
        },
      },
    );
  });
}

function initMobileNav() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('[data-menu-toggle]');
  const links = document.querySelectorAll('.nav a');

  if (!header || !toggle) return;

  const setOpen = (isOpen) => {
    header.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Zavřít navigaci' : 'Otevřít navigaci');
  };

  toggle.addEventListener('click', () => {
    setOpen(!header.classList.contains('is-open'));
  });

  links.forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initProjectGalleries() {
  document.querySelectorAll('[data-project-gallery]').forEach((gallery) => {
    const images = [...gallery.querySelectorAll('[data-gallery-image]')];
    const prev = gallery.querySelector('[data-gallery-prev]');
    const next = gallery.querySelector('[data-gallery-next]');
    const count = gallery.querySelector('[data-gallery-count]');

    if (images.length < 2 || !prev || !next || !count) return;

    let activeIndex = 0;

    const update = (direction) => {
      activeIndex = (activeIndex + direction + images.length) % images.length;

      images.forEach((image, index) => {
        image.classList.toggle('is-active', index === activeIndex);
      });

      count.textContent = `${activeIndex + 1} / ${images.length}`;
    };

    prev.addEventListener('click', () => update(-1));
    next.addEventListener('click', () => update(1));
  });
}

function initCursor() {
  const cursor = document.querySelector('.cursor');
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  if (!cursor || !finePointer) return;

  const quickX = gsap.quickTo(cursor, 'x', { duration: 0.55, ease: 'power3.out' });
  const quickY = gsap.quickTo(cursor, 'y', { duration: 0.55, ease: 'power3.out' });

  window.addEventListener('pointermove', (event) => {
    quickX(event.clientX);
    quickY(event.clientY);
  });

  document.querySelectorAll('a, button, input, textarea, .service-card, .project').forEach((element) => {
    element.addEventListener('pointerenter', () => cursor.classList.add('is-active'));
    element.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  });
}
