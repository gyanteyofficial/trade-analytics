---
name: Angular 22 setup quirks on Replit
description: Node version patch, zone.js polyfill, and npm install flags needed for this project
---

## Node version patch
Angular CLI 22 requires Node ^22.22.3 but Replit only has 22.22.0.
Patch after every `npm install` in `frontend/`:
```
sed -i "s/\^22\.22\.3 || .*/^22.22.0 || ^24.13.0 || >=26.0.0/" frontend/node_modules/@angular/cli/src/utilities/node-version.js
```

**Why:** Replit NixOS only provides Node 22.22.0; the CLI refuses to start otherwise.

## zone.js polyfill
Must be listed in `angular.json` under `options.polyfills: ["zone.js"]`.
zone.js must also be installed (`npm install zone.js --legacy-peer-deps`).
Without it the app throws NG0908 at runtime.

**Why:** Angular 22 standalone apps still need Zone.js unless you explicitly opt into zoneless change detection.

## npm install flag
All installs in `frontend/` require `--legacy-peer-deps` due to ng-apexcharts peer dep conflicts.
