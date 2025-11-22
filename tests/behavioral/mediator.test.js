import assert from 'node:assert';
import { describe } from 'node:test';
import { optional } from '../../utils/optional.js';

import {
  ConcreteChatMediator,
  Participant,
} from '../../src/behavioral/mediator.js';

describe('Mediator Pattern Chat', () => {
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
      { msg: 'Hi Alice!', sender: 'Bob' },
    ]);

    assert.deepStrictEqual(bob.receivedMessages, [
      { msg: 'Hello everyone!', sender: 'Alice' },
    ]);

    assert.deepStrictEqual(charlie.receivedMessages, [
      { msg: 'Hello everyone!', sender: 'Alice' },
      { msg: 'Hi Alice!', sender: 'Bob' },
    ]);
  });
});
