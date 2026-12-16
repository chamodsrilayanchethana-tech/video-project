import {useLoader} from "@react-three/fiber";
import {
  NoColorSpace,
  RepeatWrapping,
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
 * Loads a local PBR texture set for deterministic/offline Remotion renders.
 * Base color uses sRGB; data maps remain linear. Repeat is applied consistently
 * to all maps so the material channels stay spatially aligned.
 */
export const usePbrTextureSet = (
  urls: PbrTextureUrls,
  repeat: readonly [number, number] = [1, 1],
): PbrTextureSet => {
  const entries = Object.entries(urls).filter(
    (entry): entry is [keyof PbrTextureUrls, string] => Boolean(entry[1]),
  );
  const loaded = useLoader(TextureLoader, entries.map(([, url]) => url));
  const textures: Partial<Record<keyof PbrTextureUrls, Texture>> = {};

  entries.forEach(([key], index) => {
    const texture = loaded[index];
    texture.colorSpace = key === "baseColor" ? SRGBColorSpace : NoColorSpace;
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(repeat[0], repeat[1]);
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
