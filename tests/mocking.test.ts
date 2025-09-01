import { describe, expect, it, vi } from "vitest";

describe('mock', () => {
  
  function sayHello(name: string, callback: (message: string) => void) {
    callback("hello " + name);
  }

  it('should be support mock', () => {
    const callback = vi.fn();
    sayHello("ioo", callback);

    expect(callback).toHaveBeenCalledWith("hello ioo");
  });
});