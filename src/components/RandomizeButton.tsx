import { Button } from "@headlessui/react";
import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

import diceImage from "@/assets/dice.png";
import { useGradientStore } from "@/stores/gradient";
import { getRandomGradient } from "@/utils/getRandomGradient";

export const RandomizeButton = () => {
  const [busy, setBusy] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleRandomize = () => {
    setBusy(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setBusy(false), 400);

    const gradient = getRandomGradient();
    useGradientStore.setState({
      ...gradient,
      selectedStop: gradient.stops[0].id,
    });
  };

  return (
    <Button
      disabled={busy}
      onClick={handleRandomize}
      className={twMerge(
        "flex h-9 w-67.5 items-center justify-center gap-1.5 rounded-lg bg-white text-sm font-semibold text-mist-700 shadow-xs ring-1 ring-mist-200 transition will-change-transform ring-inset hover:bg-mist-50 lg:w-45",
        busy
          ? "cursor-default bg-mist-50"
          : "cursor-pointer active:translate-y-px active:scale-99",
      )}
    >
      <img
        alt=""
        aria-hidden="true"
        src={diceImage}
        className={twMerge(
          "size-4.5 transform-gpu will-change-transform",
          busy && "animate-shake",
        )}
      />
      Randomize
    </Button>
  );
};
