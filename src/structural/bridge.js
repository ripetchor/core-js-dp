import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ===============================================
 * https://refactoring.guru/design-patterns/bridge
 * ===============================================
 */

/**
 * Implementor interface.
 * Defines device operations.
 *
 * @abstract
 */
export class Device {
  /**
   * Turns device on.
   *
   * @abstract
   * @returns {string} - should return e.g., 'TV is on'
   */
  turnOn() {
    throw new Error(
      'Method "turnOn" is abstract and must be implemented in a subclass'
    );
  }

  /**
   * Turns device off.
   *
   * @abstract
   * @returns {string} - should return e.g., 'TV is off'
   */
  turnOff() {
    throw new Error(
      'Method "turnOff" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Concrete Implementor: TV.
 */
export class TV extends Device {
  /**
   * @public
   * @returns {string} - should return "TV is on"
   */
  turnOn() {
    throwNotImplementedError();
  }

  /**
   * @public
   * @returns {string} - should return "TV is off"
   */
  turnOff() {
    throwNotImplementedError();
  }
}

/**
 * Concrete Implementor: Radio.
 */
export class Radio extends Device {
  /**
   * @public
   * @returns {string} - should return "Radio is on"
   */
  turnOn() {
    throwNotImplementedError();
  }

  /**
   * @public
   * @returns {string} - should return "Radio is off"
   */
  turnOff() {
    throwNotImplementedError();
  }
}

/**
 * Abstraction.
 */
export class RemoteControl {
  /**
   * @param {Device} device
   */
  constructor(device) {
    this.device = device;
  }

  /**
   * Turns the device on.
   *
   * @returns {string} - delegates to device
   */
  powerOn() {
    throwNotImplementedError();
  }

  /**
   * Turns the device off.
   *
   * @returns {string} - delegates to device
   */
  powerOff() {
    throwNotImplementedError();
  }
}

/**
 * Refined Abstraction: adds extra feature.
 */
export class AdvancedRemoteControl extends RemoteControl {
  /**
   * Mutes the device.
   * @returns {string} - should return e.g., 'TV is muted'
   */
  mute() {
    throwNotImplementedError();
  }
}
