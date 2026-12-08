/**
 * Meta Pixel helper for safe SPA event tracking.
 * Pixel ID is configured via VITE_META_PIXEL_ID in .env.
 */

export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || '';

/**
 * Safely fire a Meta Pixel standard event.
 * Guards against missing fbq (e.g. ad blockers or SSR).
 */
export function trackEvent(eventName, params) {
  try {
    if (typeof window === 'undefined' || typeof window.fbq !== 'function') {
      return;
    }
    if (params && Object.keys(params).length > 0) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  } catch (err) {
    console.warn('[MetaPixel] Failed to track event:', eventName, err);
  }
}

export function trackPageView() {
  trackEvent('PageView');
}
