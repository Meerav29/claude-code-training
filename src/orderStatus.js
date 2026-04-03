/**
 * Order status module
 * Translates internal API status codes into customer-friendly labels
 *
 * Our internal API returns machine-readable status codes.
 * This module converts them into human-readable strings for the customer UI.
 */

// Status codes returned by our order processing API
const STATUS_MAP = {
  pending: {
    label: 'Order received',
    description: 'We\'ve received your order and are processing it.',
    color: 'blue',
  },
  processing: {
    label: 'Being prepared',
    description: 'Your order is being picked and packed.',
    color: 'yellow',
  },
  // BUG #3: Key is misspelled as "shiped" (one 'p') but the API sends "shipped" (two 'p's)
  // So lookups for "shipped" always fall through to the default case
  shiped: {
    label: 'On its way!',
    description: 'Your order has been shipped and is on its way to you.',
    color: 'green',
  },
  delivered: {
    label: 'Delivered',
    description: 'Your order has been delivered.',
    color: 'green',
  },
  cancelled: {
    label: 'Cancelled',
    description: 'This order has been cancelled.',
    color: 'red',
  },
  refunded: {
    label: 'Refunded',
    description: 'A refund has been issued for this order.',
    color: 'gray',
  },
};

/**
 * Gets the customer-facing status information for an order
 * @param {string} apiStatus - The raw status code from the API
 * @returns {object} - Status label, description, and display color
 */
function getOrderStatus(apiStatus) {
  const status = STATUS_MAP[apiStatus];

  if (!status) {
    return {
      label: 'Unknown status',
      description: 'We\'re having trouble determining your order status. Please contact support.',
      color: 'gray',
    };
  }

  return status;
}

/**
 * Returns all possible statuses (useful for filtering/display)
 */
function getAllStatuses() {
  return Object.keys(STATUS_MAP);
}

module.exports = { getOrderStatus, getAllStatuses, STATUS_MAP };
