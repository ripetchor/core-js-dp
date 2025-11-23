import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =================================================
 * https://refactoring.guru/design-patterns/strategy
 * =================================================
 */

/**
 * Strategy interface: defines the method for calculating a discount.
 * @abstract
 * @interface
 */
export class DiscountStrategy {
  /**
   * Calculates discounted price.
   * @abstract
   * @param {number[]} items - array of item prices
   * @returns {number} discounted total
   */
  calculate(items) {
    throw new Error(
      'Method "calculate" is abstract and must be implemented in a subclass' +
        ` ${items}`
    );
  }
}

/**
 * Concrete Strategy: no discount applied.
 */
export class NoDiscountStrategy extends DiscountStrategy {
  /**
   * Returns the sum of item prices.
   * @param {number[]} items
   * @returns {number}
   */
  calculate(/* items */) {
    throwNotImplementedError();
  }
}

/**
 * Concrete Strategy: fixed amount discount.
 */
export class FixedDiscountStrategy extends DiscountStrategy {
  /**
   * @param {number} discountAmount - flat discount to apply
   */
  constructor(discountAmount) {
    super();

    this.discountAmount = discountAmount;
  }

  /**
   * Subtracts fixed discount from total, minimum 0.
   * @param {number[]} items
   * @returns {number}
   */
  calculate(/* items */) {
    throwNotImplementedError();
  }
}

/**
 * Context: uses a discount strategy to calculate price.
 */
export class ShoppingCart {
  /**
   *  @type {number[]}
   */
  #items = [];

  /**
   * @param {DiscountStrategy} strategy
   */
  constructor(strategy) {
    this.strategy = strategy;
  }

  /**
   * Sets a new strategy.
   * @param {DiscountStrategy} strategy
   */
  setStrategy(/* strategy */) {
    throwNotImplementedError();
  }

  /**
   * Adds item price to the cart.
   * @param {number} item
   */
  addItem(/* item */) {
    throwNotImplementedError();
  }

  /**
   * Calculates total price using current strategy.
   * @returns {number}
   */
  calculateTotal() {
    throwNotImplementedError();
  }
}
