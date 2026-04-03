/**
 * Order creation module
 * Handles new order submission and basic order structure
 */

const { applyDiscount } = require('./discount');
const { calculateShipping } = require('./shipping');
const { TAX_RATE } = require('./config');

/**
 * Creates a new order object
 * @param {object} params - Order parameters
 * @param {string} params.customerId - The customer's ID
 * @param {string} params.productId - The product being ordered
 * @param {number} params.quantity - How many units the customer wants
 * @param {number} params.unitPrice - Price per unit in dollars
 * @param {string} [params.discountCode] - Optional discount code
 * @returns {object} - The complete order object or an error
 */
function createOrder({ customerId, productId, quantity, unitPrice, discountCode }) {
  // Validate required fields
  if (!customerId) {
    return { success: false, error: 'Customer ID is required.' };
  }
  if (!productId) {
    return { success: false, error: 'Product ID is required.' };
  }
  if (unitPrice === undefined || unitPrice === null) {
    return { success: false, error: 'Unit price is required.' };
  }
  if (unitPrice < 0) {
    return { success: false, error: 'Unit price cannot be negative.' };
  }

  // BUG #2: No validation for quantity
  // Missing check: if (!quantity || quantity < 1) return error
  // A customer can submit quantity: 0, -1, -100, etc. and it goes through

  const subtotal = quantity * unitPrice;
  const shipping = calculateShipping(subtotal);
  const tax = subtotal * TAX_RATE;

  let discountAmount = 0;
  let discountMessage = null;

  if (discountCode) {
    const discountResult = applyDiscount(subtotal, discountCode);
    if (discountResult.valid) {
      discountAmount = discountResult.discountAmount;
      discountMessage = discountResult.message;
    }
  }

  const total = subtotal - discountAmount + shipping + tax;

  return {
    success: true,
    order: {
      id: `ORD-${Date.now()}`,
      customerId,
      productId,
      quantity,
      unitPrice,
      subtotal: parseFloat(subtotal.toFixed(2)),
      discountAmount: parseFloat(discountAmount.toFixed(2)),
      discountMessage,
      shipping: parseFloat(shipping.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      createdAt: new Date().toISOString(),
      status: 'pending',
    },
  };
}

module.exports = { createOrder };
