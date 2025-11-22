import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =======================================================
 * https://refactoring.guru/design-patterns/memento
 * =======================================================
 */

/**
 * Memento class: stores the state of the TextEditor
 */
export class TextMemento {
  /**
   * @param {string} content - The content to store in the memento
   */
  constructor(content) {
    /** @private */
    this.content = content;
  }

  /**
   * Retrieves the stored state.
   * @returns {string}
   */
  getContent() {
    return this.content;
  }
}

/**
 * Originator: The object whose state we want to save
 */
export class TextEditor {
  /**
   * @type {string}
   */
  content = '';

  /**
   * Updates the editor content
   * @param {string} text
   */
  write(/* text */) {
    throwNotImplementedError();
  }

  /**
   * Creates a snapshot (memento) of the current state
   * @returns {TextMemento}
   */
  save() {
    throwNotImplementedError();
  }

  /**
   * Restores the editor content from a memento
   * @param {TextMemento} memento
   * @returns {void}
   */
  restore(/* memento */) {
    throwNotImplementedError();
  }

  /**
   * Retrieves current content
   * @returns {string}
   */
  read() {
    throwNotImplementedError();
  }
}

/**
 * Caretaker: Manages the history of mementos
 */
export class History {
  /**
   * @type {TextMemento[]}
   */
  snapshots = [];

  /**
   * Adds a memento to the history stack
   * @param {TextMemento} memento
   */
  push(memento) {
    this.snapshots.push(memento);
  }

  /**
   * Removes and returns the most recent memento
   * @returns {TextMemento|undefined}
   */
  pop() {
    return this.snapshots.pop();
  }
}
