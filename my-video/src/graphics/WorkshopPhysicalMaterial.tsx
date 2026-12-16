import React, {useMemo} from "react";
import {MeshPhysicalMaterial} from "three";

export type WorkshopSurfaceMode = "pbr" | "toon";

export type WorkshopPhysicalMaterialProps = {
  color?: string;
  roughness?: number;
  metalness?: number;
  clearcoat?: number;
  detailScale?: number;
  detailStrength?: number;
  mode?: WorkshopSurfaceMode;
  toonBands?: number;
};

/**
 * Physically based Three.js material with a procedural world-space surface layer.
 * The shader patch keeps Three.js' standard lighting, shadow-map and tone-mapping
 * pipeline instead of replacing it with a standalone unlit fragment shader.
 */
export const WorkshopPhysicalMaterial: React.FC<WorkshopPhysicalMaterialProps> = ({
  color = "#8a7660",
  roughness = 0.72,
  metalness = 0.02,
  clearcoat = 0.08,
  detailScale = 3.5,
  detailStrength = 0.12,
  mode = "pbr",
  toonBands = 5,
}) => {
  const material = useMemo(() => {
    const next = new MeshPhysicalMaterial({
      color,
      roughness,
      metalness,
      clearcoat,
    });

    next.onBeforeCompile = (shader) => {
      shader.uniforms.uWorkshopDetailScale = {value: detailScale};
      shader.uniforms.uWorkshopDetailStrength = {value: detailStrength};
      shader.uniforms.uWorkshopMode = {value: mode === "toon" ? 1 : 0};
      shader.uniforms.uWorkshopToonBands = {value: Math.max(2, toonBands)};

      shader.vertexShader = shader.vertexShader.replace(
        "#include <common>",
        `#include <common>
varying vec3 vWorkshopWorldPosition;`,
      );
      shader.vertexShader = shader.vertexShader.replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
vWorkshopWorldPosition = worldPosition.xyz;`,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <common>",
        `#include <common>
varying vec3 vWorkshopWorldPosition;
uniform float uWorkshopDetailScale;
uniform float uWorkshopDetailStrength;
uniform int uWorkshopMode;
uniform float uWorkshopToonBands;

float workshopHash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float workshopNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = workshopHash(i);
  float b = workshopHash(i + vec3(1.0, 0.0, 0.0));
  float c = workshopHash(i + vec3(0.0, 1.0, 0.0));
  float d = workshopHash(i + vec3(1.0, 1.0, 0.0));
  float e = workshopHash(i + vec3(0.0, 0.0, 1.0));
  float f1 = workshopHash(i + vec3(1.0, 0.0, 1.0));
  float g = workshopHash(i + vec3(0.0, 1.0, 1.0));
  float h = workshopHash(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(a, b, f.x), mix(c, d, f.x), f.y),
    mix(mix(e, f1, f.x), mix(g, h, f.x), f.y),
    f.z
  );
}`,
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
float workshopGrain = workshopNoise(vWorkshopWorldPosition * uWorkshopDetailScale);
float workshopVariation = mix(
  1.0 - uWorkshopDetailStrength,
  1.0 + uWorkshopDetailStrength,
  workshopGrain
);
diffuseColor.rgb *= workshopVariation;`,
      );

      if (mode === "toon") {
        shader.fragmentShader = shader.fragmentShader.replace(
          "#include <lights_fragment_end>",
          `#include <lights_fragment_end>
float workshopLuma = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
float workshopQuantized = floor(workshopLuma * uWorkshopToonBands + 0.5) / uWorkshopToonBands;
outgoingLight *= workshopLuma > 0.0001 ? workshopQuantized / workshopLuma : 1.0;`,
        );
      }
    };

    next.customProgramCacheKey = () =>
      `graphics-workshop-surface-${mode}-${toonBands}`;
    return next;
  }, [color, roughness, metalness, clearcoat, detailScale, detailStrength, mode, toonBands]);

  return <primitive object={material} attach="material" />;
};
