import { db } from '../config/firebase.js';
import { BRAND } from '../config/brand.js';
import { sendOrderConfirmationEmail } from './emailService.js';

/**
 * Generate formatted order number: MJ-YYMMDD-XXXX
 */
export function generateOrderNumber() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MJ-${yy}${mm}${dd}-${rand}`;
}

/**
 * Total quantity per product, so a product that appears on several cart lines
 * (e.g. with and without a box) is read and updated once.
 */
function sumQuantities(items = []) {
  const totals = new Map();
  for (const item of items) {
    totals.set(item.productId, (totals.get(item.productId) || 0) + (Number(item.quantity) || 0));
  }
  return totals;
}

/**
 * Reads every product doc in the transaction before any write happens.
 */
async function readProducts(transaction, qtyByProduct) {
  return Promise.all(
    [...qtyByProduct].map(async ([productId, qty]) => {
      const ref = db.collection('products').doc(productId);
      const snap = await transaction.get(ref);
      return { ref, snap, qty };
    })
  );
}

/**
 * Validates and calculates prices & stock server-side
 */
export async function validateAndPriceCart(items, couponCode = null, paymentMethod = 'cod', shippingType = 'standard', isGiftWrap = false) {
  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new Error('Cart must contain at least one piece.');
  }

  let subtotal = 0;
  const verifiedItems = [];

  for (const item of items) {
    const productId = item.productId || item.id;
    const docRef = db.collection('products').doc(productId);
    const snap = await docRef.get();

    if (!snap.exists) {
      throw new Error(`Product with ID "${productId}" is no longer in our archive.`);
    }

    const product = snap.data();
    if (product.isActive === false) {
      throw new Error(`Piece "${product.name}" is currently unavailable.`);
    }

    const qty = Math.max(1, parseInt(item.quantity, 10) || 1);

    // Stock check
    if (product.stock !== undefined && product.stock < qty) {
      throw new Error(`Insufficient stock for "${product.name}". Only ${product.stock} available.`);
    }

    const basePrice = Number(product.price);
    const itemPrice = basePrice;
    subtotal += itemPrice * qty;

    verifiedItems.push({
      productId: snap.id,
      name: product.name,
      slug: product.slug,
      price: itemPrice,
      basePrice,
      quantity: qty,
      finish: item.finish || product.finish || 'Standard',
      size: item.size || (product.sizes && product.sizes[0]) || 'One Size',
      image: (product.images && product.images[0]?.url) || (Array.isArray(product.images) && product.images[0]) || '',
    });
  }

  // Validate Coupon
  let discount = 0;
  let appliedCoupon = null;
  if (couponCode && typeof couponCode === 'string') {
    const normalizedCode = couponCode.trim().toUpperCase();
    const couponSnap = await db.collection('coupons').doc(normalizedCode).get();
    if (couponSnap.exists) {
      const coupon = couponSnap.data();
      if (coupon.isActive) {
        discount = Math.round((subtotal * coupon.discountPercent) / 100);
        appliedCoupon = {
          code: coupon.code,
          discountPercent: coupon.discountPercent,
          amount: discount,
        };
      }
    }
  }

  // Prepaid discount removed (COD only)
  const prepaidDiscount = 0;

  // Shipping: flat fee on every order
  const shippingFee = shippingType === 'express' ? BRAND.shipping.expressFee : BRAND.shipping.standardFee;

  // Gift packaging fee
  const giftWrapFee = isGiftWrap ? 350 : 0;

  // GST on goods (items incl. boxes, after discounts)
  const taxableAmount = Math.max(0, subtotal - discount - prepaidDiscount);
  const gst = Math.round((taxableAmount * BRAND.pricing.gstPercent) / 100);

  const total = taxableAmount + gst + shippingFee + giftWrapFee;

  return {
    items: verifiedItems,
    subtotal,
    discount,
    appliedCoupon,
    prepaidDiscount,
    shippingFee,
    giftWrapFee,
    gst,
    gstPercent: BRAND.pricing.gstPercent,
    total,
  };
}

/**
 * Creates order inside an atomic transaction (decrements stock)
 */
export async function createOrder({
  userId = null,
  customer,
  shippingAddress,
  items,
  paymentMethod = 'cod',
  paymentRef = null,
  shippingType = 'standard',
  isGiftWrap = false,
  couponCode = null,
  notes = '',
}) {
  if (paymentMethod && paymentMethod !== 'cod') {
    throw new Error('Only Cash on Delivery (COD) is supported.');
  }
  const normalizedPaymentMethod = 'cod';
  const calculation = await validateAndPriceCart(items, couponCode, normalizedPaymentMethod, shippingType, isGiftWrap);

  const orderNumber = generateOrderNumber();
  const orderRef = db.collection('orders').doc(orderNumber);

  const initialStatus = 'confirmed';

  const orderData = {
    orderNumber,
    userId: userId || null,
    customer: {
      name: customer.name.trim(),
      phone: customer.phone.trim(),
      email: (customer.email || '').trim().toLowerCase(),
    },
    shippingAddress: {
      line1: shippingAddress.address || shippingAddress.line1,
      city: shippingAddress.city,
      province: shippingAddress.province,
      postalCode: shippingAddress.postalCode || '',
    },
    items: calculation.items,
    subtotal: calculation.subtotal,
    discount: calculation.discount + calculation.prepaidDiscount,
    appliedCoupon: calculation.appliedCoupon,
    shippingFee: calculation.shippingFee,
    giftWrapFee: calculation.giftWrapFee,
    gst: calculation.gst,
    gstPercent: calculation.gstPercent,
    total: calculation.total,
    currency: BRAND.currency,
    paymentMethod: normalizedPaymentMethod,
    paymentStatus: 'pending_collection',
    paymentRef,
    status: initialStatus,
    statusHistory: [
      {
        status: 'placed',
        at: new Date().toISOString(),
        note: 'Order placed by client.',
      },
      ...(initialStatus === 'confirmed'
        ? [
            {
              status: 'confirmed',
              at: new Date().toISOString(),
              note: 'Cash on Delivery order confirmed for dispatch preparation.',
            },
          ]
        : []),
    ],
    timeline: [
      { status: 'placed', label: 'Order Placed', time: 'Just now', done: true },
      { status: 'confirmed', label: 'Order Confirmed', time: initialStatus === 'confirmed' ? 'Confirmed' : 'Pending payment', done: initialStatus === 'confirmed' },
      { status: 'packed', label: 'Artfully Packed', time: 'Pending', done: false },
      { status: 'shipped', label: 'Handed to Courier', time: 'Pending', done: false },
      { status: 'out_for_delivery', label: 'Out for Delivery', time: 'Pending', done: false },
      { status: 'delivered', label: 'Delivered', time: 'Estimated 2-4 business days', done: false },
    ],
    courier: {
      name: 'Trax Courier',
      trackingNumber: `TRX-${orderNumber.replace(/[^0-9]/g, '')}`,
      trackingUrl: 'https://trax.pk/tracking',
    },
    notes: notes || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Run transaction to write order and decrement product inventory
  // Firestore requires every read in a transaction to happen before any write,
  // so all product docs are read first and the stock updates are applied after.
  const qtyByProduct = sumQuantities(calculation.items);
  await db.runTransaction(async (transaction) => {
    const reads = await readProducts(transaction, qtyByProduct);

    for (const { ref, snap, qty } of reads) {
      if (!snap.exists) continue;
      const currentStock = snap.data().stock || 0;
      transaction.update(ref, {
        stock: Math.max(0, currentStock - qty),
        updatedAt: new Date().toISOString(),
      });
    }

    transaction.set(orderRef, orderData);
  });

  // Trigger non-blocking transactional confirmation email
  sendOrderConfirmationEmail(orderData).catch((err) =>
    console.warn('[OrderService] Email dispatch error:', err.message)
  );

  return orderData;
}

/**
 * Cancel an order and restore inventory in transaction
 */
export async function cancelOrder(orderNumber, reason = 'Cancelled by client') {
  const orderRef = db.collection('orders').doc(orderNumber);
  const snap = await orderRef.get();

  if (!snap.exists) {
    throw new Error(`Order ${orderNumber} does not exist.`);
  }

  const order = snap.data();
  if (order.status === 'cancelled') {
    throw new Error('This order has already been cancelled.');
  }
  if (['shipped', 'out_for_delivery', 'delivered'].includes(order.status)) {
    throw new Error('This order has already departed our studio and cannot be automatically cancelled.');
  }

  await db.runTransaction(async (transaction) => {
    // Restore inventory
    // All reads first, then writes (Firestore transaction rule).
    const reads = await readProducts(transaction, sumQuantities(order.items));
    for (const { ref, snap, qty } of reads) {
      if (!snap.exists) continue;
      const currentStock = snap.data().stock || 0;
      transaction.update(ref, {
        stock: currentStock + qty,
        updatedAt: new Date().toISOString(),
      });
    }

    transaction.update(orderRef, {
      status: 'cancelled',
      cancellationReason: reason,
      updatedAt: new Date().toISOString(),
      statusHistory: [
        ...(order.statusHistory || []),
        {
          status: 'cancelled',
          at: new Date().toISOString(),
          note: reason,
        },
      ],
    });
  });

  return { success: true, orderNumber, status: 'cancelled' };
}

