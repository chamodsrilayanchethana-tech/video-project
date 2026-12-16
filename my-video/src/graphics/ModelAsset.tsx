import React, {useMemo} from "react";
import {useLoader} from "@react-three/fiber";
import {staticFile} from "remotion";
import type {Mesh} from "three";
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";

export type ModelAssetProps = {
  /** Path relative to my-video/public, e.g. assets/polyhaven/models/tree/model.gltf */
  src: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
};

/**
 * Reusable local GLTF/GLB loader for deterministic Remotion 3D compositions.
 * All model files and referenced textures must be downloaded before rendering.
 */
export const ModelAsset: React.FC<ModelAssetProps> = ({
  src,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  castShadow = true,
  receiveShadow = true,
}) => {
  const url = staticFile(src);
  const gltf = useLoader(GLTFLoader, url);
  const object = useMemo(() => {
    const clone = gltf.scene.clone(true);
    clone.traverse((node) => {
      const mesh = node as Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = castShadow;
        mesh.receiveShadow = receiveShadow;
      }
    });
    return clone;
  }, [gltf.scene, castShadow, receiveShadow]);

  return (
    <primitive
      object={object}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
};
