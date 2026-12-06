import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Plus, Check, X, ZoomIn, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { BRAND } from '../config/brand';

export default function ProductCard({ product, onQuickView }) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen]);

  const isSaved = isInWishlist(product.id);
  const isSoldOut = product.stock <= 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSoldOut) return;

    addToCart(product, {}, 1, true);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const firstImage = (product.images && product.images[0]?.url) || (Array.isArray(product.images) && product.images[0]) || '/placeholder-product.svg';

  return (
    <div
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 4:5 Single Image Container — Click to Zoom In */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-cream">
        <button
          type="button"
          onClick={() => setIsZoomOpen(true)}
          aria-label={`Zoom in ${product.name}`}
          className="block w-full h-full cursor-zoom-in text-left"
        >
          <motion.img
            src={firstImage}
            alt={product.name}
            className={`w-full h-full object-cover ${isSoldOut ? 'opacity-50 grayscale-[30%]' : ''}`}
            animate={{ scale: isHovered ? 1.13 : 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/placeholder-product.svg';
            }}
          />
          <span className="absolute bottom-3 left-3 z-10 w-8 h-8 rounded-full bg-ivory/85 backdrop-blur-sm flex items-center justify-center text-forest opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-sm">
            <ZoomIn className="w-4 h-4" strokeWidth={1.6} />
          </span>
        </button>

        {/* Badges per Design.md Section 4.5 (Top Left) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {isSoldOut ? (
            <span className="px-2 py-0.5 text-[10px] uppercase tracking-label font-medium bg-alert text-ivory">
              Out of Stock
            </span>
          ) : (
            <>
              {product.badge === 'SALE' && (
                <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-label font-medium bg-maroon text-ivory">
                  Sale
                </span>
              )}
              {product.badge === 'NEW' && (
                <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-label font-medium bg-ivory text-ink border border-hairline">
                  New
                </span>
              )}
              {product.badge === 'BESTSELLER' && (
                <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-label font-medium bg-champagne text-ink">
                  Bestseller
                </span>
              )}
              {product.badge === 'LOW STOCK' && (
                <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-label font-medium bg-mist text-forest">
                  Low Stock
                </span>
              )}
            </>
          )}
        </div>

        {/* Wishlist Heart (Top Right: 36px round, Ivory at 85%, fills Maroon on toggle) */}
        <button
          onClick={handleHeartClick}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-ivory/85 backdrop-blur-sm flex items-center justify-center text-ink hover:text-maroon transition-colors shadow-sm"
        >
          <motion.div
            animate={{ scale: isSaved ? [1, 1.25, 1] : 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${isSaved ? 'text-maroon fill-maroon' : 'text-ink/80 stroke-[1.4]'
                }`}
            />
          </motion.div>
        </button>

        {/* Desktop Quick Add Bar per Design.md 4.5 (slides up translateY 100% to 0) */}
        {!isSoldOut && (
          <div className="absolute inset-x-0 bottom-0 z-10 hidden sm:block overflow-hidden pointer-events-none">
            <div
              className={`transform transition-transform duration-300 ease-luxe pointer-events-auto ${isHovered ? 'translate-y-0' : 'translate-y-full'
                }`}
            >
              <button
                onClick={handleQuickAdd}
                className="w-full relative overflow-hidden bg-forest text-ivory py-3 text-xs uppercase tracking-label font-medium flex items-center justify-center gap-2 group/btn"
              >
                {/* Gold hover sweep */}
                <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover/btn:translate-x-0" />
                <span className="relative z-10 flex items-center gap-1.5 transition-colors duration-300 group-hover/btn:text-ink">
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-leaf" /> Added to Bag
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> Quick Add
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Mobile Quick Add Touch Button per Design.md 4.5 (bottom right "+" circle) */}
        {!isSoldOut && (
          <button
            onClick={handleQuickAdd}
            aria-label="Add to bag"
            className="sm:hidden absolute bottom-3 right-3 z-10 w-9 h-9 rounded-full bg-forest text-ivory flex items-center justify-center shadow-md active:scale-95 transition-transform"
          >
            {isAdded ? <Check className="w-4 h-4 text-leaf" /> : <Plus className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Product Details Stack */}
      <div className="pt-3 pb-1 flex flex-col flex-grow">
        <Link to={`/product/${product.slug}`} className="block group-hover:text-emerald transition-colors">
          <h3 className="font-display text-lg sm:text-[21px] font-semibold text-forest line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Subtitle / Material / Finish */}
        <p className="text-[13px] text-moss font-sans mt-0.5 line-clamp-1">
          {product.finish || product.material || 'Handcrafted Demi-Fine'}
        </p>

        {/* Pricing: Bold Burgundy + Clean Sale Cut Price */}
        <div className="flex flex-wrap items-baseline gap-2.5 mt-2">
          <span className="text-base sm:text-lg font-bold font-sans text-maroon">
            {BRAND.currency.format(product.price)}
          </span>

          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-xs sm:text-sm text-moss/80 line-through decoration-maroon/70 decoration-[1.5px] font-medium font-sans">
              {BRAND.currency.format(product.compareAtPrice)}
            </span>
          )}
        </div>
        <p className="text-[11px] text-moss font-sans mt-0.5">
          With box {BRAND.currency.format(product.price + BRAND.pricing.boxPrice)}
        </p>
      </div>

      {/* Click-to-Zoom Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {isZoomOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onClick={() => setIsZoomOpen(false)}
                className="fixed inset-0 z-[100] bg-deep/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-xl w-full bg-ivory border border-hairline shadow-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(false)}
                    aria-label="Close zoom"
                    className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-ivory/90 border border-hairline flex items-center justify-center text-ink hover:text-forest transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="aspect-[4/5] w-full max-h-[72vh] bg-cream overflow-hidden flex items-center justify-center">
                    <motion.img
                      src={firstImage}
                      alt={product.name}
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.12 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/placeholder-product.svg';
                      }}
                    />
                  </div>

                  <div className="p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-hairline bg-ivory">
                    <div className="min-w-0">
                      <h4 className="font-display text-xl text-forest font-semibold truncate">
                        {product.name}
                      </h4>
                      <p className="text-base text-maroon font-bold font-sans flex items-baseline gap-2">
                        <span>{BRAND.currency.format(product.price)}</span>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <span className="text-xs text-moss/80 line-through decoration-maroon/70 decoration-[1.5px] font-medium">
                            {BRAND.currency.format(product.compareAtPrice)}
                          </span>
                        )}
                      </p>
                    </div>
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={() => setIsZoomOpen(false)}
                      className="flex-shrink-0 bg-forest text-ivory hover:bg-gold hover:text-ink transition-colors px-5 py-2.5 text-xs uppercase tracking-label font-medium flex items-center gap-2"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
