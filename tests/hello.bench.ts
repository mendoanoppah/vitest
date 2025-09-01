import { bench, describe, expect } from "vitest";

describe('benchmarking', () => {
  
  function sayHello(name: string): string {
    return `hello ${name}`;
  }

  bench('should be able to run a benchmark', () => {
    const result = sayHello("ioo");
    expect(result).toBe("hello ioo");
  });
});
