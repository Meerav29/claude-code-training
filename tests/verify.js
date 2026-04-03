/**
 * Verification script for training exercises
 * Run with: node tests/verify.js
 *
 * This checks whether each bug has been fixed correctly.
 * Green checkmarks = fixed. Red X = still broken.
 */

const { applyDiscount } = require('../src/discount');
const { createOrder } = require('../src/order');
const { getOrderStatus } = require('../src/orderStatus');
const { calculateShipping } = require('../src/shipping');
const { TAX_RATE } = require('../src/config');

let passed = 0;
let failed = 0;

function check(description, condition, hint) {
  if (condition) {
    console.log(`  ✓ ${description}`);
    passed++;
  } else {
    console.log(`  ✗ ${description}`);
    console.log(`    Hint: ${hint}`);
    failed++;
  }
}

console.log('\n=== Claude Code Training — Verification ===\n');

// Bug #1: Discount calculation
console.log('Bug #1 — Discount calculation:');
const discount = applyDiscount(100, 'SAVE20');
check(
  '$100 order with SAVE20 should result in $80.00 final price',
  discount.finalPrice === 80.00,
  `Got ${discount.finalPrice} — the discount is being added instead of subtracted`
);
check(
  'Discount amount should be $20.00',
  discount.discountAmount === 20.00,
  `Got ${discount.discountAmount}`
);

// Bug #2: Order validation
console.log('\nBug #2 — Order input validation:');
const badQuantity = createOrder({ customerId: 'C1', productId: 'P1', quantity: -1, unitPrice: 10 });
const zeroQuantity = createOrder({ customerId: 'C1', productId: 'P1', quantity: 0, unitPrice: 10 });
check(
  'Negative quantity should be rejected',
  badQuantity.success === false,
  'quantity: -1 is being accepted — add validation'
);
check(
  'Zero quantity should be rejected',
  zeroQuantity.success === false,
  'quantity: 0 is being accepted — add validation'
);

// Bug #3: Status mapping
console.log('\nBug #3 — Order status mapping:');
const shippedStatus = getOrderStatus('shipped');
check(
  '"shipped" status should return "On its way!" label',
  shippedStatus.label === 'On its way!',
  `Got "${shippedStatus.label}" — check the STATUS_MAP key spelling`
);

// Bug #4: Shipping tiers
console.log('\nBug #4 — Shipping threshold:');
const shipping50 = calculateShipping(50.00);
const shipping49 = calculateShipping(49.99);
check(
  'Order of exactly $50.00 should get free shipping ($0)',
  shipping50 === 0,
  `Got $${shipping50} — check whether the comparison uses >= or >`
);
check(
  'Order of $49.99 should be charged $4.99',
  shipping49 === 4.99,
  `Got $${shipping49}`
);

// Bug #5: Tax rate
console.log('\nBug #5 — Tax rate config:');
check(
  'TAX_RATE should be less than 1 (i.e. a decimal like 0.075, not 215%)',
  TAX_RATE < 1,
  `Got ${TAX_RATE} — this is ${(TAX_RATE * 100).toFixed(0)}%, which is way too high`
);
check(
  'TAX_RATE should be greater than 0',
  TAX_RATE > 0,
  `Got ${TAX_RATE}`
);

// Summary
console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);

if (failed === 0) {
  console.log('\nAll bugs fixed! Great work.\n');
  console.log('Next step: commit your changes and push to GitHub.');
  console.log('Tell Claude: "Commit these fixes with a good message and push to my fork."\n');
} else {
  console.log(`\n${failed} bug(s) still need fixing. Check the hints above.\n`);
}

process.exit(failed > 0 ? 1 : 0);
