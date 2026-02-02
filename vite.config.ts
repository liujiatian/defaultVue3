import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
import Components from 'unplugin-vue-components/vite'
import { DevUiResolver } from 'unplugin-vue-components/resolvers'

// https://vitejs.dev/config/
export default defineConfig({
	base: "/",
	publicDir: "public",
	resolve: {
		alias: {
			"@": resolve(__dirname, "./src"),
			'_@': resolve(__dirname, './src/assets'),
			'#': resolve(__dirname, './src/components'),
			'@@': resolve(__dirname, './src/views'),
		},
		extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue']
	},
	server: {
		// https: false,
		port: 9999,
		host: "0.0.0.0",
		open: false,
		cors: true,
		proxy: {
			'/edu-teachAccount': {// 资源
				target: 'http://creation.educhainx.com/',
				ws: true,   //// proxy websockets
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/edu-teachAccount/, '/edu-teachAccount')
			},
			'/edu': {
				target: 'http://complex.educhainx.com/',
				ws: true,
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/edu/, '/edu')
			},
			'/hls': {
				target: 'http://39.106.1.18:8889',
				ws: true,
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/hls/, '/hls')
			}
		},
	},
	plugins: [
		vue({
			template: {
				compilerOptions: {
					isCustomElement: tag => /^micro-app/.test(tag)
				}
			}
		}),
		Components({
			resolvers: [
				DevUiResolver()
			],
			directoryAsNamespace: true
		})
	],
	build: {
		outDir: "dist",
		assetsDir: "assets",
		sourcemap: false,
		chunkSizeWarningLimit: 2000,
		reportCompressedSize: false,
	},
	define: {
		"process.env": {},
	},
	css: {
		preprocessorOptions: {
			scss: {
				// javascriptEnabled: true,
			}
		}
	}
});

