import logoImage from "@/assets/brush.png";
import { ColorPicker } from "@/components/ColorPicker";
import { ColorStops } from "@/components/ColorStops";
import { DirectionSelect } from "@/components/DirectionSelect";
import { Logo } from "@/components/Logo";
import { RadialSelect } from "@/components/RadialSelect";
import { RandomizeButton } from "@/components/RandomizeButton";
import { TypeToggle } from "@/components/TypeToggle";
import { useGradientStore } from "@/stores/gradient";

export const GradientControls = () => {
  const type = useGradientStore(({ type }) => type);

  return (
    <div className="bg-offwhite relative z-10 flex min-h-80 w-full justify-center shadow-sm">
      <div className="flex w-full max-w-7xl flex-col items-center gap-3 p-3">
        <div className="my-3 flex h-13 items-center gap-1 lg:my-4">
          <img
            alt="logo"
            src={logoImage}
            className="size-7.5 -translate-y-1 lg:size-9.5"
          />
          <h1>
            <Logo />
          </h1>
        </div>
        <div className="flex flex-col gap-7 divide-mist-300 pb-4 lg:h-54 lg:flex-row lg:gap-0 lg:divide-x lg:pb-2">
          <div className="-mt-2 flex flex-col items-center justify-center gap-3 lg:mt-0 lg:justify-start lg:gap-4 lg:px-12 lg:pt-2">
            <TypeToggle />
            {type === "linear" ? <DirectionSelect /> : <RadialSelect />}
            <RandomizeButton />
          </div>
          <div className="flex justify-center lg:px-12 lg:pt-2">
            <ColorStops />
          </div>
          <div className="flex items-center justify-center lg:items-start lg:px-12 lg:pt-2">
            <ColorPicker />
          </div>
        </div>
      </div>
    </div>
  );
};
