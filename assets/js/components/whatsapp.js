import { SITE_CONFIG, WHATSAPP_MESSAGES } from '../config/site.js';

export function whatsappUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Cada elemento com data-wa abre o WhatsApp da Yara com a mensagem correspondente. */
export function initWhatsappLinks() {
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const key = link.dataset.wa;
    if (key === 'grupo-vip' && SITE_CONFIG.grupoVipUrl) {
      link.href = SITE_CONFIG.grupoVipUrl;
      return;
    }
    const message = WHATSAPP_MESSAGES[key] || WHATSAPP_MESSAGES.geral;
    link.href = whatsappUrl(message);
  });
}
