/**
 * All interaction and motion logic in one small module (no libraries).
 * Animates only transform / opacity / clip-path. Respects reduced motion.
 */
declare global {
  interface Window {
    __fcMotion?: boolean;
  }
}
window.__fcMotion = true;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop = window.matchMedia('(min-width: 64rem)');
/** Width at which the header shows its full nav instead of the menu button (see Header.astro). */
const headerNav = window.matchMedia('(min-width: 80rem)');

/* ───────── Reveals ───────── */
function initReveals() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Also reveal anything already scrolled past (fast scroll, anchor jumps).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  // A fully clipped element has no visible area, so IntersectionObserver never
  // reports it. Watch the parent instead and reveal the clipped child.
  const clipIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) continue;
        entry.target.querySelectorAll(':scope > [data-reveal="clip"]').forEach((c) => c.classList.add('is-in'));
        clipIo.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );
  items.forEach((el) => {
    if (el.dataset.reveal === 'clip' && el.parentElement) clipIo.observe(el.parentElement);
    else io.observe(el);
  });
}

/* ───────── Header: solid on scroll, hide on scroll down ───────── */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY && y > window.innerHeight * 0.6;
    if (!header.classList.contains('is-open')) header.classList.toggle('is-hidden', goingDown);
    lastY = y;
    ticking = false;
  };
  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  // Keyboard users tabbing into a hidden header bring it back.
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));

  // Underline the nav item for the section in view.
  const links = [...header.querySelectorAll<HTMLAnchorElement>('.header__link')].filter((a) => a.hash);
  const sections = links
    .map((a) => (a.hash && a.pathname === location.pathname ? document.querySelector<HTMLElement>(a.hash) : null))
    .filter((s): s is HTMLElement => !!s);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          links.forEach((a) => a.setAttribute('aria-current', String(a.hash === `#${e.target.id}`)));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => spy.observe(s));
  }
}

/* ───────── Full-screen mobile menu ───────── */
function initMenu() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!header || !toggle || !menu) return;
  const label = toggle.querySelector<HTMLElement>('.header__toggle-text');
  let closeTimer: number | undefined;

  const setOpen = (open: boolean) => {
    window.clearTimeout(closeTimer);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = (open ? label.dataset.closeLabel : label.dataset.openLabel) ?? '';
    header.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      menu.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    } else {
      menu.classList.remove('is-open');
      closeTimer = window.setTimeout(() => (menu.hidden = true), reduceMotion.matches ? 0 : 600);
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
    // Keep focus inside the open menu (toggle + menu links).
    if (e.key === 'Tab' && toggle.getAttribute('aria-expanded') === 'true') {
      const focusables = [toggle, ...menu.querySelectorAll<HTMLElement>('a')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
  headerNav.addEventListener('change', (e) => e.matches && setOpen(false));
}

/* ───────── Subtle parallax (desktop, motion allowed) ───────── */
function initParallax() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-parallax]')].filter((el) => el.dataset.parallax);
  if (!els.length) return;
  let active = false;
  let ticking = false;
  const visible = new Set<HTMLElement>();

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.add(e.target as HTMLElement);
      else visible.delete(e.target as HTMLElement);
    }
    request();
  });

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    visible.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax ?? '0');
      const rect = el.parentElement!.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  };
  const request = () => {
    if (active && !ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  const setActive = () => {
    active = desktop.matches && !reduceMotion.matches;
    if (active) {
      els.forEach((el) => io.observe(el));
      request();
    } else {
      io.disconnect();
      visible.clear();
      els.forEach((el) => (el.style.transform = ''));
    }
  };
  setActive();
  desktop.addEventListener('change', setActive);
  reduceMotion.addEventListener('change', setActive);
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
}

/* ───────── Services: sticky stage (desktop) + swipe progress (mobile) ───────── */
function initShowcase() {
  const root = document.querySelector<HTMLElement>('[data-showcase]');
  if (!root) return;
  const items = [...root.querySelectorAll<HTMLElement>('[data-showcase-item]')];
  const slides = [...root.querySelectorAll<HTMLElement>('[data-stage-slide]')];
  const current = root.querySelector<HTMLElement>('[data-stage-current]');
  const tagEl = root.querySelector<HTMLElement>('[data-stage-tag]');
  const tagsTpl = root.querySelector<HTMLTemplateElement>('[data-stage-tags]');
  const tags: string[] = tagsTpl ? JSON.parse(tagsTpl.innerHTML) : [];
  const pad = (n: number) => String(n + 1).padStart(2, '0');
  let activeIndex = -1;

  const setActive = (i: number) => {
    if (i === activeIndex) return;
    activeIndex = i;
    items.forEach((el, k) => el.classList.toggle('is-active', k === i));
    slides.forEach((el, k) => el.classList.toggle('is-active', k === i));
    if (current) current.textContent = pad(i);
    if (tagEl && tags[i]) tagEl.textContent = tags[i];
  };

  // Desktop: the item crossing the middle of the viewport becomes active.
  const io = new IntersectionObserver(
    (entries) => {
      if (!desktop.matches) return;
      for (const e of entries) if (e.isIntersecting) setActive(items.indexOf(e.target as HTMLElement));
    },
    { rootMargin: '-48% 0px -48% 0px' },
  );
  items.forEach((el) => io.observe(el));
  items.forEach((el, i) => {
    el.addEventListener('pointerenter', () => desktop.matches && setActive(i));
    el.addEventListener('focusin', () => setActive(i));
  });

  // Warm the stage images once the section approaches so crossfades never show a blank frame.
  const warm = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting) || !desktop.matches) return;
      slides.forEach((s) => s.querySelector('img')?.setAttribute('loading', 'eager'));
      warm.disconnect();
    },
    { rootMargin: '600px 0px' },
  );
  warm.observe(root);

  // Mobile: progress for the horizontal gallery.
  const track = root.querySelector<HTMLElement>('[data-showcase-track]');
  const bar = root.querySelector<HTMLElement>('[data-progress-bar]');
  const count = root.querySelector<HTMLElement>('[data-progress-current]');
  if (track && bar) {
    let ticking = false;
    const update = () => {
      ticking = false;
      if (desktop.matches) return;
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      const n = items.length;
      bar.style.transform = `scaleX(${(1 + ratio * (n - 1)) / n})`;
      const idx = Math.min(n - 1, Math.round(ratio * (n - 1)));
      if (count) count.textContent = pad(idx);
    };
    track.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
  }
  setActive(0);
}

/* ───────── Mobile sticky WhatsApp bar ───────── */
function initStickyCta() {
  const bar = document.querySelector<HTMLElement>('[data-sticky-cta]');
  const link = bar?.querySelector<HTMLElement>('[data-sticky-link]');
  const hero = document.querySelector<HTMLElement>('.hero, [data-hero]');
  if (!bar || !link || !hero || !('IntersectionObserver' in window)) return;
  let pastHero = false;
  const zones = new Set<Element>();
  const render = () => {
    const show = pastHero && zones.size === 0;
    bar.classList.toggle('is-visible', show);
    link.tabIndex = show ? 0 : -1;
    link.setAttribute('aria-hidden', String(!show));
  };
  new IntersectionObserver(([e]) => {
    pastHero = !e.isIntersecting;
    render();
  }).observe(hero);
  const zoneIo = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? zones.add(e.target) : zones.delete(e.target);
    render();
  });
  document.querySelectorAll('[data-cta-zone]').forEach((z) => zoneIo.observe(z));
}

initReveals();
initHeader();
initMenu();
initParallax();
initShowcase();
initStickyCta();

export {};
