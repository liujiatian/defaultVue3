import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import '_@/styles/reset.css';
import '_@/styles/style.css';

import ElementPlus from 'element-plus';
// 国际化，中文
// @ts-ignore
import zhCn from 'element-plus/dist/locale/zh-cn.mjs';
import 'element-plus/dist/index.css';
import '_@/styles/element-variables.scss';

const app = createApp(App);
app.use(ElementPlus, {
	locale: zhCn,
});

app.use(router).mount('#app');

