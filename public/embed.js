/**
 * PharmaTrace Cross-Site Embeddable Verification SDK
 * Allows hospitals, pharmacies, e-prescribing portals, and supply chain partners
 * to embed real-time GS1 digital twin & cold-chain verifications into any web application.
 */
(function () {
  function initVerifier() {
    const containers = document.querySelectorAll('[data-pharmatrace-verify]');
    if (!containers || containers.length === 0) {
      const fallback = document.getElementById('pharmatrace-verifier');
      if (fallback) setupIframe(fallback);
      return;
    }

    containers.forEach(setupIframe);
  }

  function setupIframe(el) {
    if (el.dataset.initialized) return;
    el.dataset.initialized = 'true';

    const serial = el.getAttribute('data-serial') || '';
    const height = el.getAttribute('data-height') || '490px';
    const baseUrl = document.currentScript
      ? new URL(document.currentScript.src).origin
      : window.location.origin;

    const iframe = document.createElement('iframe');
    iframe.src = `${baseUrl}/embed/verify?serial=${encodeURIComponent(serial)}`;
    iframe.style.width = '100%';
    iframe.style.height = height;
    iframe.style.border = '1px solid rgba(255, 255, 255, 0.08)';
    iframe.style.borderRadius = '12px';
    iframe.style.backgroundColor = '#0b0d14';
    iframe.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.5)';
    iframe.style.overflow = 'hidden';
    iframe.title = 'PharmaTrace GxP Digital Twin Verifier';
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('allow', 'camera; clipboard-write');

    el.innerHTML = '';
    el.appendChild(iframe);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initVerifier);
  } else {
    initVerifier();
  }
})();
