import assert from 'node:assert';
import { describe } from 'node:test';

import {
  Director,
  House,
  StandardHouseBuilder,
} from '../../src/creational/builder.js';
import { optional } from '../../utils/optional.js';

describe('Builder Pattern', () => {
  optional('StandardHouseBuilder calls reset() inside getResult()', () => {
    const builder = new StandardHouseBuilder();

    builder.buildBasement().buildWalls().addRoom('A');
    const firstHouse = builder.getResult();

    assert.ok(firstHouse instanceof House);

    assert.notStrictEqual(builder.house, firstHouse);

    assert.strictEqual(builder.house.hasBasement, false);
    assert.strictEqual(builder.house.hasWalls, false);
    assert.strictEqual(builder.house.hasRoof, false);
    assert.deepStrictEqual(builder.house.rooms, []);

    builder.buildRoof().addRoom('X');
    const secondHouse = builder.getResult();

    assert.ok(secondHouse instanceof House);
    assert.strictEqual(secondHouse.hasRoof, true);
    assert.deepStrictEqual(secondHouse.rooms, ['X']);
  });

  optional('StandardHouseBuilder builds a complete house manually', () => {
    const builder = new StandardHouseBuilder();

    const house = builder
      .buildBasement()
      .buildWalls()
      .buildRoof()
      .addRoom('Living room')
      .addRoom('Bedroom')
      .getResult();

    assert.ok(house instanceof House);
    assert.strictEqual(house.hasBasement, true);
    assert.strictEqual(house.hasWalls, true);
    assert.strictEqual(house.hasRoof, true);
    assert.deepStrictEqual(house.rooms, ['Living room', 'Bedroom']);
  });

  optional('Director builds a minimal house', () => {
    const builder = new StandardHouseBuilder();
    const director = new Director(builder);

    const house = director.buildMinimalHouse();

    assert.strictEqual(house.hasBasement, true);
    assert.strictEqual(house.hasWalls, true);
    assert.strictEqual(house.hasRoof, true);
  });

  optional('Director builds a full-featured house', () => {
    const builder = new StandardHouseBuilder();
    const director = new Director(builder);

    const house = director.buildFullHouse();

    assert.strictEqual(house.hasBasement, true);
    assert.strictEqual(house.hasWalls, true);
    assert.strictEqual(house.hasRoof, true);
    assert.deepStrictEqual(house.rooms, ['Living room', 'Kitchen', 'Bedroom']);
  });
});
