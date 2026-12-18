import React from "react";
import {AbsoluteFill, Audio, OffthreadVideo, staticFile} from "remotion";

export type ProductionVideoProps = {
  videoSrc: string;
  audioSrc: string;
  durationInFrames: number;
  fps: number;
  width: number;
  height: number;
};

export const ProductionVideo: React.FC<ProductionVideoProps> = ({videoSrc, audioSrc}) => {
  return (
    <AbsoluteFill style={{backgroundColor: "#000"}}>
      <OffthreadVideo src={staticFile(videoSrc)} volume={0} />
      {audioSrc ? <Audio src={staticFile(audioSrc)} /> : null}
    </AbsoluteFill>
  );
};
