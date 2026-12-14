# Verification

```sh
npm test
npm run build:pages
CHROMIUM_BIN=chromium npm run test:browser
```

Node.js 24 builds the preview. The package test locally packs and installs each standalone package and the umbrella in separate consumers, then checks registration. Real Chromium serves the assembled gallery and all eight routes, with native keyboard, touch cancellation, reduced motion, exact preview identity, pressure/crest/rest, and pause/resume. Set `MINERAL_MOTION_EVIDENCE` to a writable folder to capture motion frames. This is not formal accessibility or cross-browser certification.
