/** Cabeçalho (transparente sobre a capa), menu em tela cheia e barra fixa de agendamento. */
export function initNavigation() {
  const year = document.getElementById('current-year');
  if (year) year.textContent = new Date().getFullYear();

  const header = document.getElementById('site-header');
  const sentinel = document.getElementById('hero-sentinel');
  const sticky = document.getElementById('sticky-cta');
  const closing = document.getElementById('contato');
  const footer = document.querySelector('.site-footer');

  let pastHero = false;
  let nearEnd = false;

  const setSticky = () => {
    if (!sticky) return;
    const visible = pastHero && !nearEnd;
    sticky.classList.toggle('is-visible', visible);
    sticky.setAttribute('aria-hidden', String(!visible));
    sticky.querySelectorAll('a').forEach((b) => { b.tabIndex = visible ? 0 : -1; });
  };

  const onScroll = () => {
    header?.classList.toggle('is-solid', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    if (sentinel) {
      new IntersectionObserver(([entry]) => {
        pastHero = entry.boundingClientRect.top < 0;
        setSticky();
      }).observe(sentinel);
    }
    const endTargets = [closing, footer].filter(Boolean);
    const endState = new Map();
    const endObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => endState.set(e.target, e.isIntersecting));
      nearEnd = Array.from(endState.values()).some(Boolean);
      setSticky();
    }, { threshold: 0.15 });
    endTargets.forEach((t) => endObserver.observe(t));
  }

  // Menu
  const button = document.getElementById('menu-btn');
  const panel = document.getElementById('menu-panel');
  if (!button || !panel) return;

  const setOpen = (open) => {
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('is-locked', open);
    header?.classList.toggle('is-solid', open || window.scrollY > 40);
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('[data-menu-link], [data-wa]')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && panel.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
}
