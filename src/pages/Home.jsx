import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { PRODUCTS, CATEGORIES, OCCASIONS } from '../data/products';
import { REVIEWS } from '../data/reviews';
import { BRAND } from '../config/brand';
import { getHomeContent } from '../data/homeConfig';
import ProductCard from '../components/ProductCard';
import { Reveal, MaskLines, FadeIn } from '../motion/primitives';
import { ease, dur } from '../motion/tokens';

/* ─── Trust Marquee Strip ─────────────────────────────────────── */
const TRUST_ITEMS = [
  '✦ 10,000+ Pieces Delivered',
  '✦ 4.9★ Average Rating',
  '✦ 7-Day Easy Returns',
  "✦ Lahore's Finest Atelier",
  '✦ Free Delivery on PKR 5,000+',
  '✦ Handcrafted in Pakistan',
  '✦ Secure Payments',
  '✦ Gift Wrapping Available',
];

const DISPLAY_ITEMS = [
  'Fine Jewellery',
  '◆',
  'Artisan Crafted',
  '◆',
  'Demi-Fine Gold',
  '◆',
  'Heritage Kundan',
  '◆',
  'Baroque Pearls',
  '◆',
  'Lahore Atelier',
  '◆',
  'Bridal Collection',
  '◆',
  'Everyday Icons',
  '◆',
];

const CRAFT_ITEMS = [
  'Handpicked in Our Atelier',
  '·',
  'Anti-Tarnish Treated',
  '·',
  'Ethical Sourcing',
  '·',
  'Suede Keepsake Pouch',
  '·',
  'Courier Pickup Returns',
  '·',
  'Luxury Packaging',
  '·',
  'Quality Guaranteed',
  '·',
];

const HERO_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1800&auto=format&fit=crop',
    alt: 'Warm jewelry atelier mood',
  },
  {
    src: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1800&auto=format&fit=crop',
    alt: '18k gold pendant and necklace curation',
  },
  {
    src: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1800&auto=format&fit=crop',
    alt: 'Handcrafted gold jewelry collection',
  },
];

