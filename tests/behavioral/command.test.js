import assert from 'node:assert';
import { describe, it } from 'node:test';

import {
  Device,
  RemoteControl,
  TurnOffCommand,
  TurnOnCommand,
} from '../../src/behavioral/command.js';
import { optional } from '../../utils/optional.js';

describe('Command Pattern - simple version', () => {
  optional('should turn a device on', () => {
    const tv = new Device('TV');
    const remote = new RemoteControl();
    const command = new TurnOnCommand(tv);

    const result = remote.pressButton(command);
    assert.strictEqual(result, 'TV is ON');
  });

  optional('should turn a device off', () => {
    const radio = new Device('Radio');
    const remote = new RemoteControl();
    const command = new TurnOffCommand(radio);

    const result = remote.pressButton(command);
    assert.strictEqual(result, 'Radio is OFF');
  });

  optional('should work with multiple commands', () => {
    const tv = new Device('TV');
    const remote = new RemoteControl();

    const on = new TurnOnCommand(tv);
    const off = new TurnOffCommand(tv);

    assert.strictEqual(remote.pressButton(on), 'TV is ON');
    assert.strictEqual(remote.pressButton(off), 'TV is OFF');
  });
});
