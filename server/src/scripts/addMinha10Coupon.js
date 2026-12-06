/**
 * Adds ONLY the MINHA10 coupon to Firestore. Touches nothing else.
 *
 * Usage (from the project root):
 *   npm run server:add-minha10
 *
 * Safe to run more than once: if MINHA10 already exists it is left unchanged.
 * Refuses to run without live Firebase credentials, so it can't "succeed"
 * against the throwaway in-memory store.
 */
import dotenv from 'dotenv';
dotenv.config();

import { db, isFirebaseConnected } from '../config/firebase.js';
import { INITIAL_COUPONS } from '../data/initialCoupons.js';

const CODE = 'MINHA10';

async function run() {
  if (!isFirebaseConnected) {
    console.error(
      `\n❌ Not connected to Firebase. Set FIREBASE_SERVICE_ACCOUNT_PATH or ` +
        `FIREBASE_SERVICE_ACCOUNT_JSON (or place serviceAccountKey.json in the project root) and try again.\n`
    );
    process.exit(1);
  }

  const coupon = INITIAL_COUPONS.find((c) => c.code === CODE);
  if (!coupon) {
    console.error(`\n❌ ${CODE} is missing from server/src/data/initialCoupons.js.\n`);
    process.exit(1);
  }

  const ref = db.collection('coupons').doc(CODE);
  const snap = await ref.get();

  if (snap.exists) {
    console.log(`\nℹ️  ${CODE} already exists — left unchanged:`);
    console.log(snap.data());
    process.exit(0);
  }

  await ref.set({ ...coupon, createdAt: new Date().toISOString() });
  console.log(`\n✓ Added coupon ${CODE} (${coupon.discountPercent}% off).\n`);
  process.exit(0);
}

run().catch((error) => {
  console.error(`\n❌ Failed to add ${CODE}:`, error.message);
  process.exit(1);
});
