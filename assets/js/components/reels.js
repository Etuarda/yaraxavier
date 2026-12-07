/**
 * Vídeos dos reels: tocam sozinhos quando o item ativo está visível.
 * Tocar no vídeo pausa ou retoma. Com "reduzir movimento", só tocam ao tocar.
 */
export function initReels() {
  const carousel = document.getElementById('reels');
  if (!carousel) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = Array.from(carousel.querySelectorAll('[data-track] > *'));
  let activeSlide = items[0];
  let inView = false;

  const play = (video) => {
    if (video.preload === 'none') video.preload = 'auto';
    video.play().catch(() => {});
  };

  const sync = () => {
    items.forEach((slide) => {
      const video = slide.querySelector('video');
      if (!video) return;
      const shouldPlay = inView && slide === activeSlide && !slide.dataset.userPaused && !reducedMotion;
      if (shouldPlay) play(video);
      else if (!video.paused) video.pause();
    });
  };

  items.forEach((slide) => {
    const video = slide.querySelector('video');
    if (!video) return;
    video.addEventListener('click', () => {
      if (video.paused) {
        delete slide.dataset.userPaused;
        play(video);
      } else {
        slide.dataset.userPaused = 'true';
        video.pause();
      }
    });
  });

  carousel.addEventListener('carousel:change', (event) => {
    activeSlide = event.detail.slide;
    sync();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.35 }).observe(carousel);
  }
}
