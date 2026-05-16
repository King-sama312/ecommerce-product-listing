/**
 * Calculate the discounted price of a product.
 * @param {Object} product - Product object with price and discountPercentage
 * @returns {number} Rounded discounted price
 */
export const discountedPrice = (p) =>
  Math.round(p.price * (1 - p.discountPercentage / 100));
