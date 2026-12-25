import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const repoRoot = path.resolve(__dirname, '..');
const isEsp32 = process.env.VITE_TARGET === 'esp32';
const base = isEsp32 ? '/' : process.env.VITE_BASE || './';

const pkg = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'),
) as { version?: string };
const appVersion = pkg.version || '0.0.0';

let gitSha = 'dev';
try {
  gitSha = execSync('git rev-parse --short HEAD', {
    cwd: repoRoot,
    stdio: ['ignore', 'pipe', 'ignore'],
  })
    .toString()
    .trim() || 'dev';
} catch {
  gitSha = 'dev';
}

const buildDate = new Date().toISOString().slice(0, 10);

const aliases: Record<string, string> = isEsp32
  ? {
      '@/state/greiprStore.svelte.ts': path.resolve(__dirname, 'src/state/esp32Store.svelte.ts'),
      '@/state/greiprStore.svelte': path.resolve(__dirname, 'src/state/esp32Store.svelte.ts'),
      '@/screens/SettingsDrawer.svelte': path.resolve(__dirname, 'src/screens/EspSettingsDrawer.svelte'),
      '@/screens/ManualScreen.svelte': path.resolve(__dirname, 'src/screens/EspStubScreen.svelte'),
      '@/components/OnboardingTour.svelte': path.resolve(__dirname, 'src/screens/EspStubScreen.svelte'),
      '@greipr-lib': path.resolve(repoRoot, 'lib'),
      '@': path.resolve(__dirname, 'src'),
    }
  : {
      '@greipr-lib': path.resolve(repoRoot, 'lib'),
      '@': path.resolve(__dirname, 'src'),
    };

export default defineConfig({
  base,
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __GIT_SHA__: JSON.stringify(gitSha),
    __BUILD_DATE__: JSON.stringify(buildDate),
    __ESP32_TARGET__: JSON.stringify(isEsp32),
  },
  plugins: [
    svelte(),
    ...(isEsp32
      ? [
          {
            name: 'esp32-pwa-stub',
            resolveId(id: string) {
              if (id === 'virtual:pwa-register') return '\0esp32-pwa-stub';
              return null;
            },
            load(id: string) {
              if (id === '\0esp32-pwa-stub') return 'export function registerSW() {}';
              return null;
            },
          },
        ]
      : [
          {
            name: 'goatcounter-analytics',
            apply: 'build' as const,
            transformIndexHtml() {
              return [
                {
                  tag: 'script',
                  attrs: {
                    'data-goatcounter': 'https://ilatovskii.goatcounter.com/count',
                    async: true,
                    src: '//gc.zgo.at/count.js',
                  },
                  injectTo: 'body' as const,
                },
              ];
            },
          },
          VitePWA({
            registerType: 'autoUpdate',
            base,
            includeAssets: ['favicon.svg', 'icons/icon-192.svg', 'icons/icon-512.svg'],
            manifest: {
              name: 'Greipr — Digitakt I & II MIDI Mediator',
              short_name: 'Greipr',
              description:
                'Jump-free pickup takeover, multi-destination macros, snapshots, MIDI feedback & read-only SysEx sync for Elektron Digitakt I & II.',
              theme_color: '#000000',
              background_color: '#000000',
              display: 'standalone',
              orientation: 'any',
              start_url: base,
              scope: base,
              icons: [
                {
                  src: 'icons/icon-192.svg',
                  sizes: '192x192',
                  type: 'image/svg+xml',
                  purpose: 'any maskable',
                },
                {
                  src: 'icons/icon-512.svg',
                  sizes: '512x512',
                  type: 'image/svg+xml',
                  purpose: 'any maskable',
                },
              ],
            },
            workbox: {
              globPatterns: ['**/*.{js,css,html,svg,png,wasm,lua,ttf,woff2}'],
              maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
              navigateFallbackDenylist: [/\/(privacy|support)\.html$/],
            },
          }),
        ]),
  ],
  build: {
    outDir: isEsp32 ? 'dist-esp32' : 'dist',
    emptyOutDir: true,
  },
  resolve: {
    alias: aliases,
  },
  server: {
    fs: {
      allow: [repoRoot],
    },
  },
  optimizeDeps: {
    include: isEsp32 ? [] : ['wasmoon'],
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
});
