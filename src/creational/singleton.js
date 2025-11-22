import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ==================================================
 * https://refactoring.guru/design-patterns/singleton
 * ==================================================
 */

/**
 * Singleton Logger class.
 * Ensures only one logger instance exists.
 */
export class Logger {
  /** @type {Logger | null} */
  static #instance = null;

  /**
   * Returns the singleton instance.
   *
   * @returns {Logger}
   */
  static getInstance() {
    throwNotImplementedError();
  }
}
