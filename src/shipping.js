/**
 * Shipping calculation module
 * Determines shipping cost based on order subtotal
 *
 * Shipping tiers:
 * - Orders $50.00 and above: FREE
 * - Orders $25.00 to $49.99: $4.99 standard
 * - Orders under $25.00: $7.99 standard
 */

const SHIPPING_TIERS = [
  { minOrderValue: 50.00, cost: 0,    label: 'Free shipping' },
  { minOrderValue: 25.00, cost: 4.99, label: 'Standard shipping' },
  { minOrderValue: 0,     cost: 7.99, label: 'Standard shipping' },
];

/**
 * Calculates the shipping cost for an order
 * @param {number} orderSubtotal - The order total before shipping and tax
 * @returns {number} - The shipping cost in dollars
 */
function calculateShipping(orderSubtotal) {
  // BUG #4: Using strict greater-than (>) instead of greater-than-or-equal (>=)
  // This means an order of exactly $50.00 falls through to the $4.99 tier
  // Should be: orderSubtotal >= tier.minOrderValue
  for (const tier of SHIPPING_TIERS) {
    if (orderSubtotal > tier.minOrderValue) {
      return tier.cost;
    }
  }

  return SHIPPING_TIERS[SHIPPING_TIERS.length - 1].cost;
}

/**
 * Returns the shipping label for a given order total
 */
function getShippingLabel(orderSubtotal) {
  for (const tier of SHIPPING_TIERS) {
    if (orderSubtotal >= tier.minOrderValue) {
      return tier.label;
    }
  }
  return 'Standard shipping';
}

/**
 * Returns whether an order qualifies for free shipping
 */
function qualifiesForFreeShipping(orderSubtotal) {
  return orderSubtotal >= SHIPPING_TIERS[0].minOrderValue;
}

module.exports = { calculateShipping, getShippingLabel, qualifiesForFreeShipping };
