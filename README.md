# Connect Four

A local two-player Connect Four game prepared as a static Vercel deployment.

## Run locally

```sh
npm run dev
```

Then open the local URL printed in the terminal.

## Build

```sh
npm run build
```

The deployment-ready site lives in `public/`. The build checks that every required asset exists and that the production asset paths are valid.

## Deploy to Vercel

Import this repository into Vercel. The included `vercel.json` selects the `public/` output directory and runs the build validation automatically. No environment variables are required.
