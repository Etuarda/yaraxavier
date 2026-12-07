import { SITE_CONFIG } from '../config/site.js';

const CONSENT_KEY = 'yara-analytics-consent';

export function initAnalytics() {
  const projectId = SITE_CONFIG.clarityProjectId?.trim();
  if (!projectId) return;

  const savedConsent = localStorage.getItem(CONSENT_KEY);
  if (savedConsent === 'accepted') {
    loadClarity(projectId);
    trackLinkClicks();
    return;
  }
  if (savedConsent === 'rejected') return;

  showConsentBanner({
    accept() {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      loadClarity(projectId);
      trackLinkClicks();
    },
    reject() {
      localStorage.setItem(CONSENT_KEY, 'rejected');
    },
  });
}

function loadClarity(projectId) {
  if (window.clarity) return;

  window.clarity = function clarityQueue(...args) {
    (window.clarity.q = window.clarity.q || []).push(args);
  };
  window.clarity('consentv2', {
    ad_Storage: 'denied',
    analytics_Storage: 'granted',
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`;
  document.head.append(script);
}

function trackLinkClicks() {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || !window.clarity) return;

    const whatsappType = link.dataset.wa;
    if (whatsappType) {
      window.clarity('event', `whatsapp_click_${safeName(whatsappType)}`);
      return;
    }

    const url = new URL(link.href, window.location.href);
    if (url.hostname.includes('instagram.com')) {
      window.clarity('event', 'instagram_click');
    } else if (url.origin !== window.location.origin) {
      window.clarity('event', 'external_link_click');
    } else if (url.hash) {
      window.clarity('event', `navigation_${safeName(url.hash.slice(1))}`);
    }
  });
}

function safeName(value) {
  return value.toLowerCase().replace(/[^a-z0-9_-]+/g, '_').slice(0, 50);
}

function showConsentBanner({ accept, reject }) {
  const banner = document.createElement('aside');
  banner.className = 'analytics-consent';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Preferências de privacidade');
  banner.innerHTML = `
    <p><strong>Podemos analisar sua visita?</strong><br>Usamos o Microsoft Clarity para entender cliques e melhorar este site. Nenhuma mensagem do WhatsApp é lida.</p>
    <div class="analytics-consent-actions">
      <button type="button" class="btn btn-line-light" data-consent="reject">Agora não</button>
      <button type="button" class="btn btn-butter" data-consent="accept">Aceitar</button>
    </div>`;

  const close = (callback) => {
    callback();
    banner.remove();
  };
  banner.querySelector('[data-consent="accept"]').addEventListener('click', () => close(accept));
  banner.querySelector('[data-consent="reject"]').addEventListener('click', () => close(reject));
  document.body.append(banner);
}
