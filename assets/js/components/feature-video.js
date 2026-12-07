/**
 * Vídeos em destaque ([data-autoplay-video]): tocam sem som quando aparecem na tela
 * e pausam quando saem. Tocar no vídeo liga ou desliga o som.
 * Com "reduzir movimento", só começam quando a pessoa toca.
 */
export function initFeatureVideos() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-autoplay-video]').forEach((video) => {
    const figure = video.closest('figure');
    let inView = false;
    let started = !reducedMotion;

    const play = () => {
      if (video.preload === 'none') video.preload = 'auto';
      video.play().catch(() => {});
    };

    const sync = () => {
      if (inView && started && !document.hidden) play();
      else if (!video.paused) video.pause();
    };

    const setSoundState = () => {
      figure?.classList.toggle('has-sound', !video.muted);
      video.setAttribute('aria-label', video.muted
        ? 'Vídeo da Formação Epiladora VIP, sem som. Toque para ligar o som.'
        : 'Vídeo da Formação Epiladora VIP, com som. Toque para desligar o som.');
    };

    video.addEventListener('click', () => {
      if (!started) {
        started = true;
        video.muted = false;
      } else {
        video.muted = !video.muted;
      }
      setSoundState();
      play();
    });

    video.tabIndex = 0;
    video.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        video.click();
      }
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      }, { threshold: 0.5 }).observe(video);
    }
    document.addEventListener('visibilitychange', sync);
    setSoundState();
  });
}
