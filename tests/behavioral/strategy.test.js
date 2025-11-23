import assert from 'node:assert';
import { describe } from 'node:test';

import {
  FixedDiscountStrategy,
  NoDiscountStrategy,
  ShoppingCart,
} from '../../src/behavioral/strategy.js';
import { assertNoComments } from '../../utils/assert-no-comments.js';
import { optional } from '../../utils/optional.js';

describe('Strategy Pattern', () => {
  optional('NoDiscountStrategy returns full sum', () => {
    const cart = new ShoppingCart(new NoDiscountStrategy());
    cart.addItem(50);
    cart.addItem(30);

    assert.strictEqual(cart.calculateTotal(), 80);

    [ShoppingCart, NoDiscountStrategy].forEach((fn) => assertNoComments(fn));
  });

  optional('FixedDiscountStrategy applies flat discount', () => {
    const cart = new ShoppingCart(new FixedDiscountStrategy(20));
    cart.addItem(50);
    cart.addItem(30);

    assert.strictEqual(cart.calculateTotal(), 60);

    [ShoppingCart, FixedDiscountStrategy].forEach((fn) => assertNoComments(fn));
  });

  optional('FixedDiscountStrategy does not go below 0', () => {
    const cart = new ShoppingCart(new FixedDiscountStrategy(100));
    cart.addItem(50);
    cart.addItem(30);

    assert.strictEqual(cart.calculateTotal(), 0);

    [ShoppingCart, NoDiscountStrategy].forEach((fn) => assertNoComments(fn));
  });

  optional('ShoppingCart allows switching strategies', () => {
    const cart = new ShoppingCart(new NoDiscountStrategy());
    cart.addItem(50);
    cart.addItem(30);

    assert.strictEqual(cart.calculateTotal(), 80);

    cart.setStrategy(new FixedDiscountStrategy(10));
    assert.strictEqual(cart.calculateTotal(), 70);

    cart.setStrategy(new FixedDiscountStrategy(30));
    assert.strictEqual(cart.calculateTotal(), 50);

    [ShoppingCart, NoDiscountStrategy, FixedDiscountStrategy].forEach((fn) =>
      assertNoComments(fn)
    );
  });
});
