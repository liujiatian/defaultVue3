import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
	{
		path: '/',
		component: () => import('@@/index.vue'),
	},
	// 错误页面error,所有找不到的 * 匹配错误页面都放在最下面
	{
		path: '/:pathMatch(.*)*',
		component: () => import('@@/error.vue'),
	}
];

const router = createRouter({
	history: createWebHistory(),
	routes
});

// 路由跳转后页面滚动到顶部
router.afterEach(() => {
	document.documentElement.scrollTop = 0;
})

export default router;

