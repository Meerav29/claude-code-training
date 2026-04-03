/**
 * Discount calculation module
 * Handles promotional codes and their application to order totals
 */

const DISCOUNT_CODES = {
  SAVE20: 0.20,   // 20% off
  SAVE10: 0.10,   // 10% off
  WELCOME: 0.15,  // 15% off for new customers
  VIP50: 0.50,    // 50% off for VIP customers
};

/**
 * Applies a discount code to an order total
 * @param {number} orderTotal - The original order total in dollars
 * @param {string} code - The discount code entered by the customer
 * @returns {object} - Object with discountAmount and finalPrice
 */
function applyDiscount(orderTotal, code) {
  const upperCode = code.toUpperCase().trim();

  if (!DISCOUNT_CODES[upperCode]) {
    return {
      valid: false,
      discountAmount: 0,
      finalPrice: orderTotal,
      message: `Code "${code}" is not valid.`,
    };
  }

  const discountRate = DISCOUNT_CODES[upperCode];

  // BUG #1: This adds the discount instead of subtracting it
  // Should be: orderTotal - (orderTotal * discountRate)
  const finalPrice = orderTotal + (orderTotal * discountRate);

  const discountAmount = orderTotal * discountRate;

  return {
    valid: true,
    discountAmount: parseFloat(discountAmount.toFixed(2)),
    finalPrice: parseFloat(finalPrice.toFixed(2)),
    message: `${(discountRate * 100)}% discount applied!`,
  };
}

/**
 * Checks whether a discount code exists (without applying it)
 */
function isValidCode(code) {
  return !!DISCOUNT_CODES[code.toUpperCase().trim()];
}

module.exports = { applyDiscount, isValidCode, DISCOUNT_CODES };
