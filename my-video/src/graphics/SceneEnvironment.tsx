import React, {useEffect} from "react";
import {useLoader, useThree} from "@react-three/fiber";
import {staticFile} from "remotion";
import {EquirectangularReflectionMapping, type Texture} from "three";
import {RGBELoader} from "three/examples/jsm/loaders/RGBELoader.js";

export type SceneEnvironmentProps = {
  /** Path relative to my-video/public, e.g. assets/polyhaven/hdris/studio/studio_2k.hdr */
  src: string;
  background?: boolean;
  intensity?: number;
};

/** Local HDR environment lighting/background for deterministic Remotion renders. */
export const SceneEnvironment: React.FC<SceneEnvironmentProps> = ({
  src,
  background = true,
  intensity = 0.8,
}) => {
  const texture = useLoader(RGBELoader, staticFile(src));
  const {scene} = useThree();

  useEffect(() => {
    const previousEnvironment = scene.environment;
    const previousBackground = scene.background;
    const previousIntensity = scene.environmentIntensity;
    texture.mapping = EquirectangularReflectionMapping;
    scene.environment = texture;
    scene.environmentIntensity = intensity;
    if (background) scene.background = texture;

    return () => {
      scene.environment = previousEnvironment;
      scene.background = previousBackground;
      scene.environmentIntensity = previousIntensity;
    };
  }, [scene, texture, background, intensity]);

  return null;
};
