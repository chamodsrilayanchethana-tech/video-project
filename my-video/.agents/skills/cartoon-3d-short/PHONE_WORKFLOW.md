# Phone-first workflow

This repository is designed so the creator can direct and edit the project from a phone.

## Editing

1. Open the repository in the phone browser or Claude's connected GitHub workspace.
2. Ask Claude to read `my-video/.agents/skills/cartoon-3d-short/SKILL.md` before making video changes.
3. Keep code changes inside `my-video/src/videos/<video-id>/`; update `my-video/src/Root.tsx` only to register the new composition.
4. Keep script, voice timing, shot list, and QA notes in `production/<video-id>/`.
5. Commit small, reviewable changes. Never replace the whole starter project to add one video.

## Cloud rendering

The workflow `.github/workflows/render-remotion.yml` runs Remotion on a GitHub-hosted runner. It does not use the phone's CPU, GPU, or Chrome installation.

1. Push the composition code to the selected branch.
2. Open the repository's **Actions** tab.
3. Select **Render Remotion video** and choose **Run workflow**.
4. Enter the exact composition ID registered in `my-video/src/Root.tsx` (the starter currently includes `HelloWorld`).
5. Wait for the run to finish successfully.
6. Open the completed run and download the `remotion-video` artifact.

## Limits

- GitHub Actions must be enabled for the repository.
- A workflow run can fail if the composition has missing files, missing public assets, unsupported browser dependencies, or TypeScript/runtime errors.
- The current uploaded cartoon-short ZIP does not include the Kenney GLB files referenced by the bridge demo. Those assets must be added or replaced before that specific demo can render.
- The first cloud-render test should use the existing `HelloWorld` composition. This tests the remote render path, not the finished cartoon-short pipeline.
- GitHub Actions usage, artifact retention, and execution limits depend on the repository/account settings.
