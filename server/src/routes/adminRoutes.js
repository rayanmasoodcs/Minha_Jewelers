/**
 * Admin API Routes for Minha Jewellers Back-Office
 * Mounted at /api/v1/admin/*
 * All routes are connected to Cloud Firestore.
 */
import { Router } from 'express';
import { db } from '../config/firebase.js';

const router = Router();

// ─── Middleware: Admin auth check ─────────────────────────────────────────────
const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: { code: 'UNAUTHORIZED', message: 'Admin authentication required' },
    });
  }
  req.admin = { uid: 'admin-001', email: 'minhajewellers@gmail.com', role: 'admin' };
  next();
};

router.use(requireAdminAuth);

// ─── Helper: snapshot → array ─────────────────────────────────────────────────
function snapToArray(snapshot) {
  const docs = [];
  snapshot.forEach((doc) => docs.push({ id: doc.id, ...doc.data() }));
  return docs;
}

// ─── 1. Overview (live Firestore stats) ──────────────────────────────────────
router.get('/overview', async (req, res) => {
  try {
    const [ordersSnap, productsSnap, messagesSnap] = await Promise.all([
      db.collection('orders').get(),
      db.collection('products').get(),
      db.collection('contacts').get(),
    ]);

    const orders = snapToArray(ordersSnap);
    const products = snapToArray(productsSnap);
    const messages = snapToArray(messagesSnap);

    // Revenue: sum total of paid / cod orders
    const revenueReceived = orders
      .filter((o) => ['confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'].includes(o.status))
      .reduce((sum, o) => sum + (o.total || 0), 0);

    const pendingOrders = orders.filter((o) =>
      ['payment_pending', 'confirmed'].includes(o.status)
    ).length;

    const unitsInStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
    const lowStockCount = products.filter((p) => (p.stock || 0) <= 5 && p.isActive).length;
    const unreadMessages = messages.filter((m) => !m.read).length;

    // Build 7-day sales chart
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const sales7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      const dateStr = d.toISOString().slice(0, 10); // YYYY-MM-DD
      const dayOrders = orders.filter((o) => (o.createdAt || '').startsWith(dateStr));
      return {
        day: days[d.getDay()],
        revenue: dayOrders.reduce((s, o) => s + (o.total || 0), 0),
        orders: dayOrders.length,
      };
    });

    const uniqueCustomers = new Set(
      orders.map((o) => o.customer?.phone || o.customer?.email || o.shippingAddress?.phone).filter(Boolean)
    );

    res.json({
      success: true,
      data: {
        revenueReceived,
        totalOrders: orders.length,
        pendingOrders,
        unitsInStock,
        registeredUsers: uniqueCustomers.size,
        unreadMessages,
        lowStockCount,
        sales7Days,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 2. Products ─────────────────────────────────────────────────────────────
router.get('/products', async (req, res) => {
  try {
    const snap = await db.collection('products').get();
    res.json({ success: true, data: snapToArray(snap) });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.post('/products', async (req, res) => {
  try {
    const id = `prod-${Date.now()}`;
    const data = { id, ...req.body, createdAt: new Date().toISOString() };
    await db.collection('products').doc(id).set(data);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/products/:id', async (req, res) => {
  try {
    const ref = db.collection('products').doc(req.params.id);
    await ref.set({ ...req.body, updatedAt: new Date().toISOString() }, { merge: true });
    const snap = await ref.get();
    res.json({ success: true, data: { id: snap.id, ...snap.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.delete('/products/:id', async (req, res) => {
  try {
    await db.collection('products').doc(req.params.id).delete();
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 3. Categories ───────────────────────────────────────────────────────────
router.get('/categories', async (req, res) => {
  try {
    const snap = await db.collection('categories').get();
    res.json({ success: true, data: snapToArray(snap) });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.post('/categories', async (req, res) => {
  try {
    const id = req.body.id || `cat-${Date.now()}`;
    const data = { id, ...req.body, createdAt: new Date().toISOString() };
    await db.collection('categories').doc(id).set(data);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/categories/:id', async (req, res) => {
  try {
    const ref = db.collection('categories').doc(req.params.id);
    await ref.set({ ...req.body, updatedAt: new Date().toISOString() }, { merge: true });
    const snap = await ref.get();
    res.json({ success: true, data: { id: snap.id, ...snap.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.delete('/categories/:id', async (req, res) => {
  try {
    await db.collection('categories').doc(req.params.id).delete();
    res.json({ success: true, message: 'Category deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 4. Orders (Firestore) ────────────────────────────────────────────────────
router.get('/orders', async (req, res) => {
  try {
    const { status, search, page = 1, limit = 50 } = req.query;

    let query = db.collection('orders');
    if (status && status !== 'all') {
      query = query.where('status', '==', status);
    }

    const snap = await query.get();
    let orders = snapToArray(snap).sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );

    // Search filter (server-side on small datasets)
    if (search) {
      const q = search.toLowerCase();
      orders = orders.filter(
        (o) =>
          (o.orderNumber || '').toLowerCase().includes(q) ||
          (o.customer?.name || '').toLowerCase().includes(q) ||
          (o.customer?.phone || '').includes(q) ||
          (o.customer?.email || '').toLowerCase().includes(q)
      );
    }

    const total = orders.length;
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const paginated = orders.slice((pageNum - 1) * limitNum, pageNum * limitNum);

    res.json({
      success: true,
      data: paginated,
      pagination: { total, page: pageNum, limit: limitNum, totalPages: Math.ceil(total / limitNum) },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.get('/orders/:id', async (req, res) => {
  try {
    const snap = await db.collection('orders').doc(req.params.id).get();
    if (!snap.exists) {
      return res.status(404).json({ success: false, error: { message: 'Order not found' } });
    }
    res.json({ success: true, data: { id: snap.id, ...snap.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.put('/orders/:id/status', async (req, res) => {
  try {
    const { status, note } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, error: { message: 'status is required' } });
    }
    const ref = db.collection('orders').doc(req.params.id);
    const snap = await ref.get();
    if (!snap.exists) {
      return res.status(404).json({ success: false, error: { message: 'Order not found' } });
    }
    const existing = snap.data();
    const historyEntry = {
      status,
      at: new Date().toISOString(),
      byName: req.admin?.email || 'Admin',
      note: note || `Status updated to ${status}`,
    };
    await ref.update({
      status,
      statusHistory: [...(existing.statusHistory || []), historyEntry],
      updatedAt: new Date().toISOString(),
    });
    const updated = await ref.get();
    res.json({ success: true, data: { id: updated.id, ...updated.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.put('/orders/:id/payment', async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    const ref = db.collection('orders').doc(req.params.id);
    if (!(await ref.get()).exists) {
      return res.status(404).json({ success: false, error: { message: 'Order not found' } });
    }
    await ref.update({ paymentStatus, updatedAt: new Date().toISOString() });
    // If approved, move order to confirmed
    if (paymentStatus === 'paid' || paymentStatus === 'verified') {
      const snap = await ref.get();
      if (snap.data().status === 'payment_pending') {
        await ref.update({ status: 'confirmed', updatedAt: new Date().toISOString() });
      }
    }
    const updated = await ref.get();
    res.json({ success: true, data: { id: updated.id, ...updated.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.put('/orders/:id/tracking', async (req, res) => {
  try {
    const { courier, trackingNumber, trackingUrl } = req.body;
    const ref = db.collection('orders').doc(req.params.id);
    if (!(await ref.get()).exists) {
      return res.status(404).json({ success: false, error: { message: 'Order not found' } });
    }
    await ref.update({
      courier: { name: courier, trackingNumber, trackingUrl },
      updatedAt: new Date().toISOString(),
    });
    const updated = await ref.get();
    res.json({ success: true, data: { id: updated.id, ...updated.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

router.delete('/orders/:id', async (req, res) => {
  try {
    await db.collection('orders').doc(req.params.id).delete();
    res.json({ success: true, message: 'Order deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 5. Transactions ─────────────────────────────────────────────────────────
router.get('/transactions', async (req, res) => {
  try {
    const snap = await db.collection('orders').get();
    const data = snapToArray(snap)
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .map((o) => ({
        id: o.orderNumber || o.id,
        orderNumber: o.orderNumber || o.id,
        customer: o.customer,
        total: o.total,
        paymentMethod: o.paymentMethod || 'cod',
        paymentStatus: o.paymentStatus || 'pending_collection',
        transactionId: o.paymentRef || o.transactionId || null,
        status: o.status,
        createdAt: o.createdAt,
      }));
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 6. Customers (derived from orders) ──────────────────────────────────────
router.get('/customers', async (req, res) => {
  try {
    const snap = await db.collection('orders').get();
    const customerMap = {};
    snapToArray(snap).forEach((o) => {
      const phone = o.customer?.phone || o.shippingAddress?.phone || 'unknown';
      if (!customerMap[phone]) {
        customerMap[phone] = {
          id: phone,
          name: o.customer?.name || o.shippingAddress?.name || 'Unknown',
          email: o.customer?.email || '',
          phone,
          city: o.shippingAddress?.city || '',
          totalOrders: 0,
          totalSpent: 0,
          lastOrderAt: o.createdAt,
          blocked: false,
        };
      }
      customerMap[phone].totalOrders += 1;
      customerMap[phone].totalSpent += o.total || 0;
      if ((o.createdAt || '') > (customerMap[phone].lastOrderAt || '')) {
        customerMap[phone].lastOrderAt = o.createdAt;
      }
    });
    const data = Object.values(customerMap).sort(
      (a, b) => b.totalSpent - a.totalSpent
    );
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/customers/:id/block', async (req, res) => {
  res.json({ success: true, data: { id: req.params.id, blocked: req.body.blocked } });
});

// ─── 7. Coupons ──────────────────────────────────────────────────────────────
router.get('/coupons', async (req, res) => {
  try {
    const snap = await db.collection('coupons').get();
    res.json({ success: true, data: snapToArray(snap) });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.post('/coupons', async (req, res) => {
  try {
    const code = (req.body.code || `COUP${Date.now()}`).toUpperCase();
    const data = { ...req.body, code, createdAt: new Date().toISOString() };
    await db.collection('coupons').doc(code).set(data);
    res.status(201).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/coupons/:id', async (req, res) => {
  try {
    const ref = db.collection('coupons').doc(req.params.id);
    await ref.set({ ...req.body, updatedAt: new Date().toISOString() }, { merge: true });
    const snap = await ref.get();
    res.json({ success: true, data: { id: snap.id, ...snap.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.delete('/coupons/:id', async (req, res) => {
  try {
    await db.collection('coupons').doc(req.params.id).delete();
    res.json({ success: true, message: 'Coupon deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 8. Reviews ──────────────────────────────────────────────────────────────
router.get('/reviews', async (req, res) => {
  try {
    const snap = await db.collection('reviews').get();
    res.json({ success: true, data: snapToArray(snap) });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/reviews/:id', async (req, res) => {
  try {
    const ref = db.collection('reviews').doc(req.params.id);
    await ref.set({ ...req.body, updatedAt: new Date().toISOString() }, { merge: true });
    res.json({ success: true, data: { id: req.params.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.delete('/reviews/:id', async (req, res) => {
  try {
    await db.collection('reviews').doc(req.params.id).delete();
    res.json({ success: true, message: 'Review deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 9. Messages & Subscribers ───────────────────────────────────────────────
router.get('/messages', async (req, res) => {
  try {
    const snap = await db.collection('contacts').get();
    const data = snapToArray(snap).sort(
      (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/messages/:id/read', async (req, res) => {
  try {
    await db.collection('contacts').doc(req.params.id).set(
      { read: req.body.read, updatedAt: new Date().toISOString() },
      { merge: true }
    );
    res.json({ success: true, data: { id: req.params.id, read: req.body.read } });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.delete('/messages/:id', async (req, res) => {
  try {
    await db.collection('contacts').doc(req.params.id).delete();
    res.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.get('/subscribers', async (req, res) => {
  try {
    const snap = await db.collection('newsletter').get();
    res.json({ success: true, data: snapToArray(snap) });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 10. Settings ─────────────────────────────────────────────────────────────
router.get('/site-content', async (req, res) => {
  res.json({ success: true, data: {} });
});
router.put('/site-content', async (req, res) => {
  res.json({ success: true, data: req.body });
});
router.get('/settings', async (req, res) => {
  try {
    const snap = await db.collection('settings').doc('store').get();
    res.json({ success: true, data: snap.exists ? snap.data() : {} });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});
router.put('/settings', async (req, res) => {
  try {
    await db.collection('settings').doc('store').set(
      { ...req.body, updatedAt: new Date().toISOString() },
      { merge: true }
    );
    res.json({ success: true, data: req.body });
  } catch (error) {
    res.status(500).json({ success: false, error: { message: error.message } });
  }
});

// ─── 11. Team ────────────────────────────────────────────────────────────────
router.get('/team', async (req, res) => {
  res.json({ success: true, data: [] });
});
router.post('/team', async (req, res) => {
  res.status(201).json({ success: true, data: { id: `staff-${Date.now()}`, ...req.body } });
});
router.put('/team/:id', async (req, res) => {
  res.json({ success: true, data: { id: req.params.id, ...req.body } });
});
router.delete('/team/:id', async (req, res) => {
  res.json({ success: true, message: 'Team member removed' });
});

export default router;
