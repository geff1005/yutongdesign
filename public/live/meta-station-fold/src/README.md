Source of `app.js`. Build from this folder with `npm i three esbuild` in a scratch directory, then
`npx esbuild main.js --bundle --minify --format=iife --outfile=../app.js`.
`city.js` is the scene, `device.js` the phone (sizes from Apple's published specs), `main.js` the interaction. `test.mjs` expects the page in `./out` and needs playwright-core.
