<template>
	<view class="register-container">
		<view class="form-container">
			<text class="title">用户注册</text>
			<input class="input" type="text" v-model="username" placeholder="请输入用户名" />
			<input class="input" type="password" v-model="password" placeholder="请输入密码" />
			<input class="input" type="password" v-model="confirmPassword" placeholder="请确认密码" />
			<button class="btn" @click="handleRegister">注册</button>
			<view class="links">
				<text class="link" @click="navigateToLogin">已有账号？去登录</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				username: '',
				password: '',
				confirmPassword: ''
			}
		},
		methods: {
			handleRegister() {
				console.log('开始执行注册逻辑');
				// 表单验证
				if (!this.username) {
					uni.showToast({
						title: '请输入用户名',
						icon: 'none'
					});
					return;
				}
				if (!this.password) {
					uni.showToast({
						title: '请输入密码',
						icon: 'none'
					});
					return;
				}
				if (this.password !== this.confirmPassword) {
					uni.showToast({
						title: '两次输入的密码不一致',
						icon: 'none'
					});
					return;
				}

				// 显示加载中状态
				uni.showLoading({
					title: '注册中...'
				});

				// 发送注册请求
				// 构建application/x-www-form-urlencoded格式数据
				console.log('开始请求注册接口');
				uni.request({
					url: 'http://192.168.2.194:8080/user/register',
					method: 'POST',
					data: {
						username: this.username,
						password: this.password
					},
					header: {
						'Content-Type': 'application/x-www-form-urlencoded'
					},
					success: (res) => {
						uni.hideLoading();
						if (res.data.success) {
							uni.showToast({
								title: '注册成功',
								icon: 'success'
							});
							// 注册成功后跳转到登录页面
							setTimeout(() => {
								uni.navigateTo({
									url: '/pages/login/login'
								});
							}, 1500);
						} else {
							uni.showToast({
								title: res.data.message || '注册失败',
								icon: 'none'
							});
						}
					},
					fail: (err) => {
						uni.hideLoading();
						uni.showToast({
							title: '网络异常，请稍后重试',
							icon: 'none'
						});
						console.error('注册请求失败:', err);
					}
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
	.register-container {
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