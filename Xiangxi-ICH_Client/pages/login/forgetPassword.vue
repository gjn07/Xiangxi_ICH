<template>
	<view class="reset-container">
		<view class="form-container">
			<text class="title">找回密码</text>
			<input class="input" type="text" v-model="username" placeholder="请输入用户名" />
			<input class="input" type="text" v-model="email" placeholder="请输入注册邮箱" />
			<button class="btn" @click="handleReset">发送重置链接</button>
			<view class="links">
				<text class="link" @click="navigateToLogin">返回登录</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				username: '',
				email: ''
			}
		},
		methods: {
			handleReset() {
				// 找回密码逻辑
				uni.showToast({
					title: '重置链接已发送到邮箱',
					icon: 'none'
				});
			},
			navigateToLogin() {
				uni.navigateTo({
					url: '/pages/login/login'
				});
			}
		}
	}
</script>

<style>
	.reset-container {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 100vh;
		background-color: #2c3973;
	}
	.form-container {
		width: 80%;
		padding: 40rpx;
		background-color: #f1f8ff;
		border-radius: 16rpx;
		box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
	}
	.title {
		display: block;
		text-align: center;
		font-size: 36rpx;
		font-weight: bold;
		color: #151d3a;
		margin-bottom: 40rpx;
	}
	.input {
		width: 95%;
		height: 80rpx;
		border: 1rpx solid #e0d9c5;
		border-radius: 8rpx;
		padding: 0 20rpx;
		margin-bottom: 30rpx;
	}
	.btn {
		width: 100%;
		height: 80rpx;
		line-height: 80rpx;
		background-color: #151d3a;
		color: #fff;
		border-radius: 8rpx;
		margin-bottom: 20rpx;
	}
	.links {
		display: flex;
		justify-content: center;
	}
	.link {
		color: #151d3a;
		font-size: 28rpx;
	}
</style>