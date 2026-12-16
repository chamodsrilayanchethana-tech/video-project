import {useLoader} from "@react-three/fiber";
import {
  NoColorSpace,
  SRGBColorSpace,
  TextureLoader,
  type Texture,
} from "three";
import type {PbrTextureSet} from "./PbrMaterial";

export type PbrTextureUrls = {
  baseColor?: string;
  normal?: string;
  roughness?: string;
  ambientOcclusion?: string;
  displacement?: string;
};

/**
 * Loads a local PBR texture set for use in any React Three Fiber scene.
 * Color textures are decoded as sRGB; numeric data maps stay in linear space.
 * Keep URLs local under public/assets for deterministic/offline Remotion renders.
 */
export const usePbrTextureSet = (urls: PbrTextureUrls): PbrTextureSet => {
  const entries = Object.entries(urls).filter(
    (entry): entry is [keyof PbrTextureUrls, string] => Boolean(entry[1]),
  );
  const loaded = useLoader(
    TextureLoader,
    entries.map(([, url]) => url),
  );

  const textures: Partial<Record<keyof PbrTextureUrls, Texture>> = {};
  entries.forEach(([key], index) => {
    const texture = loaded[index];
    texture.colorSpace = key === "baseColor" ? SRGBColorSpace : NoColorSpace;
    texture.needsUpdate = true;
    textures[key] = texture;
  });

  return {
    baseColor: textures.baseColor,
    normal: textures.normal,
    roughness: textures.roughness,
    ambientOcclusion: textures.ambientOcclusion,
    displacement: textures.displacement,
  };
};
