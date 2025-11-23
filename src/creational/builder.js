import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * ================================================
 * https://refactoring.guru/design-patterns/builder
 * ================================================
 */

/**
 * Product: complex object that is being built step by step.
 */
export class House {
  /**
   * @typedef {Object} HouseParams
   * @property {boolean} [hasBasement=false] - Whether the house has a basement.
   * @property {boolean} [hasWalls=false] - Whether the house has walls.
   * @property {boolean} [hasRoof=false] - Whether the house has a roof.
   * @property {string[]} [rooms=[]] - List of room names in the house.
   */

  /**
   * @param {HouseParams} [params={}] - House configuration options.
   */
  constructor({
    hasBasement = false,
    hasWalls = false,
    hasRoof = false,
    rooms = [],
  } = {}) {
    this.hasBasement = hasBasement;
    this.hasWalls = hasWalls;
    this.hasRoof = hasRoof;
    this.rooms = rooms;
  }
}

/**
 * Abstract Builder interface.
 *
 * @abstract
 * @interface
 */
export class HouseBuilder {
  buildBasement() {
    throw new Error(
      'Method "buildBasement" is abstract and must be implemented in a subclass'
    );
  }
  buildWalls() {
    throw new Error(
      'Method "buildWalls" is abstract and must be implemented in a subclass'
    );
  }
  buildRoof() {
    throw new Error(
      'Method "buildRoof" is abstract and must be implemented in a subclass'
    );
  }

  /**
   * @abstract
   * @param {string} room
   * @returns {this}
   */
  addRoom(room) {
    throw new Error(
      'Method "addRoom" is abstract and must be implemented in a subclass' +
        ` ${room}`
    );
  }

  /**
   * @abstract
   * @returns {House}
   */
  getResult() {
    throw new Error(
      'Method "getResult" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Concrete Builder that constructs standard houses.
 */
export class StandardHouseBuilder extends HouseBuilder {
  /**
   * @type {House}
   */
  house;

  constructor() {
    super();

    this.house = new House();
  }

  /**
   * Resets internal house state.
   *
   * @returns {void}
   */
  reset() {
    throwNotImplementedError();
  }

  /**
   * @returns {this}
   */
  buildBasement() {
    throwNotImplementedError();
  }

  /**
   * @returns {this}
   */
  buildWalls() {
    throwNotImplementedError();
  }

  /**
   * @returns {this}
   */
  buildRoof() {
    throwNotImplementedError();
  }

  /**
   * @param {string} name
   * @returns {this}
   */
  addRoom(/* name */) {
    throwNotImplementedError();
  }

  /**
   * @returns {House}
   */
  getResult() {
    throwNotImplementedError();
  }
}

/**
 * Director defines construction sequences.
 */
export class Director {
  /**
   * @param {HouseBuilder} builder
   */
  constructor(builder) {
    this.builder = builder;
  }

  /**
   * Must:
   * - build basement
   * - build walls
   * - build roof
   *
   * @returns {House}
   */
  buildMinimalHouse() {
    throwNotImplementedError();
  }

  /**
   * Must:
   * - build basement, walls, roof
   * - add rooms in exact order:
   *   ['Living room', 'Kitchen', 'Bedroom']
   *
   * @returns {House}
   */
  buildFullHouse() {
    throwNotImplementedError();
  }
}
