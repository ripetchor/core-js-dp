import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ================================================
 * https://refactoring.guru/design-patterns/command
 * ================================================
 */

/**
 * Receiver: the object that knows how to perform the actual work.
 */
export class Device {
  /**
   * @param {string} name - device name
   */
  constructor(name) {
    this.name = name;
  }

  /**
   * Turns the device on.
   * @returns {string} status message
   */
  turnOn() {
    return `${this.name} is ON`;
  }

  /**
   * Turns the device off.
   * @returns {string} status message
   */
  turnOff() {
    return `${this.name} is OFF`;
  }
}

/**
 * Command interface.
 * @abstract
 * @interface
 */
export class Command {
  /**
   * Executes the command.
   * @abstract
   * @returns {string}
   */
  execute() {
    throw new Error(
      'Method "execute" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Concrete Command: turns a device on.
 */
export class TurnOnCommand extends Command {
  /**
   * @param {Device} device
   */
  constructor(device) {
    super();

    this.device = device;
  }

  /**
   * @returns {string}
   */
  execute() {
    throwNotImplementedError();
  }
}

/**
 * Concrete Command: turns a device off.
 */
export class TurnOffCommand extends Command {
  /**
   * @param {Device} device
   */
  constructor(device) {
    super();

    this.device = device;
  }

  /**
   * @returns {string}
   */
  execute() {
    throwNotImplementedError();
  }
}

/**
 * Invoker: triggers commands.
 */
export class RemoteControl {
  /**
   * Executes a command.
   * @param {Command} command
   * @returns {string}
   */
  pressButton(/* command */) {
    throwNotImplementedError();
  }
}
