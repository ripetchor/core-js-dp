import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =======================================================
 * https://refactoring.guru/design-patterns/factory-method
 * =======================================================
 */

/**
 * Base abstract class for all types of transport.
 * This is the core of the Factory Method pattern. Each concrete transport
 * must implement its own delivery behavior.
 *
 * @abstract
 * @interface
 */
export class Transport {
  /**
   * Performs delivery.
   * @abstract
   * @returns {string}
   */
  deliver() {
    throw new Error(
      'Method "deliver" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Ship — a concrete product in the Factory Method pattern.
 * Used by sea logistics.
 */
export class Ship extends Transport {
  /**
   * @override
   * @returns {string}
   */
  deliver() {
    return 'Delivering by sea';
  }
}

/**
 * Truck — a concrete product in the Factory Method pattern.
 * Used by road logistics.
 */
export class Truck extends Transport {
  /**
   * @override
   * @returns {string}
   */
  deliver() {
    return 'Delivering by road';
  }
}

/**
 * Abstract logistics class.
 * Defines the interface for creating transport objects.
 *
 * Pattern logic:
 * - `planDelivery()` does not know which concrete transport will be created.
 * - Subclasses decide what specific transport to instantiate
 *   inside the `createTransport()` factory method.
 *
 * @abstract
 */
export class Logistics {
  /**
   * Factory Method: must return a transport instance.
   * @abstract
   * @returns {Transport}
   */
  createTransport() {
    throw new Error(
      'Method "createTransport" is abstract and must be implemented in a subclass'
    );
  }

  /**
   * High-level operation that delegates delivery
   * to the transport created by the factory method.
   *
   * @returns {string}
   */
  planDelivery() {
    const transport = this.createTransport();

    return transport.deliver();
  }
}

/**
 * Sea logistics — creates ships.
 * Must extend Logistics.
 */
export class SeaLogistics extends Logistics {
  /**
   * @override
   * @returns {Ship}
   */
  createTransport() {
    throwNotImplementedError();
  }
}

/**
 * Road logistics — creates trucks.
 * * Must extend Logistics.
 */
export class RoadLogistics extends Logistics {
  /**
   * @override
   * @returns {Truck}
   */
  createTransport() {
    throwNotImplementedError();
  }
}
