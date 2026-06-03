import "./index.css";
import { Composition } from "remotion";
import { MyComposition, MyCompositionProps } from "./Composition";
import { z } from "zod";

const schema = z.object({
  hook: z.string(),
  body: z.string(),
  cta: z.string(),
});

const defaultProps: MyCompositionProps = {
  hook: "I just made an automation tool\nthat's going to change your life",
  body: "Scans top content in your niche\nand tells you exactly what to post",
  cta: "Follow + comment TOOL 👇",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultProps}
        schema={schema}
      />
    </>
  );
};
