/**
 * Pushes the December 2026 catalog additions to Firestore.
 *
 *   1. Creates the 12 new products (MJ-032 … MJ-043) if they don't exist yet.
 *   2. Appends the new studio photos to existing products' image lists.
 *
 * Nothing else is changed: prices, stock, names and descriptions already in
 * Firestore (including edits made in the admin panel) are left as they are.
 *
 * Usage (from the project root):
 *   npm run server:add-new-products            # dry run, shows what would change
 *   npm run server:add-new-products -- --apply # writes to Firestore
 *
 * Safe to run more than once. Refuses to run without live Firebase credentials.
 */
import dotenv from 'dotenv';
dotenv.config();

import { db, isFirebaseConnected } from '../config/firebase.js';
import { INITIAL_PRODUCTS } from '../data/initialProducts.js';

const APPLY = process.argv.includes('--apply');
const NEW_IDS = Array.from({ length: 12 }, (_, i) => `mj-${String(32 + i).padStart(3, '0')}`);
const isStudio = (img) => typeof img?.url === 'string' && img.url.endsWith('-studio.jpeg');
const urlOf = (img) => (typeof img === 'string' ? img : img?.url);

async function run() {
  if (!isFirebaseConnected) {
    console.error(
      `\n❌ Not connected to Firebase. Set FIREBASE_SERVICE_ACCOUNT_PATH or ` +
        `FIREBASE_SERVICE_ACCOUNT_JSON (or place serviceAccountKey.json in the project root) and try again.\n`
    );
    process.exit(1);
  }

  console.log(APPLY ? '\nApplying changes to Firestore…\n' : '\nDry run (add --apply to write):\n');
  let created = 0;
  let updated = 0;

  for (const prod of INITIAL_PRODUCTS) {
    const ref = db.collection('products').doc(prod.id);
    const snap = await ref.get();

    if (NEW_IDS.includes(prod.id)) {
      if (snap.exists) {
        console.log(`  = ${prod.id} ${prod.name} — already exists, left unchanged`);
        continue;
      }
      console.log(`  + ${prod.id} ${prod.name} [PKR ${prod.price}]`);
      if (APPLY) await ref.set(prod);
      created++;
      continue;
    }

    const studio = (prod.images || []).filter(isStudio);
    if (!studio.length || !snap.exists) continue;

    const current = Array.isArray(snap.data().images) ? snap.data().images : [];
    const have = new Set(current.map(urlOf));
    const missing = studio.filter((img) => !have.has(img.url));
    if (!missing.length) continue;

    const additions = missing.map((img, i) => ({ ...img, order: current.length + i + 1 }));
    console.log(`  ~ ${prod.id} ${prod.name} — adding ${additions.length} studio photo(s)`);
    if (APPLY) await ref.update({ images: [...current, ...additions], updatedAt: new Date().toISOString() });
    updated++;
  }

  console.log(
    `\n${APPLY ? '✓ Done' : 'Would change'}: ${created} new product(s), ${updated} product(s) with new photos.\n`
  );
  process.exit(0);
}

run().catch((error) => {
  console.error('\n❌ Failed:', error.message);
  process.exit(1);
});
