import assert from 'node:assert';
import { describe } from 'node:test';

import {
  Device,
  RemoteControl,
  TurnOffCommand,
  TurnOnCommand,
} from '../../src/behavioral/command.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Command Pattern', () => {
  optional('should turn a device on', () => {
    const tv = new Device('TV');
    const remote = new RemoteControl();
    const command = new TurnOnCommand(tv);

    const result = remote.pressButton(command);
    assert.strictEqual(result, 'TV is ON');

    [Device, RemoteControl, TurnOffCommand].forEach((fn) =>
      assertNoComments(fn)
    );
  });

  optional('should turn a device off', () => {
    const radio = new Device('Radio');
    const remote = new RemoteControl();
    const command = new TurnOffCommand(radio);

    const result = remote.pressButton(command);
    assert.strictEqual(result, 'Radio is OFF');

    [Device, RemoteControl, TurnOffCommand].forEach((fn) =>
      assertNoComments(fn)
    );
  });

  optional('should work with multiple commands', () => {
    const tv = new Device('TV');
    const remote = new RemoteControl();

    const on = new TurnOnCommand(tv);
    const off = new TurnOffCommand(tv);

    assert.strictEqual(remote.pressButton(on), 'TV is ON');
    assert.strictEqual(remote.pressButton(off), 'TV is OFF');

    [Device, RemoteControl, TurnOffCommand].forEach((fn) =>
      assertNoComments(fn)
    );
  });
});
