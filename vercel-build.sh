#!/bin/sh
set -e
# write the bundled images where the pages expect them
node -e '
const fs=require("fs"),p=require("path");
const a=JSON.parse(fs.readFileSync("vercel-assets.json","utf8"));
for(const k in a){const f=p.join("client/public/manus-storage",k);fs.mkdirSync(p.dirname(f),{recursive:true});fs.writeFileSync(f,Buffer.from(a[k],"base64"));}
'
# drop the Manus runtime, debug collector and analytics script
sed -i 's/vitePluginManusRuntime(), vitePluginManusDebugCollector(), //' vite.config.ts
sed -i '/VITE_ANALYTICS_ENDPOINT/d' client/index.html
rm -rf client/public/__manus__
pnpm exec vite build
