import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";

/**
 * Lightweight deterministic finishing pass for rendered frames.
 * Adds a restrained vignette, fine film grain and optional letterbox bars
 * without changing the underlying scene geometry or frame timing.
 */
export const CinematicFinish: React.FC<{
  strength?: number;
  letterbox?: boolean;
}> = ({strength = 1, letterbox = true}) => {
  const frame = useCurrentFrame();
  const grainOpacity = strength * (0.075 + Math.sin(frame * 0.17) * 0.004);

  return (
    <AbsoluteFill style={{pointerEvents: "none", zIndex: 20}}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 43%, rgba(4,7,12,.48) 100%)",
          opacity: strength,
        }}
      />
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 1280 720"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: grainOpacity,
          mixBlendMode: "soft-light",
        }}
      >
        <filter id="make-explain-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            seed="19"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#make-explain-film-grain)"
        />
      </svg>
      {letterbox ? (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 18,
              background: "rgba(3,5,8,.48)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 18,
              background: "rgba(3,5,8,.48)",
            }}
          />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
