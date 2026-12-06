import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X, User, ChevronDown, LogOut, Package } from 'lucide-react';
import { BRAND } from '../config/brand';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import SearchModal from './SearchModal';
import ThemeToggle, { ThemeSegmented } from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

const JEWELLERY_SUBLINKS = [
  { name: 'Rings', to: '/shop?category=rings' },
  { name: 'Necklaces', to: '/shop?category=necklaces' },
  { name: 'Earrings', to: '/shop?category=earrings' },
  { name: 'Pendants', to: '/shop?category=pendants' },
  { name: 'Bracelets & Bangles', to: '/shop?category=bracelets' },
  { name: 'Bangles', to: '/shop?category=bangles' },
  { name: 'Anklets', to: '/shop?category=anklets' },
  { name: 'Chains', to: '/shop?category=chains' },
];

const ETHNIC_SUBLINKS = [
  { name: 'Bridal Sets', to: '/shop?category=bridal-sets' },
  { name: 'Bridal & Gift Sets', to: '/shop?category=sets' },
  { name: 'Maang Tikka', to: '/shop?category=maang-tikka' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [openCategoryMenu, setOpenCategoryMenu] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const { totalItemCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark } = useTheme();
  const logoSrc = isDark ? BRAND.logoWhite : BRAND.logo;
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (y) => {
    setIsScrolled(y > 20);
  });

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsUserDropdownOpen(false);
    setOpenCategoryMenu(null);
  }, [location.pathname, location.search]);

  // Click outside listener for user dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/shop?search=${encodeURIComponent(q)}`);
    } else {
      navigate('/shop');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Fixed 3-Tier Luxury Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 bg-ivory transition-shadow duration-300 ${
          isScrolled ? 'shadow-soft' : ''
        }`}
      >
        {/* Tier 1: Top Sliding Marquee Strip */}
        <div className="bg-deep text-ivory py-2 overflow-hidden border-b border-champagne/15 select-none">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-8 text-[11px] font-sans tracking-label uppercase font-medium">
            <span>Handpicked Demi-Fine Pieces</span>
            <span className="text-gold">&bull;</span>
            <span>18k Gold Dipped &amp; Sterling Silver</span>
            <span className="text-gold">&bull;</span>
            <span>Delivery Across Pakistan for a Flat PKR {BRAND.shipping.standardFee}</span>
            <span className="text-gold">&bull;</span>
            <span>7-Day Effortless Returns</span>
            <span className="text-gold">&bull;</span>
            <span>Signature Suede Keepsake Packaging</span>
            <span className="text-gold">&bull;</span>
            <span>Handcrafted in Our Atelier</span>
            <span className="text-gold">&bull;</span>
            <span>Handpicked Demi-Fine Pieces</span>
            <span className="text-gold">&bull;</span>
            <span>18k Gold Dipped &amp; Sterling Silver</span>
            <span className="text-gold">&bull;</span>
            <span>Delivery Across Pakistan for a Flat PKR {BRAND.shipping.standardFee}</span>
            <span className="text-gold">&bull;</span>
            <span>7-Day Effortless Returns</span>
            <span className="text-gold">&bull;</span>
            <span>Signature Suede Keepsake Packaging</span>
            <span className="text-gold">&bull;</span>
            <span>Handcrafted in Our Atelier</span>
            <span className="text-gold">&bull;</span>
          </div>
        </div>

        {/* Tier 2: Main Bar (Logo + Inline Search + Auth/Wishlist/Cart) */}
        <div className="bg-ivory border-b border-hairline">
          <div className="max-w-page mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4 lg:gap-8">
            {/* Left: Brand Logo */}
            <Link
              to="/"
              className="flex items-center flex-shrink-0 transition-opacity hover:opacity-90 py-1"
              aria-label={BRAND.name}
            >
              <img
                src={logoSrc}
                alt={BRAND.name}
                className="h-[34px] lg:h-[42px] w-auto object-contain"
              />
            </Link>

            {/* Center: Inline Search Bar (Desktop) */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden lg:flex flex-1 max-w-xl items-stretch border border-hairline bg-white focus-within:border-gold transition-colors"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Products..."
                aria-label="Search Products"
                className="flex-1 px-4 py-2.5 text-sm font-sans text-ink placeholder:text-moss/70 bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="relative overflow-hidden bg-forest text-ivory px-5 flex items-center justify-center group transition-colors"
              >
                <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
                <Search className="w-4 h-4 relative z-10 transition-colors duration-300 group-hover:text-ink" strokeWidth={1.75} />
              </button>
            </form>

            {/* Right: Actions (Search Mobile, Login/Register, Wishlist, Cart, Mobile Menu) */}
            <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
              {/* Mobile Search Trigger */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="lg:hidden p-1.5 text-ink hover:text-forest transition-colors"
                aria-label="Search collection"
              >
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>

              {/* Auth: Login / Register or User Menu */}
              {isAuthenticated && user ? (
                <div className="relative hidden sm:block" ref={dropdownRef}>
                  <button
                    onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                    className="flex items-center gap-1.5 text-xs uppercase tracking-label font-medium text-forest py-1 hover:opacity-80 transition-opacity"
                    aria-label="User account menu"
                  >
                    <User className="w-4 h-4" strokeWidth={1.5} />
                    <span>{user?.name?.split(' ')[0] || 'Account'}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  <AnimatePresence>
                    {isUserDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 mt-3 w-52 bg-ivory text-ink shadow-soft border border-hairline py-2 z-50"
                      >
                        <div className="px-4 py-2 border-b border-hairline/60">
                          <p className="text-xs font-medium text-forest truncate">{user?.name || 'Client'}</p>
                          <p className="text-[11px] text-moss truncate">{user?.email}</p>
                        </div>

                        <Link
                          to="/account"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-label hover:bg-cream transition-colors text-ink"
                        >
                          <Package className="w-4 h-4 text-moss" />
                          <span>My Orders</span>
                        </Link>
                        <Link
                          to="/account?tab=profile"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-label hover:bg-cream transition-colors text-ink"
                        >
                          <User className="w-4 h-4 text-moss" />
                          <span>Profile &amp; Addresses</span>
                        </Link>
                        <button
                          onClick={() => {
                            setIsUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full text-left flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-label text-maroon hover:bg-cream transition-colors border-t border-hairline/60 mt-1"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-3 text-xs uppercase tracking-label font-medium text-ink">
                  <Link to="/login" className="hover:text-forest transition-colors">
                    Login
                  </Link>
                  <span className="text-hairline">|</span>
                  <Link to="/register" className="hover:text-forest transition-colors">
                    Register
                  </Link>
                </div>
              )}

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-1.5 text-ink hover:text-maroon transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-maroon text-ivory text-[10px] flex items-center justify-center font-medium">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={openCart}
                className="relative flex items-center gap-1.5 p-1.5 text-ink hover:text-forest transition-colors"
                aria-label={`Shopping bag, ${totalItemCount} items`}
              >
                <div className="relative">
                  <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                  <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-forest text-ivory text-[10px] flex items-center justify-center font-medium">
                    {totalItemCount}
                  </span>
                </div>
                <span className="hidden md:inline text-xs uppercase tracking-label font-medium ml-1">
                  Cart
                </span>
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-1.5 text-ink hover:text-forest transition-colors"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Tier 3: Category & Navigation Bar (Desktop) */}
        <div className="hidden lg:block bg-cream/60 border-b border-hairline">
          <div className="max-w-page mx-auto px-6 lg:px-12 h-10 flex items-center justify-between">
            <nav className="flex items-center gap-8">
              {/* JEWELLERY Mega-Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenCategoryMenu('jewellery')}
                onMouseLeave={() => setOpenCategoryMenu(null)}
              >
                <Link
                  to="/shop"
                  className="flex items-center gap-1 text-xs uppercase tracking-label font-medium text-ink hover:text-forest py-2.5 transition-colors"
                >
                  <span>Jewellery</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openCategoryMenu === 'jewellery' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-56 bg-ivory border border-hairline shadow-soft py-2 z-50"
                    >
                      {JEWELLERY_SUBLINKS.map((item) => (
                        <Link
                          key={item.name}
                          to={item.to}
                          className="block px-4 py-2 text-xs font-sans text-ink hover:bg-cream hover:text-forest transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* ETHNIC JEWELLERY Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenCategoryMenu('ethnic')}
                onMouseLeave={() => setOpenCategoryMenu(null)}
              >
                <Link
                  to="/shop?category=bridal-sets"
                  className="flex items-center gap-1 text-xs uppercase tracking-label font-medium text-ink hover:text-forest py-2.5 transition-colors"
                >
                  <span>Ethnic Jewellery</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </Link>
                <AnimatePresence>
                  {openCategoryMenu === 'ethnic' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-56 bg-ivory border border-hairline shadow-soft py-2 z-50"
                    >
                      {ETHNIC_SUBLINKS.map((item) => (
                        <Link
                          key={item.name}
                          to={item.to}
                          className="block px-4 py-2 text-xs font-sans text-ink hover:bg-cream hover:text-forest transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Standard Site Links */}
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative text-xs uppercase tracking-label font-medium transition-colors py-2.5 group ${
                      isActive ? 'text-forest' : 'text-moss hover:text-forest'
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ease-luxe ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Panel (Design.md Section 4.1) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-deep/50 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 right-0 w-[85%] max-w-sm bg-ivory text-ink flex flex-col justify-between p-8 shadow-soft border-l border-hairline z-10 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-hairline">
                  <Link
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label={BRAND.name}
                  >
                    <img
                      src={logoSrc}
                      alt={BRAND.name}
                      className="h-[36px] w-auto object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 -mr-2 text-ink hover:text-forest transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 pt-8">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + idx * 0.06, duration: 0.4 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`font-display text-3xl transition-colors block ${
                          location.pathname === link.path ? 'text-forest font-semibold' : 'text-ink hover:text-forest'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}

                  <div className="pt-4 border-t border-hairline">
                    <span className="text-[10px] uppercase tracking-label text-moss block mb-3">
                      Categories
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                      {[...JEWELLERY_SUBLINKS, ...ETHNIC_SUBLINKS].map((cat) => (
                        <Link
                          key={cat.name}
                          to={cat.to}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-ink/85 hover:text-forest py-1"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35, duration: 0.4 }}
                    className="pt-4 border-t border-hairline"
                  >
                    {isAuthenticated ? (
                      <Link
                        to="/account"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="font-display text-2xl text-forest hover:text-emerald transition-colors block"
                      >
                        My Account ({user?.name?.split(' ')[0]})
                      </Link>
                    ) : (
                      <div className="flex items-center gap-4">
                        <Link
                          to="/login"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="font-display text-2xl text-forest hover:text-emerald transition-colors"
                        >
                          Login
                        </Link>
                        <span className="text-hairline">/</span>
                        <Link
                          to="/register"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="font-display text-2xl text-forest hover:text-emerald transition-colors"
                        >
                          Register
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </nav>
              </div>

              <div className="pt-8 border-t border-hairline space-y-2 text-xs text-moss font-sans">
                <span className="text-[10px] uppercase tracking-label text-moss block mb-3">
                  Appearance
                </span>
                <ThemeSegmented className="mb-6" />
                <p>
                  <span className="text-forest">Phone:</span> {BRAND.contact.displayPhone}
                </p>
                <p>
                  <span className="text-forest">Email:</span> {BRAND.contact.email}
                </p>
                <p className="text-[11px] text-moss/80 pt-2">
                  Delivery across Pakistan for a flat PKR {BRAND.shipping.standardFee}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Search Modal (Mobile & Quick Search) */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
