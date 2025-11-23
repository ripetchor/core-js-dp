import assert from 'node:assert';
import { describe } from 'node:test';

import {
  BasicNotifier,
  EmailNotifier,
  PushNotifier,
  SMSNotifier,
} from '../../src/structural/decorator.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Decorator Pattern', () => {
  optional('BasicNotifier sends basic notification', () => {
    const notifier = new BasicNotifier();
    const result = notifier.send('Hello');

    assert.strictEqual(typeof result, 'string');
    assert.ok(result.includes('Hello'));

    assertNoComments(BasicNotifier);
  });

  optional('EmailNotifier adds email delivery', () => {
    const notifier = new EmailNotifier(new BasicNotifier());
    const result = notifier.send('Hello');

    assert.strictEqual(typeof result, 'string');
    assert.ok(result.includes('Email'));
    assert.ok(result.includes('Hello'));

    [EmailNotifier, BasicNotifier].forEach((fn) => assertNoComments(fn));
  });

  optional('SMSNotifier adds SMS delivery', () => {
    const notifier = new SMSNotifier(new BasicNotifier());
    const result = notifier.send('Hello');

    assert.strictEqual(typeof result, 'string');
    assert.ok(result.includes('SMS'));
    assert.ok(result.includes('Hello'));

    [SMSNotifier, BasicNotifier].forEach((fn) => assertNoComments(fn));
  });

  optional('PushNotifier adds push delivery', () => {
    const notifier = new PushNotifier(new BasicNotifier());
    const result = notifier.send('Hello');

    assert.strictEqual(typeof result, 'string');
    assert.ok(result.includes('Push'));
    assert.ok(result.includes('Hello'));

    [PushNotifier, BasicNotifier].forEach((fn) => assertNoComments(fn));
  });

  optional('Multiple decorators combine correctly', () => {
    const notifier = new PushNotifier(
      new SMSNotifier(new EmailNotifier(new BasicNotifier()))
    );
    const result = notifier.send('Hello');

    assert.strictEqual(typeof result, 'string');
    assert.ok(result.includes('Email'));
    assert.ok(result.includes('SMS'));
    assert.ok(result.includes('Push'));
    assert.ok(result.includes('Hello'));

    [PushNotifier, SMSNotifier, EmailNotifier, BasicNotifier].forEach((fn) =>
      assertNoComments(fn)
    );
  });
});
