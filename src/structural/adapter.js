import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ================================================
 * https://refactoring.guru/design-patterns/adapter
 * ================================================
 */

/**
 * Old payment system interface.
 */
export class OldPaymentProcessor {
  /**
   * Processes payment with old method.
   * @param {number} amount
   * @returns {string}
   */
  pay(amount) {
    return `Paid ${amount} via old processor`;
  }
}

/**
 * New payment system interface.
 */
export class NewPaymentProcessor {
  /**
   * @param {number} value
   * @returns {string}
   */
  makePayment(value) {
    return `Paid ${value} via new processor`;
  }
}

/**
 * Adapter to make NewPaymentProcessor compatible
 * with the old payment interface.
 */
export class PaymentAdapter {
  /**
   * @param {NewPaymentProcessor} newProcessor
   */
  constructor(/* newProcessor */) {
    throwNotImplementedError();
  }

  /**
   * @param {number} amount
   * @returns {string}
   */
  pay(/* amount */) {
    throwNotImplementedError();
  }
}
