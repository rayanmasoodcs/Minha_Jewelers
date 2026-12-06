import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { PRODUCTS as STATIC_PRODUCTS } from '../data/products';

/**
 * Live product catalog for the storefront.
 * Loads products from the API (Firestore — the same store the admin panel writes to)
 * and falls back to the bundled static catalog if the API is unreachable.
 */

const ProductsContext = createContext(null);

const toNumber = (v, fallback = 0) => {
  const n = typeof v === 'string' ? parseFloat(v.replace(/[^0-9.]/g, '')) : Number(v);
  return Number.isFinite(n) ? n : fallback;
};

const toImages = (p) => {
  const list = Array.isArray(p.images) ? p.images : [];
  const imgs = list
    .map((img, i) =>
      typeof img === 'string'
        ? { url: img, alt: p.name, order: i + 1 }
        : img && img.url
          ? img
          : null,
    )
    .filter(Boolean);
  if (imgs.length === 0 && p.imageUrl) imgs.push({ url: p.imageUrl, alt: p.name, order: 1 });
  if (imgs.length === 0 && p.image) imgs.push({ url: p.image, alt: p.name, order: 1 });
  return imgs;
};

/** First image URL of a product, whether images are strings or { url } objects. */
export function getProductImage(product, fallback = '/placeholder-product.svg') {
  const first = product?.images?.[0];
  if (typeof first === 'string' && first) return first;
  if (first && first.url) return first.url;
  return product?.imageUrl || product?.image || fallback;
}

export function normalizeProduct(p) {
  const price = toNumber(p.price);
  const compare = p.compareAtPrice == null || p.compareAtPrice === '' ? null : toNumber(p.compareAtPrice, null);
  const stock = toNumber(p.stock, 0);
  const finish = p.finish || '';
  const finishes = Array.isArray(p.finishes) && p.finishes.length ? p.finishes : finish ? [finish] : [];
  const isNew = p.isNew ?? false;
  const isBestseller = p.isBestseller ?? false;

  let badge = p.badge;
  if (!badge) {
    if (compare && compare > price) badge = 'SALE';
    else if (isNew) badge = 'NEW';
    else if (isBestseller) badge = 'BESTSELLER';
  }

  return {
    ...p,
    id: String(p.id),
    slug: p.slug || String(p.id),
    name: p.name || 'Untitled',
    category: p.category || p.categoryId || '',
    categoryName: p.categoryName || '',
    price,
    compareAtPrice: compare,
    stock,
    images: toImages(p),
    material: p.material || '',
    finish,
    finishes,
    sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ['Standard'],
    tagline: p.tagline || p.shortDescription || '',
    description: p.description || '',
    details: Array.isArray(p.details) ? p.details : [],
    care: p.care || '',
    occasions: Array.isArray(p.occasions) ? p.occasions : [],
    rating: toNumber(p.rating ?? p.ratingAverage, 0),
    reviewCount: toNumber(p.reviewCount ?? p.ratingCount, 0),
    isNew,
    isBestseller,
    isFeatured: p.isFeatured ?? Boolean(p.featured),
    badge,
  };
}

const FALLBACK = STATIC_PRODUCTS.map(normalizeProduct);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(FALLBACK);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('static');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/products?limit=1000&sort=newest', {
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const list = json?.data?.products;
      if (!Array.isArray(list)) throw new Error('Malformed response');
      setProducts(list.map(normalizeProduct));
      setSource('api');
    } catch (err) {
      console.warn('[Products] Using bundled catalog — API unavailable:', err.message);
      setProducts(FALLBACK);
      setSource('static');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ProductsContext.Provider value={{ products, loading, source, reload: load }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used within a ProductsProvider');
  return ctx;
}
