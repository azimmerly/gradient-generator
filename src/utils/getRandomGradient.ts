import { DIRECTION_ANGLES, GRADIENT_TYPES, RADIAL_POSITIONS } from "@/consts";
import type { GradientState } from "@/types";
import { getRandomColor } from "@/utils/getRandomColor";
import { pickRandom } from "@/utils/pickRandom";

const STOP_COUNTS = [2, 3, 4];
const STOP_POSITIONS = [0, 40, 80, 100];

const getStopPositions = (count: number) =>
  count === 2 ? [0, 100] : STOP_POSITIONS.slice(0, count);

export const getRandomGradient = (): GradientState => ({
  type: pickRandom(GRADIENT_TYPES),
  directionAngle: pickRandom(DIRECTION_ANGLES),
  radialPosition: pickRandom(RADIAL_POSITIONS),
  stops: getStopPositions(pickRandom(STOP_COUNTS)).map((position) => ({
    id: crypto.randomUUID(),
    color: getRandomColor(),
    position,
  })),
});
