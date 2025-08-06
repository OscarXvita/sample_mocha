const assert = require('chai').assert;
const abs = require('../src/utils/abs');

describe('abs', () => {
  it('should return the absolute value of a positive number', () => {
    assert.equal(abs(5), 5);
  });

  it('should return the absolute value of a negative number', () => {
    assert.equal(abs(-5), 5);
  });

  it('should return 0 when given 0', () => {
    assert.equal(abs(0), 0);
  });
});