import { create } from "zustand";

import { MAX_STOPS } from "@/consts";
import type { ColorStop, GradientState } from "@/types";
import { getInitialGradient } from "@/utils/getInitialGradient";
import { getRandomColor } from "@/utils/getRandomColor";
import { isValidPosition } from "@/utils/isValidPosition";

type GradientStore = GradientState & {
  selectedStop: string;
  setType: (type: GradientState["type"]) => void;
  setDirectionAngle: (angle: GradientState["directionAngle"]) => void;
  setRadialPosition: (position: GradientState["radialPosition"]) => void;
  setSelectedStop: (id: string) => void;
  updateStop: (id: string, partialStop: Partial<ColorStop>) => void;
  addStop: () => void;
  removeStop: (id: string) => void;
  reorderStops: (ids: string[]) => void;
};

const initialState = getInitialGradient(window.location.search);

export const useGradientStore = create<GradientStore>((set) => ({
  ...initialState,
  selectedStop: initialState.stops[0].id,
  setType: (type) => set({ type }),
  setDirectionAngle: (directionAngle) => set({ directionAngle }),
  setRadialPosition: (radialPosition) => set({ radialPosition }),
  setSelectedStop: (id) => set({ selectedStop: id }),
  updateStop: (id, partialStop) => {
    const { position } = partialStop;
    if (position !== undefined && !isValidPosition(position)) {
      return;
    }
    set((state) => ({
      stops: state.stops.map((stop) => {
        return stop.id === id ? { ...stop, ...partialStop } : stop;
      }),
    }));
  },
  addStop: () => {
    set((state) => {
      if (state.stops.length >= MAX_STOPS) {
        return state;
      }
      const newStopId = crypto.randomUUID();
      const lastStop = state.stops[state.stops.length - 1];
      const newStop: ColorStop = {
        id: newStopId,
        color: getRandomColor(),
        position: Math.min(lastStop.position + 10, 100),
      };
      return {
        stops: [...state.stops, newStop],
        selectedStop: newStopId,
      };
    });
  },
  removeStop: (id) => {
    set((state) => {
      if (state.stops.length <= 2) {
        return state;
      }
      const newStops = state.stops.filter((stop) => stop.id !== id);
      const newSelectedStop =
        state.selectedStop === id
          ? newStops[newStops.length - 1].id
          : state.selectedStop;
      return {
        stops: newStops,
        selectedStop: newSelectedStop,
      };
    });
  },
  reorderStops: (ids) => {
    set((state) => ({
      stops: ids.map((id) => {
        return state.stops.find((stop) => stop.id === id)!;
      }),
    }));
  },
}));
