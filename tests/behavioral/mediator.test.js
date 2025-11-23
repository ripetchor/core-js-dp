import assert from 'node:assert';
import { describe } from 'node:test';

import { optional } from '../../utils/optional.js';

import {
  ConcreteChatMediator,
  Participant,
} from '../../src/behavioral/mediator.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';

describe('Mediator Pattern', () => {
  optional('messages are routed correctly via mediator', () => {
    const alice = new Participant('Alice');
    const bob = new Participant('Bob');
    const charlie = new Participant('Charlie');

    const chat = new ConcreteChatMediator();
    chat.register(alice);
    chat.register(bob);
    chat.register(charlie);

    alice.send('Hello everyone!');
    bob.send('Hi Alice!');

    assert.deepStrictEqual(alice.receivedMessages, [
      { message: 'Hi Alice!', senderName: 'Bob' },
    ]);

    assert.deepStrictEqual(bob.receivedMessages, [
      { message: 'Hello everyone!', senderName: 'Alice' },
    ]);

    assert.deepStrictEqual(charlie.receivedMessages, [
      { message: 'Hello everyone!', senderName: 'Alice' },
      { message: 'Hi Alice!', senderName: 'Bob' },
    ]);

    [Participant, ConcreteChatMediator].forEach((fn) => assertNoComments(fn));
  });
});
