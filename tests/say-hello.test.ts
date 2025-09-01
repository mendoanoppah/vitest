import { describe, expect, it } from "vitest";
import { sayHello } from "../src/say-hello.ts";

describe('say hello', () => {
  it('shoud be able to say hello', () => {
    const result = sayHello("ioo");
    expect(result).toBe("hello ioo");
  });
});
