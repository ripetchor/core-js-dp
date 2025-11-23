import assert from 'node:assert';
import { describe } from 'node:test';

import {
  NewPaymentProcessor,
  OldPaymentProcessor,
  PaymentAdapter,
} from '../../src/structural/adapter.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Adapter Pattern', () => {
  optional('OldPaymentProcessor works as expected', () => {
    const oldProcessor = new OldPaymentProcessor();
    assert.strictEqual(oldProcessor.pay(100), 'Paid 100 via old processor');
  });

  optional('PaymentAdapter adapts NewPaymentProcessor to old interface', () => {
    const newProcessor = new NewPaymentProcessor();
    const adapter = new PaymentAdapter(newProcessor);

    assert.strictEqual(adapter.pay(200), 'Paid 200 via new processor');

    [NewPaymentProcessor, PaymentAdapter].forEach((fn) => assertNoComments(fn));
  });
});