export default function Home() {
  const reduceMotion = useReducedMotion();
  const [homeContent] = useState(() => getHomeContent());
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const heroRef = useRef(null);

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroBgY = useTransform(heroScrollProgress, [0, 1], ['0%', '14%']);
  const heroBgScale = useTransform(heroScrollProgress, [0, 1], [1, 1.06]);
  const heroContentY = useTransform(heroScrollProgress, [0, 1], [0, -40]);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.85], [1, 0.2]);

  // Category & Banner carousels
  const categorySliderRef = useRef(null);
  const newArrivalsRef = useRef(null);
  const [promoIndex, setPromoIndex] = useState(0);
  const [isPromoPaused, setIsPromoPaused] = useState(false);

  // Trending category tabs (Tesoro-inspired tabbed showcase)
  const [activeTrendingCat, setActiveTrendingCat] = useState('all');

  // Bestsellers / Special Offers toggle
  const [activeShowcase, setActiveShowcase] = useState('bestsellers');

  // Occasion tabs & Reviews
  const [activeOccasion, setActiveOccasion] = useState('everyday');
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [reviewDirection, setReviewDirection] = useState(1);
  const [isReviewPaused, setIsReviewPaused] = useState(false);

  const promoBanners = homeContent.promoBanners;

  // Auto-cycle Hero background images every 5.5s
  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  // Auto-advance promo banner every 6s
  useEffect(() => {
    if (reduceMotion || isPromoPaused || promoBanners.length <= 1) return;
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % promoBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reduceMotion, isPromoPaused, promoBanners.length]);

  // Auto-advance reviews every 5.5s (slides right-to-left)
  useEffect(() => {
    if (reduceMotion || isReviewPaused || REVIEWS.length <= 1) return;
    const timer = setInterval(() => {
      setReviewDirection(1);
      setCurrentReviewIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [reduceMotion, isReviewPaused]);

  const nextReview = () => {
    setReviewDirection(1);
    setCurrentReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };
  const prevReview = () => {
    setReviewDirection(-1);
    setCurrentReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };
  const goToReview = (idx) => {
    setReviewDirection(idx >= currentReviewIndex ? 1 : -1);
    setCurrentReviewIndex(idx);
  };

  // Derived product lists from catalog
  const newArrivals = PRODUCTS.filter((p) => p.isNew || p.badge === 'NEW').slice(0, 12);
  const featuredProducts = PRODUCTS.filter((p) => (p.rating || 0) >= 4.8 && p.badge !== 'SALE').slice(0, 4);
  const hotSellingProducts = PRODUCTS.filter((p) => p.isBestseller || p.badge === 'BESTSELLER' || p.badge === 'LOW STOCK').slice(0, 4);
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller || p.badge === 'BESTSELLER').slice(0, 4);
  const saleProducts = PRODUCTS.filter((p) => p.badge === 'SALE' || (p.compareAtPrice && p.compareAtPrice > p.price)).slice(0, 4);
  const occasionProducts = PRODUCTS.filter((p) => p.occasions && p.occasions.includes(activeOccasion)).slice(0, 4);

  const trendingTabs = [
    { id: 'all', name: 'All Trending' },
    { id: 'new-arrivals', name: 'New Arrivals' },
    { id: 'hot-selling', name: 'Hot Selling' },
    { id: 'featured', name: 'Featured Products' },
    ...CATEGORIES.map((c) => ({ id: c.slug, name: c.name })),
  ];

  const trendingProducts =
    activeTrendingCat === 'all'
      ? PRODUCTS.filter((p) => p.isBestseller || p.isNew || p.badge === 'BESTSELLER').slice(0, 8)
      : activeTrendingCat === 'new-arrivals'
      ? PRODUCTS.filter((p) => p.isNew || p.badge === 'NEW').slice(0, 8)
      : activeTrendingCat === 'hot-selling'
      ? PRODUCTS.filter((p) => p.isBestseller || p.badge === 'BESTSELLER' || p.badge === 'LOW STOCK').slice(0, 8)
      : activeTrendingCat === 'featured'
      ? PRODUCTS.filter((p) => (p.rating || 0) >= 4.8).slice(0, 8)
      : PRODUCTS.filter((p) => p.category === activeTrendingCat).slice(0, 8);

  const scrollContainer = (ref, direction, distance = 340) => {
    if (ref.current) {
      const offset = direction === 'left' ? -distance : distance;
      ref.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  const nextPromo = () => setPromoIndex((prev) => (prev + 1) % promoBanners.length);
  const prevPromo = () => setPromoIndex((prev) => (prev - 1 + promoBanners.length) % promoBanners.length);

  const currentPromo = promoBanners[promoIndex] || promoBanners[0];

  return (
    <div className="overflow-hidden bg-ivory">
      {/* 1. HERO SECTION (Design.md Section 5.1 — Animated Multi-Image + Scroll Parallax) */}
      <section ref={heroRef} className="relative h-[410px] sm:h-[430px] lg:h-[440px] xl:h-[460px] flex items-center justify-start overflow-hidden">
        {/* Scroll-Parallax Background Container */}
        <motion.div
          style={reduceMotion ? undefined : { y: heroBgY, scale: heroBgScale }}
          className="absolute inset-0 z-0 bg-deep will-change-transform"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={HERO_IMAGES[heroImageIndex].src}
              src={HERO_IMAGES[heroImageIndex].src}
              alt={HERO_IMAGES[heroImageIndex].alt}
              className="absolute inset-0 w-full h-full object-cover object-center filter brightness-95"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.07 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease },
                scale: { duration: 6.5, ease },
              }}
              fetchpriority="high"
            />
          </AnimatePresence>
          {/* Top dark scrim for header legibility & gentle left-to-right scrim (rgba(10,42,34,0.35) to transparent per Design.md 401) */}
          <div className="absolute inset-0 bg-gradient-to-t from-deep/75 via-deep/40 to-deep/65 lg:bg-gradient-to-r lg:from-deep/85 lg:via-deep/45 lg:to-transparent z-[1]" />
        </motion.div>

        <motion.div
          style={reduceMotion ? undefined : { y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 max-w-page mx-auto px-6 lg:px-12 py-4 w-full will-change-transform"
        >
          <div className="max-w-xl text-ivory">
            {/* Small Label with Gold Rule per Design.md 404 */}
            <div className="flex items-center gap-3 mb-2.5">
              <span className="h-[1px] w-10 bg-gold" />
              <span className="text-[11px] uppercase tracking-label text-champagne font-medium">
                Spring-Lit Craft &bull; 2026 Collection
              </span>
            </div>

            {/* MaskLines Headline: Cormorant 500, Hero size, Ivory, one italic word per Design.md 403 */}
            <MaskLines
              lines={['Pieces you’ll', 'reach for', 'every morning.']}
              className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-normal leading-[1.05] tracking-tight text-ivory mb-3"
              lineClassName="first:not-italic nth-2:italic"
            />

            <p className="font-sans text-sm sm:text-base text-ivory/85 max-w-lg mb-4 leading-relaxed font-light">
              Fine &amp; fashion jewelry crafted in warm 18k gold vermeil, natural baroque pearls, and heritage kundan. Made for slow mornings and luminous evenings.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
              <Link
                to="/shop"
                className="relative overflow-hidden bg-forest text-ivory px-7 py-3 text-xs uppercase tracking-label font-medium group text-center"
              >
                <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
                <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-300 group-hover:text-ink">
                  Shop the Collection <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                to="/about"
                className="text-ivory/90 hover:text-champagne transition-colors text-xs uppercase tracking-label font-medium underline underline-offset-8 text-center sm:text-left py-2"
              >
                Our Story &amp; Craft &rarr;
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Hero Slide Dots */}
        <div className="absolute bottom-8 right-6 lg:right-12 z-10 flex items-center gap-2">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroImageIndex(idx)}
              aria-label={`Hero image ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                heroImageIndex === idx ? 'w-7 bg-gold' : 'w-2 bg-ivory/45 hover:bg-ivory/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 1.5 TRUST / STATS MARQUEE STRIP */}
      <section className="bg-forest overflow-hidden py-3.5 border-b border-champagne/15">
        <div className="animate-marquee whitespace-nowrap inline-flex items-center gap-10">
          {[...TRUST_ITEMS, ...TRUST_ITEMS].map((item, i) => (
            <span
              key={i}
              className={`text-[11px] uppercase tracking-label font-medium ${
                item.startsWith('✦') ? 'text-champagne' : 'text-gold'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 2. NEW ARRIVALS — TOP SECTION RIGHT AFTER HERO (Cream Background: Horizontal Snap Carousel) */}
      <section className="bg-cream py-16 lg:py-24 border-b border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-10 bg-gold" />
                  <span className="text-[11px] uppercase tracking-label text-moss font-medium">
                    Just Unveiled
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                  New <span className="italic">Arrivals</span>
                </h2>
              </div>
            </Reveal>

            <div className="flex items-center gap-4 mt-4 sm:mt-0">
              <Link
                to="/shop?sort=newest"
                className="text-xs uppercase tracking-label text-moss hover:text-forest transition-colors"
              >
                View All &rarr;
              </Link>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => scrollContainer(newArrivalsRef, 'left')}
                  className="w-10 h-10 border border-hairline flex items-center justify-center hover:border-forest text-ink hover:text-forest transition-colors bg-ivory"
                  aria-label="Previous new arrivals"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollContainer(newArrivalsRef, 'right')}
                  className="w-10 h-10 border border-hairline flex items-center justify-center hover:border-forest text-ink hover:text-forest transition-colors bg-ivory"
                  aria-label="Next new arrivals"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={newArrivalsRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none -mx-6 px-6 lg:-mx-12 lg:px-12"
          >
            {newArrivals.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: reduceMotion ? 0 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: dur.base, ease, delay: Math.min(idx * 0.07, 0.42) }}
                className="w-[260px] sm:w-[290px] flex-shrink-0 snap-start"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (Tesoro-inspired Horizontal Category Slider + Design.md Editorial Header) */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-10 bg-gold" />
                  <span className="text-[11px] uppercase tracking-label text-moss font-medium">
                    Shop By Category
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                  Curated by <span className="italic">Silhouette</span>
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/shop"
                  className="text-xs uppercase tracking-label text-moss hover:text-forest transition-colors inline-flex items-center gap-1.5"
                >
                  All Categories <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => scrollContainer(categorySliderRef, 'left', 320)}
                    className="w-9 h-9 border border-hairline flex items-center justify-center hover:border-forest text-ink hover:text-forest transition-colors bg-ivory"
                    aria-label="Scroll categories left"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollContainer(categorySliderRef, 'right', 320)}
                    className="w-9 h-9 border border-hairline flex items-center justify-center hover:border-forest text-ink hover:text-forest transition-colors bg-ivory"
                    aria-label="Scroll categories right"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Horizontal Category Strip across all 11 Catalog Categories */}
          <div
            ref={categorySliderRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0"
          >
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: dur.base, ease, delay: Math.min(idx * 0.05, 0.35) }}
                className="w-[155px] sm:w-[185px] flex-shrink-0 snap-start"
              >
                <Link to={`/shop?category=${cat.slug}`} className="group block text-center">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream border border-hairline group-hover:border-gold transition-colors duration-500">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-luxe group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep/65 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    <span className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-label text-champagne font-medium">
                      {cat.count} Pieces
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-forest font-semibold mt-3 group-hover:text-maroon transition-colors">
                    {cat.name}
                  </h3>
                  <span className="block h-[1px] w-0 bg-gold mx-auto mt-1 transition-all duration-300 ease-luxe group-hover:w-10" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROMOTIONAL EDITORIAL BANNER CAROUSEL (Tesoro-inspired Multi-Slide Showcase) */}
      <section
        className="bg-cream py-12 lg:py-16 border-y border-hairline"
        onMouseEnter={() => setIsPromoPaused(true)}
        onMouseLeave={() => setIsPromoPaused(false)}
      >
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <div className="relative overflow-hidden border border-hairline bg-deep min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPromo.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease }}
                className="absolute inset-0"
              >
                <motion.img
                  src={currentPromo.image}
                  alt={`${currentPromo.title} ${currentPromo.italicWord}`}
                  className="w-full h-full object-cover"
                  initial={{ scale: reduceMotion ? 1 : 1.06 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/65 to-deep/25" />
              </motion.div>
            </AnimatePresence>

            {/* Banner Copy */}
            <div className="relative z-10 max-w-xl px-8 sm:px-14 py-14 text-ivory">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${currentPromo.id}`}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="h-[1px] w-10 bg-gold" />
                    <span className="text-[11px] uppercase tracking-label text-champagne font-medium">
                      {currentPromo.eyebrow}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory font-normal leading-[1.1] mb-4">
                    {currentPromo.title}{' '}
                    <span className="italic text-champagne">{currentPromo.italicWord}</span>
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-ivory/80 font-light leading-relaxed mb-8 max-w-md">
                    {currentPromo.subtitle}
                  </p>
                  <Link
                    to={currentPromo.ctaLink}
                    className="relative inline-block overflow-hidden bg-ivory text-ink px-8 py-3.5 text-xs uppercase tracking-label font-medium group"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-champagne transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
                    <span className="relative z-10 flex items-center gap-2">
                      {currentPromo.ctaText} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            {promoBanners.length > 1 && (
              <>
                <button
                  onClick={prevPromo}
                  aria-label="Previous banner"
                  className="hidden sm:flex absolute right-16 bottom-6 z-20 w-10 h-10 border border-champagne/30 bg-deep/60 backdrop-blur-sm text-ivory items-center justify-center hover:border-gold hover:text-champagne transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextPromo}
                  aria-label="Next banner"
                  className="hidden sm:flex absolute right-4 bottom-6 z-20 w-10 h-10 border border-champagne/30 bg-deep/60 backdrop-blur-sm text-ivory items-center justify-center hover:border-gold hover:text-champagne transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-6 left-8 sm:left-14 z-20 flex items-center gap-2">
                  {promoBanners.map((banner, idx) => (
                    <button
                      key={banner.id}
                      onClick={() => setPromoIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        promoIndex === idx ? 'w-8 bg-gold' : 'w-2 bg-ivory/40 hover:bg-ivory/75'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 4.5 DISPLAY FONT MARQUEE STRIP — between Promo Banner & Trending Now */}
      <section className="bg-deep overflow-hidden py-5 border-y border-champagne/15">
        <div className="animate-marquee-fast whitespace-nowrap inline-flex items-center gap-12">
          {[...DISPLAY_ITEMS, ...DISPLAY_ITEMS].map((item, i) => (
            <span
              key={i}
              className={`font-display text-2xl italic ${
                item === '◆' ? 'text-gold text-base not-italic' : 'text-champagne/70'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 5. TRENDING NOW — CATEGORY TABBED SHOWCASE (Tesoro Signature Tabs Section) */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-[11px] uppercase tracking-label text-moss block mb-2">
                {homeContent.trendingEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                {homeContent.trendingTitle}{' '}
                <span className="italic">{homeContent.trendingItalic}</span>
              </h2>
            </div>
          </Reveal>

          {/* Scrollable Category Tabs with sliding Gold underline */}
          <div className="flex items-center justify-start lg:justify-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none border-b border-hairline pb-3 mb-12 -mx-6 px-6 lg:mx-0 lg:px-0">
            {trendingTabs.map((tab) => {
              const isActive = activeTrendingCat === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTrendingCat(tab.id)}
                  className={`relative pb-3 text-xs uppercase tracking-label font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                    isActive ? 'text-forest' : 'text-moss hover:text-forest'
                  }`}
                >
                  {tab.name}
                  {isActive && (
                    <motion.div
                      layoutId="trendingCategoryTab"
                      transition={{ duration: 0.35, ease }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* 8-Product Responsive Grid with Crossfade */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrendingCat}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              transition={{ duration: 0.35, ease }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
            >
              {trendingProducts.map((product, idx) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease, delay: Math.min(idx * 0.05, 0.3) }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 text-center">
            <Link
              to={activeTrendingCat === 'all' ? '/shop' : `/shop?category=${activeTrendingCat}`}
              className="relative inline-block overflow-hidden bg-forest text-ivory px-10 py-4 text-xs uppercase tracking-label font-medium group"
            >
              <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
              <span className="relative z-10 inline-flex items-center gap-2 transition-colors duration-300 group-hover:text-ink">
                {activeTrendingCat === 'all'
                  ? 'Explore All Pieces'
                  : `View All ${trendingTabs.find((t) => t.id === activeTrendingCat)?.name || ''}`}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PRODUCTS (Ivory: 4-Up Editorial Grid) */}
      <section className="py-20 lg:py-24 bg-ivory border-t border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-10 bg-gold" />
                  <span className="text-[11px] uppercase tracking-label text-moss font-medium">
                    Atelier Selection
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                  Featured <span className="italic">Products</span>
                </h2>
              </div>
            </Reveal>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-label text-moss hover:text-forest transition-colors inline-flex items-center gap-1.5"
            >
              View All Featured <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: reduceMotion ? 0 : idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: dur.base, ease, delay: idx * 0.07 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOT SELLING (Cream: 4-Up Grid of Most Requested Pieces) */}
      <section className="bg-cream py-20 lg:py-24 border-y border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-10 bg-maroon" />
                  <span className="text-[11px] uppercase tracking-label text-maroon font-medium">
                    Most Requested
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                  Hot <span className="italic">Selling</span>
                </h2>
              </div>
            </Reveal>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-label text-moss hover:text-forest transition-colors inline-flex items-center gap-1.5"
            >
              Shop Hot Selling <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
            {hotSellingProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: reduceMotion ? 0 : idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: dur.base, ease, delay: idx * 0.07 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BESTSELLERS & SPECIAL OFFERS (Ivory: 4-Up Grid per Design.md 5.1) */}
      <section className="py-20 lg:py-28 bg-ivory border-t border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs uppercase tracking-label text-moss block mb-1">
                Most Adored
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-forest font-normal">
                The Atelier <span className="italic">Favorites</span>
              </h2>
              <FadeIn delay={0.25}>
                <p className="text-sm text-moss mt-3 font-light">
                  The everyday icons and limited-time treasures loved by collectors nationwide.
                </p>
              </FadeIn>
            </div>
          </Reveal>

          {/* Toggle between Bestsellers and Sale */}
          <div className="flex justify-center gap-8 border-b border-hairline pb-3 mb-12 max-w-md mx-auto">
            {[
              { id: 'bestsellers', label: 'Bestsellers' },
              { id: 'sale', label: 'Special Offers' },
            ].map((tab) => {
              const isActive = activeShowcase === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveShowcase(tab.id)}
                  className={`relative pb-3 text-xs uppercase tracking-label font-medium transition-colors ${
                    isActive ? 'text-forest' : 'text-moss hover:text-forest'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="showcaseTab"
                      transition={{ duration: 0.35, ease }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeShowcase}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              transition={{ duration: 0.35, ease }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
            >
              {(activeShowcase === 'bestsellers' ? bestsellers : saleProducts).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-14 text-center">
            <Link
              to="/shop"
              className="relative inline-block overflow-hidden bg-forest text-ivory px-10 py-4 text-xs uppercase tracking-label font-medium group"
            >
              <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
              <span className="relative transition-colors duration-300 group-hover:text-ink">
                View Entire Collection
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. OCCASION TABS (Mist Band per Design.md 5.1 & 2.1) */}
      <section className="bg-mist py-20 lg:py-28 border-y border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center max-w-lg mx-auto mb-10">
              <span className="text-[11px] uppercase tracking-label text-forest/70 block mb-1">
                Curated by Moment
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-forest font-normal">
                Jewelry for <span className="italic">Every Chapter</span>
              </h2>
            </div>
          </Reveal>

          <div className="flex justify-center gap-6 sm:gap-10 border-b border-hairline pb-4 mb-12 overflow-x-auto scrollbar-none">
            {OCCASIONS.map((occ) => {
              const isActive = activeOccasion === occ.id;
              return (
                <button
                  key={occ.id}
                  onClick={() => setActiveOccasion(occ.id)}
                  className={`text-xs uppercase tracking-label font-medium transition-colors relative pb-3 whitespace-nowrap ${
                    isActive ? 'text-forest' : 'text-moss hover:text-forest'
                  }`}
                >
                  {occ.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeOccasionTab"
                      transition={{ duration: 0.35, ease }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeOccasion}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
              transition={{ duration: 0.35, ease }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {occasionProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 10. CRAFT AND CARE (Maroon Band: The one dark band per Design.md Section 5.1 & 2.1.1) */}
      <section className="bg-maroon text-ivory py-20 lg:py-28 border-y border-hairline/20">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="max-w-xl mb-16">
              <span className="text-[11px] uppercase tracking-label text-champagne block mb-2">
                The Standard
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-ivory font-normal">
                Artisan Craft &amp; <span className="italic">Client Care</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-champagne/20 pt-12">
            {[
              {
                num: '01',
                title: 'Precious Materials',
                desc: 'Recycled 925 sterling silver, surgical stainless cores, and genuine freshwater baroque pearls selected one by one.',
              },
              {
                num: '02',
                title: 'Gold Immersion',
                desc: 'Thick micron gold plating treated with a protective anti-tarnish ceramic wash to endure warm weather and daily wear.',
              },
              {
                num: '03',
                title: 'Curated Packaging',
                desc: 'Every piece arrives tucked in our bespoke suede keepsake pouch, ready for celebratory gifting.',
              },
              {
                num: '04',
                title: 'Gentle Returns',
                desc: 'Enjoy 7 calendar days to try your jewelry in morning light. Return or exchange with effortless courier pickup.',
              },
            ].map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.08}>
                <div>
                  <motion.span
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: dur.slow, ease, delay: idx * 0.1 }}
                    className="font-display text-2xl text-champagne block mb-3 font-medium"
                  >
                    {item.num}
                  </motion.span>
                  <motion.h3
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: dur.base, ease, delay: idx * 0.1 + 0.1 }}
                    className="font-display text-xl text-ivory mb-2 font-semibold"
                  >
                    {item.title}
                  </motion.h3>
                  <p className="font-sans text-sm text-ivory/75 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10.5 CRAFT MARQUEE STRIP (reverse direction, cream bg) */}
      <section className="bg-cream overflow-hidden py-4 border-y border-hairline">
        <div className="animate-marquee-reverse whitespace-nowrap inline-flex items-center gap-10">
          {[...CRAFT_ITEMS, ...CRAFT_ITEMS].map((item, i) => (
            <span
              key={i}
              className={`text-[11px] uppercase tracking-label font-medium ${
                item === '·' ? 'text-gold text-base' : 'text-moss/60'
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* 11. CLIENT REVIEWS (Cream Background: Horizontal Sliding Pull-Quote with Gold Stars) */}
      <section
        className="bg-cream py-24 lg:py-32 overflow-hidden"
        onMouseEnter={() => setIsReviewPaused(true)}
        onMouseLeave={() => setIsReviewPaused(false)}
      >
        <div className="max-w-4xl mx-auto px-6 text-center relative">
          <span className="text-[11px] uppercase tracking-label text-moss block mb-4">
            Client Words
          </span>

          <div className="relative flex items-center justify-center">
            {/* Prev Review Arrow */}
            <button
              onClick={prevReview}
              aria-label="Previous review"
              className="hidden sm:flex w-10 h-10 border border-hairline bg-ivory text-ink hover:border-forest hover:text-forest items-center justify-center transition-colors flex-shrink-0 mr-4"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex-1 overflow-hidden min-h-[210px] flex items-center justify-center">
              <AnimatePresence mode="wait" custom={reviewDirection}>
                <motion.div
                  key={currentReviewIndex}
                  custom={reviewDirection}
                  initial={{ opacity: 0, x: reduceMotion ? 0 : reviewDirection * 70 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduceMotion ? 0 : reviewDirection * -70 }}
                  transition={{ duration: 0.45, ease }}
                  className="space-y-6 w-full px-2"
                >
                  <div className="flex justify-center gap-1 text-gold">
                    {[...Array(REVIEWS[currentReviewIndex]?.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-forest italic font-normal leading-relaxed">
                    &ldquo;{REVIEWS[currentReviewIndex]?.quote}&rdquo;
                  </blockquote>

                  <div className="pt-2">
                    <p className="font-sans text-xs uppercase tracking-label font-medium text-forest">
                      {REVIEWS[currentReviewIndex]?.author}
                    </p>
                    <p className="text-xs text-moss mt-0.5">
                      {REVIEWS[currentReviewIndex]?.city} &bull; Verified Client
                      {REVIEWS[currentReviewIndex]?.product ? ` • ${REVIEWS[currentReviewIndex].product}` : ''}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Review Arrow */}
            <button
              onClick={nextReview}
              aria-label="Next review"
              className="hidden sm:flex w-10 h-10 border border-hairline bg-ivory text-ink hover:border-forest hover:text-forest items-center justify-center transition-colors flex-shrink-0 ml-4"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex justify-center items-center gap-2 mt-10">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToReview(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentReviewIndex === idx ? 'bg-gold w-6' : 'bg-hairline w-2 hover:bg-moss'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 12. SOCIAL GALLERY STRIP (Ivory: 5 Square Images per Design.md 5.1) */}
      <section className="py-20 bg-ivory border-t border-hairline">
        <div className="max-w-page mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-label text-moss block mb-1">
                  @minhajewellers
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-forest font-normal">
                  Worn in <span className="italic">Morning Light</span>
                </h2>
              </div>
              <a
                href={BRAND.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-label text-moss hover:text-forest transition-colors"
              >
                Follow on Instagram &rarr;
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {homeContent.galleryImages.map((imgUrl, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: dur.base, ease, delay: Math.min(i * 0.06, 0.35) }}
              >
                <Link
                  to="/shop"
                  className="aspect-square bg-cream overflow-hidden group relative block"
                >
                  <img
                    src={imgUrl}
                    alt={`${BRAND.name} community story ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-luxe group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-deep/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-ivory">
                    <span className="text-xs uppercase tracking-label font-medium">Shop Look</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
