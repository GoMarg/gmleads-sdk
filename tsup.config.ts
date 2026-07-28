import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    browser: 'src/browser.ts',
    react: 'src/react.tsx',
  },
  format: ['cjs', 'esm', 'iife'],
  minify: true,
  sourcemap: true,
  dts: true,
  clean: true,
  treeshake: true,
  target: 'es2020',
  outDir: 'dist',
  globalName: 'GmLeads',
  banner: {
    js: '/* GmLeads SDK v2.1.1 */',
  },
});