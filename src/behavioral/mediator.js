import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =================================================
 * https://refactoring.guru/design-patterns/mediator
 * =================================================
 */

/**
 * Mediator interface.
 * Components (participants) use this to notify events (send messages).
 * @abstract
 * @interface
 */
export class ChatMediator {
  /**
   * Notifies all participants except sender.
   * @abstract
   * @param {Participant} sender
   * @param {string} message
   */
  notify(sender, message) {
    throw new Error(
      'Method "notify" is abstract and must be implemented in a subclass' +
        ` ${sender}: ${message}`
    );
  }
}

/**
 * Base component: stores mediator reference.
 */
export class Participant {
  /**
   *  @type {ChatMediator|null}
   */
  mediator = null;

  /**
   *  @type {{message: string, senderName: string}[]}
   */
  receivedMessages = [];

  /**
   * @param {string} name
   */
  constructor(name) {
    this.name = name;
  }

  /**
   * Sets the mediator.
   * @param {ChatMediator} mediator
   */
  setMediator(/* mediator */) {
    throwNotImplementedError();
  }

  /**
   * Sends a message via the mediator.
   * @param {string} message
   */
  send(/* message */) {
    throwNotImplementedError();
  }

  /**
   * Receives a message and stores it in history.
   * @param {string} message
   * @param {string} senderName
   */
  receive(/* message, senderName */) {
    throwNotImplementedError();
  }
}

/**
 * Concrete Mediator: coordinates chat messages.
 */
export class ConcreteChatMediator extends ChatMediator {
  /**
   *  @type {Participant[]}
   */
  participants = [];

  /**
   * Registers a participant to the chat.
   * @param {Participant} participant
   */
  register(/* participant */) {
    throwNotImplementedError();
  }

  /**
   * Notify all participants except sender.
   * @param {Participant} sender
   * @param {string} message
   */
  notify(/* sender, message */) {
    throwNotImplementedError();
  }
}
