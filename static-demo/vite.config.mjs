import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));

// Standalone build for the static demo only. Does not touch the Laravel build.
export default defineConfig({
    root: dir,
    plugins: [tailwindcss()],
    build: {
        outDir: path.join(dir, 'assets', 'css'),
        emptyOutDir: false,
        minify: true,
        assetsDir: '.',
        rollupOptions: {
            input: {
                demo: path.join(dir, 'tailwind', 'demo.css'),
            },
            output: {
                assetFileNames: 'demo.css',
            },
        },
    },
});