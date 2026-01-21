import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import Components from 'unplugin-vue-components/vite';
import path from 'path';
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers';
// https://vitejs.dev/config/
export default defineConfig({
	plugins: [

		/**
		 *  把src/icons 下的所有svg 自动加载到body下，供组件使用
		 */
		createSvgIconsPlugin({
			// 指定需要缓存的图标文件夹，地址可改
			iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
			// 指定symbolId格式
			symbolId: '[name]'
		}),
		vue(),
		Components({
			resolvers: [AntDesignVueResolver()]
		})
	],
	resolve: {
		alias: {
			'@': '/src'
		}
	},
	server: {
		proxy: {
			// 代理支付宝接口
			'/aliPay': {
				target: 'https://2dshuziren2.qnxr.ltd',
				changeOrigin: true,
				rewrite: (path) => path,
				secure: false
			},
			// 代理微信支付接口
			'/wxPay': {
				target: 'https://2dshuziren2.qnxr.ltd',
				changeOrigin: true,
				rewrite: (path) => path,
				secure: false
			}
		}
	}
})
