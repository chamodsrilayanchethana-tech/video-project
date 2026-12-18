import "./index.css";
import {Composition, Folder} from "remotion";
import {HelloWorld} from "./HelloWorld";
import {Logo} from "./HelloWorld/Logo";
import {Title} from "./HelloWorld/Title";
import {GraphicsShowcase} from "./showcases/GraphicsShowcase";
import {RiggedCharacterView} from "./showcases/RiggedCharacterView";
import {Privacy30Second} from "./showcases/Privacy30Second";
import {PrivacyReference30Second} from "./showcases/PrivacyReference30Second";
import {RoadTraffic15Second} from "./showcases/RoadTraffic15Second";
import {UrbanAerialShowcase} from "./showcases/UrbanAerialShowcase";
import {ProductionVideo} from "./ProductionVideo";
import {SamuraiVillageRemake} from "./showcases/SamuraiVillageRemake";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition id="Logo" component={Logo} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{logoColor1: "#91EAE4", logoColor2: "#86A8E7"}} />
        <Composition id="Title" component={Title} durationInFrames={115} fps={30} width={1920} height={1080} defaultProps={{titleText: "Welcome to Remotion", titleColor: "#000000"}} />
      </Folder>
      <Composition id="HelloWorld" component={HelloWorld} durationInFrames={150} fps={30} width={1920} height={1080} defaultProps={{titleText: "Welcome to Remotion", titleColor: "#000000"}} />
      <Composition id="GraphicsShowcase" component={GraphicsShowcase} durationInFrames={180} fps={30} width={1280} height={720} />
      <Composition id="Privacy30Second" component={Privacy30Second} durationInFrames={900} fps={30} width={1280} height={720} />
      <Composition id="PrivacyReference30Second" component={PrivacyReference30Second} durationInFrames={900} fps={30} width={720} height={1280} />
      <Composition id="RoadTraffic15Second" component={RoadTraffic15Second} durationInFrames={450} fps={30} width={1280} height={720} />
      <Composition id="UrbanAerialShowcase" component={UrbanAerialShowcase} durationInFrames={450} fps={30} width={1280} height={720} />
      <Composition id="SamuraiVillageRemake" component={SamuraiVillageRemake} durationInFrames={1433} fps={30} width={720} height={1280} />
      <Composition
        id="ProductionVideo"
        component={ProductionVideo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          videoSrc: "production/blender-scene.mp4",
          audioSrc: "",
          durationInFrames: 900,
          fps: 30,
          width: 1920,
          height: 1080,
        }}
        calculateMetadata={({props}) => ({
          durationInFrames: props.durationInFrames,
          fps: props.fps,
          width: props.width,
          height: props.height,
        })}
      />
      <Folder name="Rigged-Character-QA">
        <Composition id="CharacterFront" component={RiggedCharacterView} durationInFrames={90} fps={30} width={1280} height={720} defaultProps={{view: "front"}} />
        <Composition id="CharacterSide" component={RiggedCharacterView} durationInFrames={90} fps={30} width={1280} height={720} defaultProps={{view: "side"}} />
        <Composition id="CharacterThreeQuarter" component={RiggedCharacterView} durationInFrames={90} fps={30} width={1280} height={720} defaultProps={{view: "three-quarter"}} />
        <Composition id="CharacterCloseUp" component={RiggedCharacterView} durationInFrames={90} fps={30} width={1280} height={720} defaultProps={{view: "close-up"}} />
      </Folder>
    </>
  );
};
