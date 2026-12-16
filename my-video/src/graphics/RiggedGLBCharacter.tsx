import React, {useEffect, useMemo} from "react";
import {useLoader, useFrame, useThree} from "@react-three/fiber";
import {AnimationMixer} from "three";
import {GLTF, GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import {KTX2Loader} from "three/examples/jsm/loaders/KTX2Loader.js";
import {MeshoptDecoder} from "three/examples/jsm/libs/meshopt_decoder.module.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import {useCurrentFrame, useVideoConfig} from "remotion";

/**
 * Loads the pinned, licensed GLB actor and evaluates animation at the exact
 * Remotion frame. KTX2 support is configured against the active WebGL renderer
 * before GLTFLoader parses the model's compressed textures.
 */
export const RiggedGLBCharacter: React.FC<{
  src?: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  animationIndex?: number;
}> = ({
  src = "https://tevy.dev/models/casual-walker/v1/lod0.glb",
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  animationIndex = 0,
}) => {
  const {gl} = useThree();
  const gltf = useLoader(GLTFLoader, src, (loader) => {
    const ktx2Loader = new KTX2Loader();
    ktx2Loader.setTranscoderPath("https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/libs/basis/");
    ktx2Loader.detectSupport(gl);
    loader.setKTX2Loader(ktx2Loader);
    loader.setMeshoptDecoder(MeshoptDecoder);
  }) as GLTF;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const actor = useMemo(() => SkeletonUtils.clone(gltf.scene), [gltf.scene]);
  const mixer = useMemo(() => new AnimationMixer(actor), [actor]);
  const clip = gltf.animations[animationIndex];

  useEffect(() => {
    if (clip) mixer.clipAction(clip).play();
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(actor);
    };
  }, [actor, clip, mixer]);

  useFrame(() => {
    mixer.setTime(frame / fps);
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={actor} />
    </group>
  );
};
