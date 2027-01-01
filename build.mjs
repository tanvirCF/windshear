// Bundles src/ into dist/ so index.html can be opened by double-clicking it.
//   npm run build   one build
//   npm run dev     rebuild on save and serve on http://localhost:5173
import { build, context } from 'esbuild';

const opts = {
  entryPoints: { game: 'src/main.js', style: 'src/style.css' },
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  outdir: 'dist',
  loader: { '.woff2': 'dataurl' },
  logLevel: 'info',
};

if (process.argv.includes('--serve')) {
  const ctx = await context({ ...opts, minify: false, sourcemap: true });
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: '.', port: 5173 });
  console.log(`WINDSHEAR running at http://localhost:${port}`);
} else {
  await build(opts);
}
