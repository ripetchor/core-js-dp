import assert from 'node:assert';
import { describe, it } from 'node:test';

import {
  Logistics,
  RoadLogistics,
  SeaLogistics,
  Transport,
} from '../../src/creational/factory-method.js';
import { optional } from '../../utils/optional.js';

describe('Factory Method Pattern', () => {
  optional('Base Logistics.createTransport must be abstract', () => {
    const log = new Logistics();

    assert.throws(() => log.createTransport(), /must be implemented/);
  });

  optional('Base Transport.deliver must be abstract', () => {
    const tr = new Transport();

    assert.throws(() => tr.deliver(), /must be implemented/);
  });

  optional('SeaLogistics should create Ship', () => {
    const logistics = new SeaLogistics();
    const transport = logistics.createTransport();

    assert.ok(transport instanceof Transport);
    assert.strictEqual(logistics.planDelivery(), 'Delivering by sea');
  });

  optional('RoadLogistics should create Truck', () => {
    const logistics = new RoadLogistics();
    const transport = logistics.createTransport();

    assert.ok(transport instanceof Transport);
    assert.strictEqual(logistics.planDelivery(), 'Delivering by road');
  });
});
