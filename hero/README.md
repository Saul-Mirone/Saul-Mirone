# Profile hero

This folder records the animation at the top of the profile README.
The animation shows the real Milkdown editor (Crepe) with its AI feature.

The answer of the model is a fixed text in `main.ts`, so each recording is the same.
The editor, the stream and the diff review are the real ones.

## Record again

You must have Google Chrome and `ffmpeg`.

```sh
pnpm install --ignore-workspace
pnpm dev      # keep this command in operation
pnpm record   # writes ../assets/hero-light.gif and ../assets/hero-dark.gif
```
