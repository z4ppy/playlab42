import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
	plugins: [
		// SvelteKit 3 : la configuration de svelte.config.js passe par le plugin.
		sveltekit({
			// Consult https://svelte.dev/docs/kit/integrations#preprocessors
			preprocess: vitePreprocess(),
			version: { name: 'playlab42-gpt2-bfe50afb-v1' },
			adapter: adapter({
				pages: '../public',
				assets: '../public',
				fallback: null,
				precompress: false,
				strict: true
			}),
			prerender: {
				// List the specific routes to prerender
				entries: ['/' /* other routes if needed */]
			},
			alias: {
				'~': './src'
			},
			paths: {
				base:
					process.env.EXPLAINER_BASE ||
					'/parcours/epics/anatomie-llm/transformer-explainer/public'
			}
		})
	],
	css: {
		preprocessorOptions: {
			scss: {
				additionalData: `@import 'src/styles/variables.scss';`,
				loadPaths: [fileURLToPath(new URL('.', import.meta.url))]
			}
		}
	},
	server: {
		fs: {
			// Allow serving files from one level up to the project root
			allow: ['..']
		}
	}
});
