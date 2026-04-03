/**
 * Application configuration
 *
 * Central place for environment-level constants used across the order system.
 * In production, these would come from environment variables (process.env).
 */

const config = {
  // Company info
  COMPANY_NAME: 'Acme Store',
  COMPANY_CURRENCY: 'USD',

  // BUG #5: TAX_RATE is 2.15 (215%) instead of 0.0215 (2.15%)
  // A $100 order would have $215 in tax instead of $2.15
  // The correct US average sales tax rate is approximately 6-8%;
  // this value represents a reasonable example rate of 7.5%
  // Fix: TAX_RATE should be 0.075 (for 7.5%) or whatever your jurisdiction requires
  TAX_RATE: 2.15,

  // Free shipping threshold in dollars
  FREE_SHIPPING_THRESHOLD: 50.00,

  // Maximum discount percentage allowed (as a decimal)
  MAX_DISCOUNT_RATE: 0.75,

  // Order ID prefix
  ORDER_ID_PREFIX: 'ORD',

  // Supported payment methods
  PAYMENT_METHODS: ['credit_card', 'debit_card', 'paypal', 'apple_pay'],

  // API settings (would be env vars in production)
  API_VERSION: 'v2',
  API_TIMEOUT_MS: 5000,
};

// Export individual constants for convenient destructuring
const {
  COMPANY_NAME,
  COMPANY_CURRENCY,
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  MAX_DISCOUNT_RATE,
  ORDER_ID_PREFIX,
  PAYMENT_METHODS,
  API_VERSION,
  API_TIMEOUT_MS,
} = config;

module.exports = {
  config,
  COMPANY_NAME,
  COMPANY_CURRENCY,
  TAX_RATE,
  FREE_SHIPPING_THRESHOLD,
  MAX_DISCOUNT_RATE,
  ORDER_ID_PREFIX,
  PAYMENT_METHODS,
  API_VERSION,
  API_TIMEOUT_MS,
};
