import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export const MakeExplainTest: React.FC = () => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame, [0, 24], [120, 0], clamp);
  const questionScale = interpolate(frame, [22, 38, 52, 68], [0, 1.15, 1, 1], clamp);
  const coinY = interpolate(frame, [78, 110, 150, 185], [240, 40, 40, -180], clamp);
  const coinSpin = interpolate(frame, [78, 185], [0, 540], clamp);
  const point = interpolate(frame, [115, 145], [0, 1], clamp);
  const pulse = 1 + Math.sin(frame / 7) * 0.035;

  return (
    <AbsoluteFill style={{ backgroundColor: "#ffffff", overflow: "hidden", fontFamily: "Arial, sans-serif" }}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
        <circle cx="540" cy="760" r="330" fill="#fff8df" />
        <circle cx="540" cy="760" r="250" fill="#fffdf5" />
        <path d="M100 1430 Q540 1390 980 1430" fill="none" stroke="#d8d8d8" strokeWidth="8" strokeLinecap="round" />
        <g transform={`translate(0 ${entrance})`}>
          <g transform="translate(540 1160)">
            <circle cx="0" cy="-230" r="94" fill="#ffffff" stroke="#171717" strokeWidth="20" />
            <circle cx="-32" cy="-244" r="10" fill="#171717" />
            <circle cx="32" cy="-244" r="10" fill="#171717" />
            <path d="M-25 -205 Q0 -190 25 -205" fill="none" stroke="#171717" strokeWidth="10" strokeLinecap="round" />
            <path d="M0 -135 L0 190" stroke="#171717" strokeWidth="24" strokeLinecap="round" />
            <path d="M0 -60 L-125 65 L-175 10" stroke="#171717" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M0 -60 L${110 + point * 95} ${-110 - point * 80} L${150 + point * 95} ${-130 - point * 80}`} stroke="#171717" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M0 190 L-100 365 L-165 365 M0 190 L105 350 L170 350" stroke="#171717" strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-66 -100 Q0 -132 66 -100 L72 35 Q0 72 -72 35 Z" fill="#f4c542" stroke="#171717" strokeWidth="15" />
          </g>
        </g>
        <g transform={`translate(540 580) scale(${questionScale * pulse})`}>
          <circle r="132" fill="#ffffff" stroke="#171717" strokeWidth="16" />
          <text x="0" y="58" textAnchor="middle" fontSize="190" fontWeight="800" fill="#e5a900">?</text>
        </g>
        <g transform={`translate(540 ${960 + coinY}) rotate(${coinSpin})`}>
          <circle r="78" fill="#f4c542" stroke="#171717" strokeWidth="15" />
          <circle r="57" fill="none" stroke="#fff2b8" strokeWidth="9" />
          <path d="M-23 -40 L22 -40 M0 -40 L0 43 M-22 0 L22 0" stroke="#8c6500" strokeWidth="13" strokeLinecap="round" />
        </g>
        <text x="540" y="1660" textAnchor="middle" fontSize="54" fontWeight="700" fill="#202020">MAKE EXPLAIN</text>
        <text x="540" y="1730" textAnchor="middle" fontSize="30" fill="#777777">A short animation pipeline test</text>
      </svg>
    </AbsoluteFill>
  );
};
