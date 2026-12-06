import crypto from 'crypto';
import { db } from '../config/firebase.js';

/**
 * Payment Provider Interface & Local Handler
 */
export class PaymentProvider {
  /**
   * Initiate payment transaction
   */
  async initiate({ orderNumber, amount, method, customer }) {
    if (method === 'cod') {
      return {
        success: true,
        method: 'cod',
        orderNumber,
        requiresAction: false,
        message: 'Order placed with Cash on Delivery. Cash is collected at your doorstep.',
      };
    }

    throw new Error(`Unsupported payment method: ${method}. Only Cash on Delivery (COD) is supported.`);
  }

  /**
   * Verify server-to-server webhook signature
   */
  verifyWebhookSignature(payload, signature) {
    const secret = process.env.PAYMENT_WEBHOOK_SECRET || 'aurelle_secret_webhook_key_2026';
    const computedSignature = crypto
      .createHmac('sha256', secret)
      .update(typeof payload === 'string' ? payload : JSON.stringify(payload))
      .digest('hex');

    return computedSignature === signature;
  }

  /**
   * Process payment confirmation webhook
   */
  async handleWebhook(event) {
    const { orderNumber, transactionId, status, amount } = event;

    const orderRef = db.collection('orders').doc(orderNumber);
    const snap = await orderRef.get();

    if (!snap.exists) {
      throw new Error(`Order ${orderNumber} not found.`);
    }

    const order = snap.data();

    if (status === 'PAID' || status === 'COMPLETED' || status === 'SUCCESS') {
      await orderRef.update({
        paymentStatus: 'paid',
        status: order.status === 'payment_pending' ? 'confirmed' : order.status,
        paymentRef: transactionId,
        paidAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        statusHistory: [
          ...(order.statusHistory || []),
          {
            status: 'payment_verified',
            at: new Date().toISOString(),
            note: `Payment verified via gateway. TID: ${transactionId}`,
          },
        ],
      });
      return { success: true, verified: true, orderNumber };
    }

    return { success: true, verified: false, orderNumber };
  }
}

export const paymentService = new PaymentProvider();

