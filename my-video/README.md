# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## Commands

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).

## Script-driven cinematic 3D workflow

For every new video script, load and follow `.agents/skills/script-to-cinematic-3d/SKILL.md` before creating shots. This is the universal workflow for all topics; do not reuse the road-demo scene as a fixed template.

1. Read the complete script, narration timing, and references.
2. Produce a shot-by-shot `SCRIPT_BREAKDOWN.md`, `SHOT_PLAN.json`, and `ASSET_REQUIREMENTS.md` using `.agents/skills/script-to-cinematic-3d/references/shot-plan.schema.json`.
3. Select assets semantically for each shot. Match architecture, people, clothing, vehicles, props, nature, scientific objects, surfaces, and backgrounds to the actual narration moment.
4. Download only verified/licensed assets from the manifest with `node scripts/download-polyhaven-assets.mjs [asset-id ...]`. Verify the local files and `public/assets/ASSET_CREDITS.json` before rendering.
5. Use `ModelAsset`, `PbrMaterial`, `usePbrTextureSet`, and `SceneEnvironment` as reusable building blocks. Add shot-specific camera, lighting, atmosphere, and deterministic motion.
6. Render preview frames and inspect them visually before final rendering. A passing TypeScript/build job alone does not establish visual quality.

### Asset and visual QA rules

- Use real scanned/modelled hero assets where suitable; use detailed modular/procedural geometry for missing or background elements, never a placeholder cube for a hero subject.
- Choose HDRI and PBR materials per location, time of day, weather, and shot continuity. Do not apply one global look to every script.
- Preserve narration order: no future-story visuals may appear early.
- Every downloaded asset must have a verified license and source metadata. Poly Haven assets are CC0; the project credits page must retain the required “Powered by Poly Haven” notice when using its API.
- Do not mark a scene complete until its required assets are present, preview frames have been reviewed, and render QA has passed.
