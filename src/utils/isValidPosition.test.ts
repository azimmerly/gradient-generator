import { isValidPosition } from "./isValidPosition";

describe("isValidPosition", () => {
  it("accepts positions from 0 to 100", () => {
    expect(isValidPosition(0)).toBe(true);
    expect(isValidPosition(42.5)).toBe(true);
    expect(isValidPosition(100)).toBe(true);
  });

  it("rejects positions outside 0 to 100", () => {
    expect(isValidPosition(-1)).toBe(false);
    expect(isValidPosition(101)).toBe(false);
  });

  it("rejects NaN and infinite values", () => {
    expect(isValidPosition(NaN)).toBe(false);
    expect(isValidPosition(Infinity)).toBe(false);
    expect(isValidPosition(-Infinity)).toBe(false);
  });
});
