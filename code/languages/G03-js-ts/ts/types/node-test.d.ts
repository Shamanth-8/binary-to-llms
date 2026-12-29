// node-test.d.ts: just enough type information for node:test and node:assert/strict.
// In a real project you would run `npm install --save-dev @types/node` instead.
// Writing it by hand shows what a declaration file is: types only, no code.
declare module "node:test" {
  type TestFn = () => void | Promise<void>;
  export default function test(name: string, fn: TestFn): Promise<void>;
  export function describe(name: string, fn: () => void): void;
  export function it(name: string, fn: TestFn): void;
}

declare module "node:assert/strict" {
  interface Assert {
    (value: unknown, message?: string): asserts value;
    equal(actual: unknown, expected: unknown, message?: string): void;
    deepEqual(actual: unknown, expected: unknown, message?: string): void;
    ok(value: unknown, message?: string): asserts value;
    throws(fn: () => unknown, expected?: RegExp, message?: string): void;
  }
  const assert: Assert;
  export default assert;
}
