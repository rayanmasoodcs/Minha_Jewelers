import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Lock, Banknote, ArrowRight } from 'lucide-react';
import { getProductImage } from '../context/ProductsContext';
import { useCart, getUnitPrice, calcGst } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { BRAND } from '../config/brand';
import { useTheme } from '../context/ThemeContext';
import { PAKISTAN_CITIES } from '../data/cities';
import { api } from '../services/api';
import { trackEvent } from '../lib/metaPixel';

export default function Checkout() {
  const { isDark } = useTheme();
  const {
    items,
    subtotal,
    isGiftWrap,
    orderNote,
    couponCode,
    discountAmount,
    clearCart,
  } = useCart();

  const { user, addresses, addOrder } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Set once an order is placed so clearing the cart doesn't bounce the user to /cart
  const orderPlacedRef = useRef(false);
  const checkoutTrackedRef = useRef(false);

  // Redirect to cart if cart is empty
  useEffect(() => {
    if (orderPlacedRef.current) return;
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  // Collapsible step state: 1 = contact, 2 = shipping, 3 = payment
  const [currentStep, setCurrentStep] = useState(1);

  // Form Fields
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: addresses[0]?.address || '',
    city: addresses[0]?.city || 'Lahore',
    province: addresses[0]?.province || 'Punjab',
    notes: orderNote || '',
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone,
      }));
    }
  }, [user]);

  const [shippingMethod, setShippingMethod] = useState('standard');
  const paymentMethod = 'cod';
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle City Change
  const handleCityChange = (e) => {
    const cityName = e.target.value;
    const found = PAKISTAN_CITIES.find((c) => c.name === cityName);
    setFormData((prev) => ({
      ...prev,
      city: cityName,
      province: found ? found.province : prev.province,
    }));
  };

  // Select Saved Address
  const handleSelectSavedAddress = (addr) => {
    setFormData((prev) => ({
      ...prev,
      name: addr.name,
      phone: addr.phone,
      address: addr.address,
      city: addr.city,
      province: addr.province,
    }));
  };

  // Calculations (subtotal already includes optional boxes)
  const shippingFee =
    shippingMethod === 'express' ? BRAND.shipping.expressFee : BRAND.shipping.standardFee;

  const giftWrapFee = isGiftWrap ? 350 : 0;

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const gstAmount = calcGst(taxableAmount);
  const finalTotal = taxableAmount + gstAmount + shippingFee + giftWrapFee;

  // Track InitiateCheckout once when checkout begins with items
  useEffect(() => {
    if (checkoutTrackedRef.current || items.length === 0) return;
    checkoutTrackedRef.current = true;
    trackEvent('InitiateCheckout', {
      content_ids: items.map((i) => String(i.product.id)),
      content_type: 'product',
      num_items: items.reduce((sum, i) => sum + i.quantity, 0),
      value: Number(finalTotal || subtotal || 0),
      currency: 'PKR',
    });
  }, [items, finalTotal, subtotal]);

  // Validations
  const validateStep1 = () => {
    const err = {};
    if (!formData.name.trim()) err.name = 'Full name is required';
    if (!formData.phone.trim()) {
      err.phone = 'Phone number is required';
    } else if (!/^(03\d{2}[-\s]?\d{7}|\+92\d{10})$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      err.phone = 'Please enter a valid Pakistani mobile number (e.g. 0370 4464619)';
    }
    if (!formData.address.trim()) err.address = 'Street delivery address is required';
    if (!formData.city) err.city = 'Please select your city';

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleProceedToShipping = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleProceedToPayment = () => {
    setCurrentStep(3);
  };

  // Place Final Order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validateStep1()) {
      setCurrentStep(1);
      return;
    }

    if (!agreedTerms) {
      showToast('Please agree to the Terms and Returns policy.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
          finish: i.finish,
          size: i.size,
        })),
        customer: {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: (formData.email || '').trim(),
        },
        shippingAddress: {
          address: formData.address.trim(),
          city: formData.city,
          province: formData.province,
        },
        paymentMethod,
        paymentRef: null,
        shippingType: shippingMethod,
        isGiftWrap,
        couponCode: couponCode || null,
        notes: formData.notes || '',
      };

      const res = await api.createOrder(payload);
      const created = res.data || res;
      const orderId = created.orderNumber || created.orderId;

      const localOrder = {
        orderId,
        date: new Date().toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: created.status || 'confirmed',
        paymentMethod: 'Cash on Delivery (COD)',
        courier: created.courier?.name || created.tracking?.courier || 'Trax Courier',
        trackingNumber: created.courier?.trackingNumber || created.tracking?.trackingNumber || `TRX-${String(orderId).replace(/[^0-9]/g, '')}`,
        trackingUrl: created.courier?.trackingUrl || created.tracking?.trackingUrl || 'https://trax.pk/tracking',
        items: (created.items || items).map((i, idx) => ({
          productId: i.productId || items[idx]?.product?.id,
          name: i.name || items[idx]?.product?.name,
          finish: i.finish,
          size: i.size,
          price: i.price ?? (items[idx] ? getUnitPrice(items[idx]) : 0),
          quantity: i.quantity,
          image: i.image || (items[idx] ? getProductImage(items[idx].product) : ''),
        })),
        subtotal: created.subtotal ?? subtotal,
        shippingFee: created.shippingFee ?? shippingFee,
        discount: created.discount ?? discountAmount,
        gst: created.gst ?? gstAmount,
        total: created.total ?? finalTotal,
        shippingAddress: {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          province: formData.province,
        },
        timeline: [
          { status: 'placed', label: 'Order Placed', time: 'Just now', done: true },
          { status: 'confirmed', label: 'Order Confirmed', time: 'Confirmed', done: true },
          { status: 'packed', label: 'Artfully Packed', time: 'Pending', done: false },
          { status: 'shipped', label: 'Handed to Courier', time: 'Pending', done: false },
          { status: 'out_for_delivery', label: 'Out for Delivery', time: 'Pending', done: false },
          { status: 'delivered', label: 'Delivered', time: 'Estimated 2-4 business days', done: false },
        ],
      };

      orderPlacedRef.current = true;
      addOrder(localOrder);
      clearCart();
      navigate(`/order-success/${orderId}`);
    } catch (error) {
      showToast(error.message || 'Unable to place order. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-[21px] pb-24 bg-ivory min-h-screen">
      <div className="max-w-page mx-auto px-6 lg:px-12">
        {/* Simplified Checkout Header per Design.md Section 5.4 */}
        <div className="pb-8 border-b border-hairline mb-10 flex items-center justify-between">
          <Link
            to="/"
            className="inline-block"
            aria-label={BRAND.name}
          >
            <img
              src={isDark ? BRAND.logoWhite : BRAND.logo}
              alt={BRAND.name}
              className="h-[38px] w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-label text-moss">
            <Lock className="w-3.5 h-3.5 text-gold" />
            <span>Encrypted 256-bit Checkout</span>
          </div>
        </div>

        {/* 2-Column Checkout Layout per Design.md Section 5.4 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: 3 Collapsible Steps (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* STEP 1: CONTACT & DELIVERY */}
            <div className="border border-hairline bg-ivory p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${currentStep > 1 ? 'bg-leaf text-ivory' : 'bg-forest text-ivory'
                    }`}>
                    {currentStep > 1 ? <Check className="w-4 h-4" /> : '1'}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl text-forest font-medium">
                    Contact &amp; Delivery Address
                  </h2>
                </div>
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-xs uppercase tracking-label text-gold underline hover:text-forest transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>

              {currentStep === 1 ? (
                <form onSubmit={handleProceedToShipping} className="mt-6 space-y-4 text-xs font-sans">
                  {/* Saved addresses for logged in user */}
                  {addresses && addresses.length > 0 && (
                    <div className="p-3 bg-cream border border-hairline mb-4">
                      <p className="text-[11px] uppercase tracking-label text-moss mb-2">Saved Delivery Addresses</p>
                      <div className="flex flex-wrap gap-2">
                        {addresses.map((a) => (
                          <button
                            type="button"
                            key={a.id}
                            onClick={() => handleSelectSavedAddress(a)}
                            className="px-3 py-1.5 bg-ivory border border-hairline hover:border-gold text-forest text-left transition-colors"
                          >
                            <span className="font-medium block">{a.name}</span>
                            <span className="text-[10px] text-moss">{a.address}, {a.city}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-moss uppercase tracking-label mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Mahnoor Tariq"
                        className="input-luxe"
                      />
                      {errors.name && <p className="text-alert text-[11px] mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="block text-moss uppercase tracking-label mb-1">
                        Pakistani Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0370 4464619"
                        className="input-luxe"
                      />
                      {errors.phone && <p className="text-alert text-[11px] mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-moss uppercase tracking-label mb-1">
                      Email Address (for order tracking &amp; invoice)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. mahnoor@gmail.com"
                      className="input-luxe"
                    />
                  </div>

                  <div>
                    <label className="block text-moss uppercase tracking-label mb-1">
                      Complete Street Address, House / Apartment *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="e.g. House 42-B, Street 7, Phase 5, DHA"
                      className="input-luxe"
                    />
                    {errors.address && <p className="text-alert text-[11px] mt-1">{errors.address}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-moss uppercase tracking-label mb-1">
                        City *
                      </label>
                      <select
                        value={formData.city}
                        onChange={handleCityChange}
                        className="input-luxe cursor-pointer uppercase text-xs text-forest"
                      >
                        {PAKISTAN_CITIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name} ({c.estimate})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-moss uppercase tracking-label mb-1">
                        Province
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={formData.province}
                        className="input-luxe text-moss bg-transparent cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full relative overflow-hidden bg-forest text-ivory py-4 uppercase tracking-label font-medium group transition-colors"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                        Continue to Shipping Method &rarr;
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-4 text-xs text-moss space-y-1 font-sans">
                  <p className="text-forest font-medium">{formData.name} &bull; {formData.phone}</p>
                  <p>{formData.address}, {formData.city}, {formData.province}</p>
                </div>
              )}
            </div>

            {/* STEP 2: SHIPPING METHOD */}
            <div className="border border-hairline bg-ivory p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-hairline">
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${currentStep > 2 ? 'bg-leaf text-ivory' : currentStep === 2 ? 'bg-forest text-ivory' : 'bg-hairline text-moss'
                    }`}>
                    {currentStep > 2 ? <Check className="w-4 h-4" /> : '2'}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl text-forest font-medium">
                    Shipping Method
                  </h2>
                </div>
                {currentStep > 2 && (
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="text-xs uppercase tracking-label text-gold underline hover:text-forest transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>

              {currentStep === 2 ? (
                <div className="mt-6 space-y-4 text-xs font-sans">
                  {/* Standard Option */}
                  <label
                    onClick={() => setShippingMethod('standard')}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${shippingMethod === 'standard' ? 'border-forest bg-cream/50' : 'border-hairline'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'standard'}
                        onChange={() => setShippingMethod('standard')}
                        className="accent-forest"
                      />
                      <div>
                        <span className="font-medium text-forest block">Standard Tracked Delivery</span>
                        <span className="text-moss">Estimated 2 to 4 business days via Trax Courier</span>
                      </div>
                    </div>
                    <span className="font-medium text-forest">
                      {BRAND.currency.format(BRAND.shipping.standardFee)}
                    </span>
                  </label>

                  {/* Express Option */}
                  <label
                    onClick={() => setShippingMethod('express')}
                    className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${shippingMethod === 'express' ? 'border-forest bg-cream/50' : 'border-hairline'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'express'}
                        onChange={() => setShippingMethod('express')}
                        className="accent-forest"
                      />
                      <div>
                        <span className="font-medium text-forest block">Express Priority Courier</span>
                        <span className="text-moss">Guaranteed 24-48 hours priority delivery</span>
                      </div>
                    </div>
                    <span className="font-medium text-forest">{BRAND.currency.format(BRAND.shipping.expressFee)}</span>
                  </label>

                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleProceedToPayment}
                      className="w-full relative overflow-hidden bg-forest text-ivory py-4 uppercase tracking-label font-medium group transition-colors"
                    >
                      <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
                      <span className="relative z-10 transition-colors duration-300 group-hover:text-ink">
                        Continue to Payment &rarr;
                      </span>
                    </button>
                  </div>
                </div>
              ) : currentStep > 2 ? (
                <div className="mt-4 text-xs text-moss font-sans">
                  <p className="text-forest font-medium">
                    {shippingMethod === 'standard' ? 'Standard Tracked Delivery' : 'Express Priority Courier'}
                  </p>
                </div>
              ) : null}
            </div>

            {/* STEP 3: PAYMENT METHOD */}
            <div className="border border-hairline bg-ivory p-6 sm:p-8">
              <div className="flex items-center gap-3 pb-4 border-b border-hairline">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${currentStep === 3 ? 'bg-forest text-ivory' : 'bg-hairline text-moss'
                  }`}>
                  3
                </span>
                <h2 className="font-display text-xl sm:text-2xl text-forest font-medium">
                  Payment Method
                </h2>
              </div>

              {currentStep === 3 && (
                <div className="mt-6 space-y-4 text-xs font-sans">
                  {/* Cash on Delivery (COD) */}
                  <div className="block p-4 border border-forest bg-cream/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="payment"
                          checked
                          readOnly
                          className="accent-forest"
                        />
                        <div className="flex items-center gap-2 font-medium text-forest">
                          <Banknote className="w-4 h-4 text-gold" />
                          <span>Cash on Delivery (COD)</span>
                        </div>
                      </div>
                      <span className="text-[11px] text-moss">Doorstep Cash</span>
                    </div>

                    <p className="text-moss mt-3 pl-7 text-[11px] leading-relaxed">
                      Pay cash directly to the courier rider upon delivery. Our concierge will send a WhatsApp verification message prior to dispatch.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Sticky Order Summary on Cream per Design.md Section 5.4 */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-cream p-6 sm:p-8 border border-hairline space-y-6">
            <h3 className="font-display text-2xl text-forest pb-4 border-b border-hairline font-medium">
              Your Order ({items.length} {items.length === 1 ? 'piece' : 'pieces'})
            </h3>

            {/* Line items mini preview */}
            <div className="divide-y divide-hairline max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.cartItemId} className="py-3 flex items-center gap-3 text-xs font-sans">
                  <img
                    src={getProductImage(item.product)}
                    alt={item.product.name}
                    className="w-12 h-14 object-cover border border-hairline flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-forest font-semibold truncate">{item.product.name}</p>
                    <p className="text-[11px] text-moss">
                      {item.finish} &bull; Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium text-forest">
                    {BRAND.currency.format(getUnitPrice(item) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 text-xs pt-4 border-t border-hairline font-sans">
              <div className="flex justify-between text-moss">
                <span>Subtotal</span>
                <span>{BRAND.currency.format(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-leaf">
                  <span>Coupon ({couponCode})</span>
                  <span>-{BRAND.currency.format(discountAmount)}</span>
                </div>
              )}
              {isGiftWrap && (
                <div className="flex justify-between text-moss">
                  <span>Luxury Keepsake Box</span>
                  <span>PKR 350</span>
                </div>
              )}
              <div className="flex justify-between text-moss">
                <span>GST ({BRAND.pricing.gstPercent}%)</span>
                <span>{BRAND.currency.format(gstAmount)}</span>
              </div>
              <div className="flex justify-between text-moss">
                <span>Shipping ({shippingMethod === 'express' ? 'Express' : 'Standard'})</span>
                <span>{BRAND.currency.format(shippingFee)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-4 border-t border-hairline font-medium text-forest">
                <span>Final Payable</span>
                <span className="font-display text-2xl text-forest font-semibold">
                  {BRAND.currency.format(finalTotal)}
                </span>
              </div>
            </div>

            {/* Terms Agreement */}
            <label className="flex items-start gap-2.5 text-xs text-moss cursor-pointer select-none pt-2">
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-forest rounded-none"
              />
              <span>
                I agree to the <Link to="/terms" className="text-forest underline">Terms of Service</Link> and 7-Day Exchange Policy.
              </span>
            </label>

            {/* Place Order CTA per Design.md Section 5.4: full width primary */}
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full relative overflow-hidden bg-forest text-ivory py-4 text-xs uppercase tracking-label font-medium group flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="absolute inset-0 -translate-x-full bg-gold transition-transform duration-300 ease-luxe group-hover:translate-x-0" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-ink flex items-center gap-2">
                <span>{isSubmitting ? 'Placing Order...' : `Place Order • ${BRAND.currency.format(finalTotal)}`}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
