import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';
import { readFileSync } from 'fs';

export default defineConfig({
    plugins: [
        vituum(),
        pug({
            locals: {
                currentYear: new Date().getFullYear(),
                pages: [{ name: 'Главная', url: 'index.html' }],
                config: JSON.parse(readFileSync('./src/data/data.json', 'utf8')),
            },
        }),
    ],
    css: {
        preprocessorOptions: {
            stylus: {
                additionalData: `
                    @import "./src/styles/variables.styl"
                    @import "./src/styles/mixins.styl"
                `,
                define: {
                    $production: process.env.NODE_ENV === 'production',
                },
            },
        },
    },
    optimizeDeps: {
        exclude: ['**/*.webp'],
    },
});
