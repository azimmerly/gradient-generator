import { getInitialGradient } from "./getInitialGradient";

const expectDefaultGradient = (search: string) => {
  const gradient = getInitialGradient(search);

  expect(gradient.type).toBe("linear");
  expect(gradient.directionAngle).toBe(135);
  expect(gradient.radialPosition).toBe("center");
  expect(
    gradient.stops.map(({ color, position }) => ({ color, position })),
  ).toEqual([
    { color: "#2fb1bf", position: 0 },
    { color: "#eafbca", position: 40 },
    { color: "#6082f8", position: 80 },
  ]);
  expect(new Set(gradient.stops.map(({ id }) => id)).size).toBe(3);
};

describe("getInitialGradient", () => {
  it("uses the gradient from a valid URL", () => {
    const gradient = getInitialGradient(
      "?type=linear&angle=90&stops=ff0000:0,0000ff:100",
    );

    expect(gradient.type).toBe("linear");
    expect(gradient.directionAngle).toBe(90);
    expect(
      gradient.stops.map(({ color, position }) => ({ color, position })),
    ).toEqual([
      { color: "#ff0000", position: 0 },
      { color: "#0000ff", position: 100 },
    ]);
  });

  it("falls back to the default gradient for an empty URL", () => {
    expectDefaultGradient("");
  });

  it("falls back to the default gradient for an invalid URL", () => {
    expectDefaultGradient("?type=conic&angle=90&stops=ff0000:0,0000ff:100");
  });
});
