import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ==================================================
 * https://refactoring.guru/design-patterns/decorator
 * ==================================================
 */

/**
 * Component interface.
 * @abstract
 */
export class Notifier {
  /**
   * Sends a message.
   * @abstract
   * @param {string} message
   * @returns {string} - should return description of delivery
   */
  send(message) {
    throw new Error(
      'Method "send" is abstract and must be implemented in a subclass' +
        ` ${message}`
    );
  }
}

/**
 * Concrete Component: basic notifier.
 */
export class BasicNotifier extends Notifier {
  /**
   * @param {string} message
   * @returns {string} - returns "Notification: <message>"
   */
  send(/* message */) {
    throwNotImplementedError();
  }
}

/**
 * Base Decorator.
 */
export class NotifierDecorator extends Notifier {
  /**
   * @param {Notifier} notifier
   */
  constructor(notifier) {
    super();
    this.notifier = notifier;
  }

  /**
   * @param {string} message
   * @returns {string}
   */
  send(/* message */) {
    throwNotImplementedError();
  }
}

/**
 * Concrete Decorator: Email notifications.
 */
export class EmailNotifier extends NotifierDecorator {
  /**
   * @param {string} message
   * @returns {string} - adds "Email: <message>" to delivery
   */
  send(/* message */) {
    throwNotImplementedError();
  }
}

/**
 * Concrete Decorator: SMS notifications.
 */
export class SMSNotifier extends NotifierDecorator {
  /**
   * @param {string} message
   * @returns {string} - adds "SMS: <message>" to delivery
   */
  send(/* message */) {
    throwNotImplementedError();
  }
}

/**
 * Concrete Decorator: Push notifications.
 */
export class PushNotifier extends NotifierDecorator {
  /**
   * @param {string} message
   * @returns {string} - adds "Push: <message>" to delivery
   */
  send(/* message */) {
    throwNotImplementedError();
  }
}
