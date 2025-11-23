import assert from 'node:assert';
import { describe } from 'node:test';

import {
  AdvancedRemoteControl,
  Radio,
  RemoteControl,
  TV,
} from '../../src/structural/bridge.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Bridge Pattern', () => {
  optional('RemoteControl works with TV', () => {
    const tv = new TV();
    const remote = new RemoteControl(tv);

    const on = remote.powerOn();
    const off = remote.powerOff();

    assert.strictEqual(typeof on, 'string');
    assert.strictEqual(typeof off, 'string');
    assert.ok(on.includes('TV'));
    assert.ok(off.includes('TV'));

    [TV, RemoteControl].forEach((fn) => assertNoComments(fn));
  });

  optional('RemoteControl works with Radio', () => {
    const radio = new Radio();
    const remote = new RemoteControl(radio);

    const on = remote.powerOn();
    const off = remote.powerOff();

    assert.strictEqual(typeof on, 'string');
    assert.strictEqual(typeof off, 'string');
    assert.ok(on.includes('Radio'));
    assert.ok(off.includes('Radio'));

    [Radio, RemoteControl].forEach((fn) => assertNoComments(fn));
  });

  optional('AdvancedRemoteControl can mute device', () => {
    const tv = new TV();
    const advancedRemote = new AdvancedRemoteControl(tv);

    const muteMsg = advancedRemote.mute();
    assert.strictEqual(typeof muteMsg, 'string');
    assert.ok(muteMsg.includes('TV'));
    assert.ok(muteMsg.includes('muted'));

    [TV, AdvancedRemoteControl].forEach((fn) => assertNoComments(fn));
  });
});
