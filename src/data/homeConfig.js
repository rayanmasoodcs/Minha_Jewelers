/**
 * Home Page Content Configuration & Admin Sync
 * Manages editorial promo banners, section titles, and gallery images.
 * Editable from Admin Panel -> Site Content -> Home Page.
 */

const STORAGE_KEY = 'mj_home_content';

export const DEFAULT_HOME_CONTENT = {
  promoBanners: [
    {
      id: 'bridal-heritage',
      eyebrow: 'The Bridal Atelier',
      title: 'Heirloom Bridal &',
      italicWord: 'Festive Sets',
      subtitle: 'Hand-set kundan, polki, and 18k gold-dipped bridal ensembles crafted for luminous celebrations.',
      ctaText: 'Explore Bridal Sets',
      ctaLink: '/shop?category=bridal-sets',
      image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 'everyday-gold',
      eyebrow: 'Demi-Fine Essentials',
      title: 'Sculpted 18k Gold',
      italicWord: 'Everyday Icons',
      subtitle: 'Water-resistant, tarnish-protected rings, pendants, and chains designed to layer effortlessly.',
      ctaText: 'Shop Necklaces & Chains',
      ctaLink: '/shop?category=necklaces',
      image: 'https://images.unsplash.com/photo-1611591475824-340801a23864?q=80&w=1600&auto=format&fit=crop',
    },
    {
      id: 'bangles-craft',
      eyebrow: 'Artisan Silhouettes',
      title: 'Graceful Bangles &',
      italicWord: 'Handcrafted Bracelets',
      subtitle: 'Delicate cuffs, heritage kadas, and anklets finished in warm antique gold.',
      ctaText: 'Discover Bangles',
      ctaLink: '/shop?category=bangles',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1600&auto=format&fit=crop',
    },
  ],
  trendingEyebrow: 'Curated Selection',
  trendingTitle: 'Trending',
  trendingItalic: 'Now',
  philosophyEyebrow: 'Our Philosophy',
  philosophyTitle: 'Designed for',
  philosophyItalic: 'quiet mornings',
  philosophyTitleEnd: 'and enduring confidence.',
  philosophyBody:
    "We believe everyday jewelry shouldn't be fragile, nor should it lose its golden warmth after a summer afternoon. Each piece is cast in hypoallergenic metals and coated with resilient microscopic sealants.",
  galleryImages: [
    '/images/products/gold-tone-pearlescent-centre-ring.jpeg',
    '/images/products/amber-clear-stone-flower-stud-earrings.jpeg',
    '/images/products/gold-floral-circle-pendant-necklace.jpeg',
    '/images/products/emerald-green-pearl-border-kangan-pair.jpeg',
    '/images/products/clear-crystal-flower-stud-earrings.jpeg',
    '/images/products/antique-gold-floral-kangan-set.jpeg',
    '/images/products/pink-centre-pave-star-stud-earrings.jpeg',
    '/images/products/silver-floral-pendant-stud-set.jpeg',
    '/images/products/pearl-style-heart-ring.jpeg',
    '/images/products/midnight-blue-pearl-kangan-pair.jpeg',
  ],
};

export function getHomeContent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_HOME_CONTENT;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_HOME_CONTENT,
      ...parsed,
      promoBanners:
        Array.isArray(parsed.promoBanners) && parsed.promoBanners.length > 0
          ? parsed.promoBanners
          : DEFAULT_HOME_CONTENT.promoBanners,
      galleryImages:
        Array.isArray(parsed.galleryImages) && parsed.galleryImages.length > 0
          ? parsed.galleryImages
          : DEFAULT_HOME_CONTENT.galleryImages,
    };
  } catch {
    return DEFAULT_HOME_CONTENT;
  }
}

export function saveHomeContent(content) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota errors
  }
}
