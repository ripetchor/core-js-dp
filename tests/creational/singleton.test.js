import assert from 'node:assert';
import { describe } from 'node:test';

import { Logger } from '../../src/creational/singleton.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Singleton', () => {
  optional('should always return the same instance', () => {
    const logger1 = Logger.getInstance();
    const logger2 = Logger.getInstance();
    const logger3 = Logger.getInstance();

    assert.strictEqual(logger1, logger2);
    assert.strictEqual(logger2, logger3);

    assert.strictEqual(Object.is(logger1, logger2), true);
    assert.strictEqual(Object.is(logger2, logger3), true);

    assertNoComments(Logger);
  });
});
