#!/usr/bin/env node
// 将 Stage-2 纯 .hkm 自举编译产物打包为浏览器零依赖 playground/hakimi-bundle.js

import path from 'node:path';
import { build } from 'esbuild';

const repoRoot = process.cwd();
const browserHostPath = path.resolve(repoRoot, 'dist/host/奥特曼浏览器宿主.mjs');

await build({
  entryPoints: [path.resolve(repoRoot, 'dist/compiler/工坊入口.mjs')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  outfile: path.resolve(repoRoot, 'playground/hakimi-bundle.js'),
  plugins: [
    {
      name: 'altman-browser-host-swap',
      setup(pluginBuild) {
        pluginBuild.onResolve({ filter: /奥特曼宿主\.mjs$/ }, () => ({
          path: browserHostPath,
        }));
      },
    },
  ],
});

console.log('🐱 [工坊打包] 已用 Stage-2 自举产物生成 playground/hakimi-bundle.js');
