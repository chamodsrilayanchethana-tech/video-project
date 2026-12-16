import React, {useEffect, useRef} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {useCurrentFrame} from "remotion";

export type ShaderOverlayPreset = "cinematic" | "crt";

/**
 * Camera-attached GPU shader layer inspired by the overlay workflow in ShaderGlass.
 * This is an independent Three.js implementation; it does not embed ShaderGlass code.
 */
export const ShaderOverlay: React.FC<{
  preset?: ShaderOverlayPreset;
  intensity?: number;
}> = ({preset = "cinematic", intensity = 0.28}) => {
  const {camera, size} = useThree();
  const frame = useCurrentFrame();
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const aspect = size.width / Math.max(1, size.height);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    camera.add(group);
    return () => {
      camera.remove(group);
    };
  }, [camera]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uIntensity.value = intensity;
      materialRef.current.uniforms.uPreset.value = preset === "crt" ? 1 : 0;
    }
  }, [intensity, preset]);

  if (materialRef.current) {
    materialRef.current.uniforms.uTime.value = frame / 30;
  }

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, -0.8]} renderOrder={999}>
        <planeGeometry args={[2.2 * aspect, 2.2]} />
        <shaderMaterial
          ref={materialRef}
          transparent
          depthTest={false}
          depthWrite={false}
          uniforms={{
            uTime: {value: frame / 30},
            uIntensity: {value: intensity},
            uPreset: {value: preset === "crt" ? 1 : 0},
          }}
          vertexShader={`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            precision highp float;
            varying vec2 vUv;
            uniform float uTime;
            uniform float uIntensity;
            uniform float uPreset;

            float hash(vec2 p) {
              return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
            }

            void main() {
              vec2 centered = (vUv - 0.5) * vec2(1.0, 0.88);
              float radius = length(centered);
              float vignette = smoothstep(0.82, 0.18, radius);
              float grain = hash(gl_FragCoord.xy + floor(uTime * 30.0)) - 0.5;
              float scan = 0.5 + 0.5 * sin(gl_FragCoord.y * 3.14159);
              float crt = step(0.5, uPreset);
              float scanAlpha = scan * crt * 0.045;
              float filmAlpha = (1.0 - vignette) * 0.17 + abs(grain) * 0.035;
              vec3 tint = vec3(0.012, 0.018, 0.028) + vec3(0.0, 0.004, 0.012) * crt;
              float alpha = clamp((filmAlpha + scanAlpha) * uIntensity, 0.0, 0.12);
              gl_FragColor = vec4(tint + vec3(grain * 0.018), alpha);
            }
          `}
        />
      </mesh>
    </group>
  );
};
