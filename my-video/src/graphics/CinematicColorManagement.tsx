import React, {useEffect} from "react";
import {useThree} from "@react-three/fiber";
import {
  ACESFilmicToneMapping,
  PCFSoftShadowMap,
  SRGBColorSpace,
} from "three";

/**
 * Applies a consistent filmic SDR display transform to a Three.js scene.
 * Scene-linear lighting is mapped through ACES and encoded to sRGB for video.
 */
export const CinematicColorManagement: React.FC<{exposure?: number}> = ({
  exposure = 1.12,
}) => {
  const {gl} = useThree();

  useEffect(() => {
    const previous = {
      toneMapping: gl.toneMapping,
      toneMappingExposure: gl.toneMappingExposure,
      outputColorSpace: gl.outputColorSpace,
      shadowEnabled: gl.shadowMap.enabled,
      shadowType: gl.shadowMap.type,
    };

    gl.toneMapping = ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    gl.outputColorSpace = SRGBColorSpace;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = PCFSoftShadowMap;

    return () => {
      gl.toneMapping = previous.toneMapping;
      gl.toneMappingExposure = previous.toneMappingExposure;
      gl.outputColorSpace = previous.outputColorSpace;
      gl.shadowMap.enabled = previous.shadowEnabled;
      gl.shadowMap.type = previous.shadowType;
    };
  }, [gl, exposure]);

  return null;
};
