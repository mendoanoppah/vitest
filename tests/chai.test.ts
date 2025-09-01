import { assert, describe, expect, it } from "vitest";

function sayHello(name: string): string {
  return `hello ${name}`;
}

describe('sayHello', () => {
  it('should return with me', () => {
    expect(sayHello("ioo")).to.be.a('string', "hello ioo");
    assert.equal(sayHello("ioo"), "hello ioo");
  });
});
