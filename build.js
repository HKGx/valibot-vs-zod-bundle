import { build } from 'esbuild';
import pico from 'picocolors';
import { existsSync, mkdirSync, writeFileSync, statSync } from 'fs';
import { basename } from 'path';

const files = [
  'bench/zod-full.js',
  'bench/zod-mini.js',
  'bench/valibot-named.js',
  'bench/valibot-barrel.js',
  'bench/zod-full-minimal.js',
  'bench/zod-mini-minimal.js',
  'bench/valibot-minimal.js',
];

async function run() {
  if (!existsSync('dist')) {
    mkdirSync('dist');
  }

  console.log('Building...');

  const results = [];

  for (const file of files) {
    const name = basename(file, '.js');
    try {
      const result = await build({
        entryPoints: [file],
        bundle: true,
        minify: true,
        outfile: `dist/${name}.js`,
        metafile: true,
      });

      writeFileSync(`dist/${name}.meta.json`, JSON.stringify(result.metafile));

      const stats = statSync(`dist/${name}.js`);
      results.push({ name, size: stats.size / 1024 });
    } catch (e) {
      console.error(`Failed to build ${name}:`, e.message);
    }
  }

  results.sort((a, b) => a.size - b.size);

  console.log(pico.cyan('\nBuild Results (Sorted by Size):'));
  console.log('----------------------------------------');
  console.log(pico.cyan(`${'File'.padEnd(30)} Size (KB)`));
  console.log('----------------------------------------');
  results.forEach(({ name, size }) => {
    console.log(`${name.padEnd(30)} ${pico.green(size.toFixed(2))}`);
  });
  console.log('----------------------------------------');
}

run();
