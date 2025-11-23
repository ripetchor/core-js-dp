import assert from 'node:assert';
import { describe } from 'node:test';

import { Channel, NewsAgency } from '../../src/behavioral/observer.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Observer Pattern', () => {
  optional('observers are notified when subject changes', () => {
    const agency = new NewsAgency();

    const channel1 = new Channel('Channel 1');
    const channel2 = new Channel('Channel 2');

    agency.attach(channel1);
    agency.attach(channel2);

    agency.notify('Breaking News!');
    assert.strictEqual(channel1.news, 'Breaking News!');
    assert.strictEqual(channel2.news, 'Breaking News!');

    agency.notify('More News!');
    assert.strictEqual(channel1.news, 'More News!');
    assert.strictEqual(channel2.news, 'More News!');

    [NewsAgency, Channel].forEach((fn) => assertNoComments(fn));
  });

  optional('detached observers do not receive updates', () => {
    const agency = new NewsAgency();
    const channel1 = new Channel('Channel 1');
    const channel2 = new Channel('Channel 2');

    agency.attach(channel1);
    agency.attach(channel2);

    agency.detach(channel1);

    agency.notify('News!');

    assert.strictEqual(channel1.news, '');
    assert.strictEqual(channel2.news, 'News!');

    [NewsAgency, Channel].forEach((fn) => assertNoComments(fn));
  });
});
