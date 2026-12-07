/**
 * Carrossel nativo com scroll-snap, sem botões: passa sozinho e responde ao toque.
 * Estrutura:
 *   [data-carousel data-autoplay="5000"]   (ms; "off" desativa)
 *     [data-count]                          (opcional, "1 / 5")
 *     [data-track] > itens
 *     [data-progress]                       (opcional)
 *
 * - Avança automaticamente e volta ao início no fim.
 * - Deslizar com o dedo, arrastar com o mouse, rolar ou usar as setas do teclado
 *   assume o controle; o avanço retoma sozinho após alguns segundos parado.
 * - Mouse sobre o carrossel pausa (desktop).
 * - Para quando sai da tela ou a aba do navegador fica oculta.
 * - Com "reduzir movimento" ativado no aparelho, não avança sozinho.
 * Emite "carousel:change" com { index, slide }.
 */
const RESUME_AFTER_MS = 4000;
const DEFAULT_INTERVAL = 5000;

export function initCarousels(root = document) {
  root.querySelectorAll('[data-carousel]').forEach(setupCarousel);
}

function setupCarousel(carousel) {
  const track = carousel.querySelector('[data-track]');
  if (!track) return;

  const slides = Array.from(track.children);
  const total = slides.length;
  const count = carousel.querySelector('[data-count]');
  const progress = carousel.querySelector('[data-progress]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = -1;
  let frame = 0;

  slides.forEach((slide, i) => {
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${i + 1} de ${total}`);
  });

  const snapStart = () => parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;
  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const atEnd = () => track.scrollLeft >= maxScroll() - 4;

  const currentIndex = () => {
    const pad = snapStart();
    let closest = 0;
    let min = Infinity;
    slides.forEach((slide, i) => {
      const dist = Math.abs(slide.offsetLeft - pad - track.scrollLeft);
      if (dist < min) { min = dist; closest = i; }
    });
    if (atEnd() && maxScroll() > 0) closest = total - 1;
    return closest;
  };

  const update = () => {
    frame = 0;
    const max = Math.max(1, maxScroll());
    const ratio = Math.min(1, Math.max(0, track.scrollLeft / max));
    if (progress) {
      const min = 1 / total;
      progress.style.transform = `scaleX(${min + (1 - min) * ratio})`;
    }
    const i = currentIndex();
    if (i === index) return;
    index = i;
    if (count) count.textContent = `${i + 1} / ${total}`;
    carousel.dispatchEvent(new CustomEvent('carousel:change', { detail: { index: i, slide: slides[i] } }));
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

  const goTo = (i) => {
    const target = slides[Math.max(0, Math.min(total - 1, i))];
    if (!target) return;
    track.scrollTo({ left: target.offsetLeft - snapStart(), behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  /* ---------- Avanço automático ---------- */
  const setting = carousel.dataset.autoplay;
  const interval = setting === 'off' ? 0 : parseInt(setting, 10) || DEFAULT_INTERVAL;
  const enabled = interval > 0 && total > 1 && !reducedMotion;
  let hovering = false;
  let focusWithin = false;
  let holdUntil = 0;
  let inView = false;
  let timer = 0;

  const canRun = () => !hovering && !focusWithin && !document.hidden && track.offsetParent !== null && Date.now() >= holdUntil;

  function arm() {
    clearTimeout(timer);
    if (!enabled || !inView) return;
    timer = setTimeout(() => {
      if (canRun()) goTo(atEnd() ? 0 : currentIndex() + 1);
      arm();
    }, Math.max(interval, holdUntil - Date.now()));
  }

  const hold = () => {
    holdUntil = Date.now() + RESUME_AFTER_MS;
    arm();
  };

  ['pointerdown', 'wheel', 'touchstart'].forEach((type) => {
    track.addEventListener(type, hold, { passive: true });
  });
  carousel.addEventListener('mouseenter', () => { hovering = true; });
  carousel.addEventListener('mouseleave', () => { hovering = false; hold(); });
  carousel.addEventListener('focusin', () => { focusWithin = true; hold(); });
  carousel.addEventListener('focusout', (event) => {
    if (carousel.contains(event.relatedTarget)) return;
    focusWithin = false;
    hold();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      arm();
    }, { threshold: 0.4 }).observe(track);
  } else {
    inView = true;
  }
  document.addEventListener('visibilitychange', arm);

  /* ---------- Interação ---------- */
  track.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); hold(); goTo(currentIndex() + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); hold(); goTo(currentIndex() - 1); }
  });

  track.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(track);

  enableMouseDrag(track, () => goTo(currentIndex()));

  update();
  arm();
}

/** Arrastar com o mouse no desktop; no toque vale a rolagem nativa. */
function enableMouseDrag(track, settle) {
  let startX = 0;
  let startLeft = 0;
  let moved = false;
  let active = false;

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('a, input')) return;
    active = true;
    moved = false;
    startX = event.clientX;
    startLeft = track.scrollLeft;
  });

  window.addEventListener('pointermove', (event) => {
    if (!active) return;
    const dx = event.clientX - startX;
    if (!moved && Math.abs(dx) > 6) {
      moved = true;
      track.classList.add('is-dragging');
    }
    if (moved) track.scrollLeft = startLeft - dx;
  });

  window.addEventListener('pointerup', () => {
    if (!active) return;
    active = false;
    if (!moved) return;
    track.classList.remove('is-dragging');
    settle();
  });

  track.addEventListener('click', (event) => {
    if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; }
  }, true);
}
