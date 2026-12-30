import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { SeniorProjectDemo } from "./SeniorProjectDemo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition
        id="SeniorProjectDemo"
        component={SeniorProjectDemo}
        durationInFrames={809}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
