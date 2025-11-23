import { throwNotImplementedError } from '../../utils/throw-not-implemented-error.js';

/**
 * =========================================================
 * https://refactoring.guru/design-patterns/abstract-factory
 * =========================================================
 */

/**
 * Abstract interface for a Chair.
 * Each concrete implementation must define its own behavior.
 *
 * @abstract
 * @interface
 */
export class Chair {
  /**
   * Returns a string describing how the chair looks.
   * @abstract
   * @returns {string}
   */
  hasLegs() {
    throw new Error(
      'Method "hasLegs" is abstract and must be implemented in a subclass'
    );
  }

  /**
   * Returns a string indicating whether you can sit on it.
   * @abstract
   * @returns {string}
   */
  sitOn() {
    throw new Error(
      'Method "sitOn" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Abstract interface for a Sofa.
 *
 * @abstract
 * @interface
 */
export class Sofa {
  /**
   * Returns a string describing the sofa's style.
   * @abstract
   * @returns {string}
   */
  lieOn() {
    throw new Error(
      'Method "lieOn" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Concrete Victorian Chair.
 */
export class VictorianChair extends Chair {
  hasLegs() {
    return 'Victorian chair has ornate wooden legs';
  }

  sitOn() {
    return 'Sitting on a Victorian chair';
  }
}

/**
 * Concrete Modern Chair.
 */
export class ModernChair extends Chair {
  hasLegs() {
    return 'Modern chair has minimalist metal legs';
  }

  sitOn() {
    return 'Sitting on a modern chair';
  }
}

/**
 * Concrete Victorian Sofa.
 */
export class VictorianSofa extends Sofa {
  lieOn() {
    return 'Lying on a Victorian sofa';
  }
}

/**
 * Concrete Modern Sofa.
 */
export class ModernSofa extends Sofa {
  lieOn() {
    return 'Lying on a modern sofa';
  }
}

/**
 * Abstract factory for creating families of furniture.
 *
 * @abstract
 */
export class FurnitureFactory {
  /**
   * Creates a chair.
   * @abstract
   * @returns {Chair}
   */
  createChair() {
    throw new Error(
      'Method "createChair" is abstract and must be implemented in a subclass'
    );
  }

  /**
   * Creates a sofa.
   * @abstract
   * @returns {Sofa}
   */
  createSofa() {
    throw new Error(
      'Method "createSofa" is abstract and must be implemented in a subclass'
    );
  }
}

/**
 * Concrete factory producing Victorian furniture.
 */
export class VictorianFurnitureFactory extends FurnitureFactory {
  /**
   * @public
   * @returns {VictorianChair}
   */
  createChair() {
    throwNotImplementedError();
  }

  /**
   * @public
   * @returns {VictorianSofa}
   */
  createSofa() {
    throwNotImplementedError();
  }
}

/**
 * Concrete factory producing Modern furniture.
 */
export class ModernFurnitureFactory extends FurnitureFactory {
  /**
   * @public
   * @returns {ModernChair}
   */
  createChair() {
    throwNotImplementedError();
  }

  /**
   * @public
   * @returns {ModernSofa}
   */
  createSofa() {
    throwNotImplementedError();
  }
}
