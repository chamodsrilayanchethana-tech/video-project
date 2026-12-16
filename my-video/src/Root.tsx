import "./index.css";
import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { MakeExplainTest } from "./videos/MakeExplainTest";
import { ReferenceSamuraiRecreation } from "./videos/ReferenceSamuraiRecreation";
import { ReferenceStyleRebuild, ReferenceStyleSample15 } from "./videos/ReferenceStyleRebuild";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition id="Logo" component={Logo} durationInFrames={150} fps={30} width={1920} height={1080}
          defaultProps={{logoColor1:"#91EAE4",logoColor2:"#86A8E7"}} />
        <Composition id="Title" component={Title} durationInFrames={115} fps={30} width={1920} height={1080}
          defaultProps={{titleText:"Welcome to Remotion",titleColor:"#000000"}} />
      </Folder>
      <Composition id="MakeExplainTest" component={MakeExplainTest} durationInFrames={240} fps={30} width={1080} height={1920} />
      <Composition id="ReferenceSamuraiRecreation" component={ReferenceSamuraiRecreation} durationInFrames={1433} fps={30} width={1080} height={1920} />
      <Composition id="ReferenceStyleRebuild" component={ReferenceStyleRebuild} durationInFrames={1433} fps={30} width={1080} height={1920} />
      <Composition id="ReferenceStyleSample15" component={ReferenceStyleSample15} durationInFrames={450} fps={30} width={1080} height={1920} />
      <Composition id="HelloWorld" component={HelloWorld} durationInFrames={150} fps={30} width={1920} height={1080}
        defaultProps={{titleText:"Welcome to Remotion",titleColor:"#000000"}} />
    </>
  );
};
