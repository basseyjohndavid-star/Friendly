# Freendly / Friendly

Freendly is a React Native (Expo) app that runs on iOS, Android, and web.

## Local development

```bash
npm install
npm run web      # web dev server
npm run android  # Android
npm run ios      # iOS
npm run build    # production web export -> dist/
```

## API URL

The client reads `EXPO_PUBLIC_API_URL` (see `lib/api.ts`).

- Local web: `http://localhost:3000`
- Android emulator: `http://10.0.2.2:3000`

To deploy with a real backend, set `EXPO_PUBLIC_API_URL` in the Vercel project's Environment Variables to the deployed API URL and redeploy.

## Vercel

`vercel.json` builds the Expo web export (`npm run build`) and serves `dist/` with an SPA rewrite to `index.html`.
