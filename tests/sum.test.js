const assert = require('chai').assert;
const sum = require('../src/utils/sum');

describe('sum', () => {
  it('adds 1 + 2 to equal 3', () => {
    assert.equal(sum(1, 2), 3);
  });

  it('adds -1 + 2 to equal 1', () => {
    assert.equal(sum(-1, 2), 1);
  });

  it('adds -1 + -2 to equal -3', () => {
    assert.equal(sum(-1, -2), -3);
  });
});