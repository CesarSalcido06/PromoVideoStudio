import { Composition } from "remotion";
import { DemoPromo } from "./DemoPromo";

export const MyComposition = () => {
  return (
    <Composition
      id="DemoPanaderiaDulceAurora"
      component={DemoPromo}
      durationInFrames={510}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
