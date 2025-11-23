import assert from 'node:assert';
import { describe } from 'node:test';

import { History, TextEditor } from '../../src/behavioral/memento.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Memento Pattern', () => {
  optional('TextEditor saves and restores state correctly', () => {
    const editor = new TextEditor();
    const history = new History();

    editor.write('Version 1');
    history.push(editor.save());

    editor.write('Version 2');
    history.push(editor.save());

    editor.write('Version 3');
    assert.strictEqual(editor.read(), 'Version 3');

    editor.restore(history.pop());
    assert.strictEqual(editor.read(), 'Version 2');

    editor.restore(history.pop());
    assert.strictEqual(editor.read(), 'Version 1');

    assertNoComments(TextEditor);
  });
});
