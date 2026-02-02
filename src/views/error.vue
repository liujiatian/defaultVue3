<template>
	<div id="error">
		<p>404，找不到页面！</p>
		<el-button @click="onReturnHome">返回登录</el-button>
	</div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const onReturnHome = () => {
	router.replace('/')
}
</script>

<style lang="scss" scoped>
p {
	text-align: center;
	font-size: 28px;
	color: #999;
	font-weight: bold;
	padding: 10% 0 30px 0;
}

button {
	margin: 0 auto;
	display: block;
}
</style>
