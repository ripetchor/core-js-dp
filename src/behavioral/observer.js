import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =======================================================
 * https://refactoring.guru/design-patterns/observer
 * =======================================================
 */

/**
 * Subject: maintains a list of observers and notifies them.
 */
export class NewsAgency {
  /** @type {Channel[]} */
  observers = [];

  /**
   * Adds an observer.
   * @param {Channel} observer
   */
  attach(/* observer */) {
    throwNotImplementedError();
  }

  /**
   * Removes an observer.
   * @param {Channel} observer
   */
  detach(/* observer */) {
    throwNotImplementedError();
  }

  /**
   * Notifies all observers with the news.
   * @param {string} news
   * @returns {void}
   */
  notify(/* news */) {
    throwNotImplementedError();
  }
}

/**
 * Observer: receives updates from the subject.
 */
export class Channel {
  /**
   * @param {string} name
   */
  constructor(name) {
    this.name = name;
    this.news = '';
  }

  /**
   * Receives an update from the NewsAgency.
   * @param {string} news
   */
  update(/* news */) {
    throwNotImplementedError();
  }
}
