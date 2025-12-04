import { rollup as _rollup } from 'rollup';
import pico from 'picocolors';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import { existsSync, mkdirSync, statSync } from 'fs';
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

  console.log('Building with Rollup...');

  const results = [];

  for (const file of files) {
    const name = basename(file, '.js');
    try {
      const bundle = await _rollup({
        input: file,
        plugins: [
          resolve(),
          terser()
        ]
      });

      await bundle.write({
        file: `dist/rollup-${name}.js`,
        format: 'es',
      });

      const stats = statSync(`dist/rollup-${name}.js`);
      results.push({ name: `rollup-${name}`, size: stats.size / 1024 });
    } catch (e) {
      console.error(`Failed to build ${name}:`, e.message);
    }
  }

  results.sort((a, b) => a.size - b.size);

  console.log(pico.cyan('\nRollup Build Results (Sorted by Size):'));
  console.log('----------------------------------------');
  console.log(pico.cyan(`${'File'.padEnd(30)} Size (KB)`));
  console.log('----------------------------------------');
  results.forEach(({ name, size }) => {
    console.log(`${name.padEnd(30)} ${pico.green(size.toFixed(2))}`);
  });
  console.log('----------------------------------------');
}

run();
