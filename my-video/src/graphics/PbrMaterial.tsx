import React from "react";
import type {Texture} from "three";

export type PbrTextureSet = {
  baseColor?: Texture;
  normal?: Texture;
  roughness?: Texture;
  ambientOcclusion?: Texture;
  displacement?: Texture;
};

type PbrMaterialProps = {
  maps?: PbrTextureSet;
  color?: string;
  roughness?: number;
  metalness?: number;
  displacementScale?: number;
  side?: 0 | 1 | 2;
};

/**
 * Shared physically based material contract for every 3D scene.
 * Textures must be loaded before passing them here. Base color maps must be
 * configured as SRGBColorSpace; data maps (normal/roughness/AO/height) must
 * remain in NoColorSpace by the texture-loading layer.
 */
export const PbrMaterial: React.FC<PbrMaterialProps> = ({
  maps,
  color = "#ffffff",
  roughness = 0.82,
  metalness = 0,
  displacementScale = 0.025,
  side,
}) => {
  return (
    <meshStandardMaterial
      color={color}
      map={maps?.baseColor}
      normalMap={maps?.normal}
      roughnessMap={maps?.roughness}
      aoMap={maps?.ambientOcclusion}
      displacementMap={maps?.displacement}
      displacementScale={displacementScale}
      roughness={roughness}
      metalness={metalness}
      side={side}
    />
  );
};
