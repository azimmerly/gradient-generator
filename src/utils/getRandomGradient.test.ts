import {
  DIRECTION_ANGLES,
  GRADIENT_TYPES,
  MAX_STOPS,
  RADIAL_POSITIONS,
} from "@/consts";
import { getRandomGradient } from "./getRandomGradient";

const samples = Array.from({ length: 200 }, () => getRandomGradient());

describe("getRandomGradient", () => {
  it("picks a valid type, direction angle and radial position", () => {
    for (const gradient of samples) {
      expect(GRADIENT_TYPES).toContain(gradient.type);
      expect(DIRECTION_ANGLES).toContain(gradient.directionAngle);
      expect(RADIAL_POSITIONS).toContain(gradient.radialPosition);
    }
  });

  it("creates between 2 and the maximum number of stops", () => {
    for (const { stops } of samples) {
      expect(stops.length).toBeGreaterThanOrEqual(2);
      expect(stops.length).toBeLessThanOrEqual(MAX_STOPS);
    }
  });

  it("varies the number of stops", () => {
    const counts = new Set(samples.map(({ stops }) => stops.length));
    expect(counts.size).toBeGreaterThan(1);
  });

  it("starts at 0% and keeps stop positions in increasing order", () => {
    for (const { stops } of samples) {
      const positions = stops.map(({ position }) => position);
      expect(positions[0]).toBe(0);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    }
  });

  it("spans 0% to 100% when there are only two stops", () => {
    const twoStops = samples.filter(({ stops }) => stops.length === 2);
    expect(twoStops.length).toBeGreaterThan(0);

    for (const { stops } of twoStops) {
      expect(stops.map(({ position }) => position)).toEqual([0, 100]);
    }
  });

  it("gives every stop a valid color and a unique id", () => {
    for (const { stops } of samples) {
      for (const { color } of stops) {
        expect(color).toMatch(/^#[0-9a-f]{6}$/);
      }
      expect(new Set(stops.map(({ id }) => id)).size).toBe(stops.length);
    }
  });
});
