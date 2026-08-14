const hero = document.querySelector('.hero');
const frog = document.querySelector('.hero-character');
const brickCursor = document.querySelector('.brick-cursor');
const scrollBricks = document.querySelectorAll('.scroll-brick');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const mobileViewport = window.matchMedia('(max-width: 900px)');
const copyCaButton = document.querySelector('.copy-ca');

/**
 * Keeps the frog and surrounding transparent bricks in one shared pointer scene. The CSS
 * variables make the neutral state deterministic and avoid competing animation owners.
 */
if (hero && !reducedMotion.matches) {
  let frame = 0;

  hero.addEventListener('pointermove', (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      hero.style.setProperty('--mx', x.toFixed(3));
      hero.style.setProperty('--my', y.toFixed(3));

      if (frog) {
        frog.style.setProperty('--frog-x', `${(x * 18).toFixed(1)}px`);
        frog.style.setProperty('--frog-y', `${(y * 13).toFixed(1)}px`);
        frog.style.setProperty('--frog-rotate', `${(x * 2.2).toFixed(2)}deg`);
      }
    });
  });

  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--mx', '0');
    hero.style.setProperty('--my', '0');
    frog?.style.removeProperty('--frog-x');
    frog?.style.removeProperty('--frog-y');
    frog?.style.removeProperty('--frog-rotate');
  });
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealTargets = document.querySelectorAll('.section-head, .story-photo, .story-panel, .timeline-card, .how-to-buy h2, .buy-steps li, .community-inner, .specimen-banner h2, .specimen-banner figure');

  revealTargets.forEach((target, index) => {
    target.classList.add('reveal-item');
    target.style.setProperty('--reveal-index', String(index % 4));
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -7% 0px' });

  revealTargets.forEach((target) => revealObserver.observe(target));
}

/**
 * Copies only the address value, leaving the visual "CA:" label in place. The status text
 * is deliberately transient so repeated copies remain clear to keyboard and screen-reader users.
 */
if (copyCaButton) {
  copyCaButton.addEventListener('click', async () => {
    const targetId = copyCaButton.dataset.copyTarget;
    const contractText = document.getElementById(targetId)?.textContent?.replace(/^CA:\s*/i, '').trim();
    const status = copyCaButton.parentElement?.querySelector('.copy-status');
    if (!contractText || !status) return;

    try {
      await navigator.clipboard.writeText(contractText);
      copyCaButton.textContent = 'Copied';
      status.textContent = 'Address copied';
    } catch {
      status.textContent = 'Copy unavailable';
    }

    window.setTimeout(() => {
      copyCaButton.textContent = 'Copy';
      status.textContent = '';
    }, 1800);
  });
}

/**
 * Gives each isolated section brick its own shallow parallax path. Values stay clamped so
 * decorative objects cannot cross into the hero, community section, or footer while scrolling.
 */
if (scrollBricks.length && !reducedMotion.matches) {
  let brickScrollFrame = 0;

  const updateScrollBricks = () => {
    const viewportCenter = window.scrollY + window.innerHeight / 2;
    const isMobile = mobileViewport.matches;
    const maxShift = isMobile ? 62 : 125;

    scrollBricks.forEach((brick) => {
      const section = brick.closest('section');
      if (!section) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const normalizedPosition = (viewportCenter - sectionTop) / section.offsetHeight - 0.5;
      const speed = Number(brick.dataset.scrollSpeed || 0);
      const shift = Math.max(-maxShift, Math.min(maxShift, normalizedPosition * speed * (isMobile ? 150 : 210)));
      brick.style.setProperty('--scroll-shift', `${shift.toFixed(2)}px`);
    });

    if (isMobile) {
      // Phone motion is deliberately capped and transform-only so it adds depth without
      // changing the hero's document flow or pushing controls outside the viewport.
      const frogShift = Math.max(-18, Math.min(18, window.scrollY * -0.028));
      const titleShift = Math.max(-8, Math.min(8, window.scrollY * -0.012));
      document.documentElement.style.setProperty('--mobile-frog-shift', `${frogShift.toFixed(2)}px`);
      document.documentElement.style.setProperty('--mobile-title-shift', `${titleShift.toFixed(2)}px`);
    } else {
      document.documentElement.style.removeProperty('--mobile-frog-shift');
      document.documentElement.style.removeProperty('--mobile-title-shift');
    }

    brickScrollFrame = 0;
  };

  window.addEventListener('scroll', () => {
    if (!brickScrollFrame) brickScrollFrame = window.requestAnimationFrame(updateScrollBricks);
  }, { passive: true });

  window.addEventListener('resize', updateScrollBricks);
  updateScrollBricks();
}

/**
 * A real brick render follows fine pointers in place of the system cursor. It remains hidden
 * for touch and reduced-motion users so the interaction never obscures tap targets.
 */
if (brickCursor && precisePointer.matches && !reducedMotion.matches) {
  let cursorFrame = 0;
  let cursorReady = false;
  let cursorX = 0;
  let cursorY = 0;
  let targetX = 0;
  let targetY = 0;

  const renderCursor = () => {
    cursorX += (targetX - cursorX) * 0.48;
    cursorY += (targetY - cursorY) * 0.48;
    brickCursor.style.setProperty('--cursor-x', `${cursorX.toFixed(2)}px`);
    brickCursor.style.setProperty('--cursor-y', `${cursorY.toFixed(2)}px`);

    if (Math.abs(targetX - cursorX) > 0.1 || Math.abs(targetY - cursorY) > 0.1) {
      cursorFrame = window.requestAnimationFrame(renderCursor);
      return;
    }

    cursorX = targetX;
    cursorY = targetY;
    brickCursor.style.setProperty('--cursor-x', `${cursorX}px`);
    brickCursor.style.setProperty('--cursor-y', `${cursorY}px`);
    cursorFrame = 0;
  };

  window.addEventListener('pointermove', (event) => {
    targetX = event.clientX;
    targetY = event.clientY;

    // First contact snaps into place; subsequent motion uses a short, stable interpolation.
    if (!cursorReady) {
      cursorX = targetX;
      cursorY = targetY;
      cursorReady = true;
    }

    brickCursor.classList.add('is-active');
    if (!cursorFrame) cursorFrame = window.requestAnimationFrame(renderCursor);
  });

  window.addEventListener('pointerdown', () => brickCursor.classList.add('is-clicking'));
  window.addEventListener('pointerup', () => brickCursor.classList.remove('is-clicking'));
  document.documentElement.addEventListener('mouseleave', () => {
    brickCursor.classList.remove('is-active');
    cursorReady = false;
    window.cancelAnimationFrame(cursorFrame);
    cursorFrame = 0;
  });

  document.querySelectorAll('a').forEach((link) => {
    link.addEventListener('pointerenter', () => brickCursor.classList.add('is-link'));
    link.addEventListener('pointerleave', () => brickCursor.classList.remove('is-link'));
  });
}
