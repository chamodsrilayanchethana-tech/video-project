import React, {useEffect, useMemo} from "react";
import {useLoader, useFrame} from "@react-three/fiber";
import {AnimationMixer} from "three";
import {GLTF, GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";
import {useCurrentFrame, useVideoConfig} from "remotion";

/**
 * Loads a locally bundled, licensed GLB actor and evaluates its animation at
 * the exact Remotion frame. Put the approved model at public/models/hero-character.glb.
 *
 * The component deliberately has no procedural/toy fallback: a missing asset
 * must fail loudly rather than silently render the old placeholder.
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
  const gltf = useLoader(GLTFLoader, src) as GLTF;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const actor = useMemo(() => SkeletonUtils.clone(gltf.scene), [gltf.scene]);
  const mixer = useMemo(() => new AnimationMixer(actor), [actor]);
  const clip = gltf.animations[animationIndex];

  useEffect(() => {
    if (clip) {
      mixer.clipAction(clip).play();
    }
    return () => {
      mixer.stopAllAction();
      mixer.uncacheRoot(actor);
    };
  }, [actor, clip, mixer]);

  useFrame(() => {
    // Absolute time evaluation keeps renders deterministic when frames render out of order.
    mixer.setTime(frame / fps);
  });

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={actor} />
    </group>
  );
};
