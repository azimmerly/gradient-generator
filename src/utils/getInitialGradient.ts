import type { GradientState } from "@/types";
import { parseGradientUrl } from "@/utils/gradientUrl";

export const getInitialGradient = (search: string): GradientState =>
  parseGradientUrl(search) ?? {
    type: "linear",
    directionAngle: 135,
    radialPosition: "center",
    stops: [
      { id: crypto.randomUUID(), color: "#2fb1bf", position: 0 },
      { id: crypto.randomUUID(), color: "#eafbca", position: 40 },
      { id: crypto.randomUUID(), color: "#6082f8", position: 80 },
    ],
  };
