import assert from 'node:assert';
import { describe } from 'node:test';

import {
  RoadLogistics,
  SeaLogistics,
  Transport,
} from '../../src/creational/factory-method.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Factory Method Pattern', () => {
  optional('SeaLogistics should create Ship', () => {
    const logistics = new SeaLogistics();
    const transport = logistics.createTransport();

    assert.ok(transport instanceof Transport);
    assert.strictEqual(logistics.planDelivery(), 'Delivering by sea');

    assertNoComments(SeaLogistics);
  });

  optional('RoadLogistics should create Truck', () => {
    const logistics = new RoadLogistics();
    const transport = logistics.createTransport();

    assert.ok(transport instanceof Transport);
    assert.strictEqual(logistics.planDelivery(), 'Delivering by road');

    assertNoComments(RoadLogistics);
  });
});
