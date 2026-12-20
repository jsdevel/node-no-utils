'use strict';

var noUtils = require('./');
var assert = require('node:assert/strict');
var { describe, it } = require('node:test');

describe('no-utils', function() {
  describe('.transform', function() {
    it('should remove matching array items', function() {
      var input = [1,2,3,4,5];

      var result = noUtils.transform(input, function(input) {return input === 5;});
      assert.equal(result.length, 4);
      assert.notEqual(result, input);
      assert.equal(result[3], 4);
    });

    it('should remove matching object values', function() {
      var input = {foo: 5, boo: 6};

      var result = noUtils.transform(input, function(input) {return input === 5;});
      assert.equal(result.foo, undefined);
      assert.equal(result.boo, 6);
      assert.notEqual(result, input);
    });

    it('should return null for all other matches', function() {
      assert.equal(noUtils.transform(5, function(input) {return input === 5;}), null);
    });
  });
});
