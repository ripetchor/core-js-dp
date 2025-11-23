import assert from 'node:assert';
import { describe } from 'node:test';

import {
  ModernChair,
  ModernFurnitureFactory,
  ModernSofa,
  VictorianChair,
  VictorianFurnitureFactory,
  VictorianSofa,
} from '../../src/creational/abstract-factory.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Abstract Factory Pattern', () => {
  optional('Victorian factory creates Victorian chair and sofa', () => {
    const factory = new VictorianFurnitureFactory();

    assert.ok(factory.createChair() instanceof VictorianChair);
    assert.ok(factory.createSofa() instanceof VictorianSofa);

    [VictorianFurnitureFactory, VictorianChair, VictorianSofa].forEach((fn) =>
      assertNoComments(fn)
    );
  });

  optional('Modern factory creates Modern chair and sofa', () => {
    const factory = new ModernFurnitureFactory();

    assert.ok(factory.createChair() instanceof ModernChair);
    assert.ok(factory.createSofa() instanceof ModernSofa);

    [ModernFurnitureFactory, ModernChair, ModernSofa].forEach((fn) =>
      assertNoComments(fn)
    );
  });
});
