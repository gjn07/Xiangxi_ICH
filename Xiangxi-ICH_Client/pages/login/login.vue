<template>
	<view class="login-container">
		<view class="form-container">
			<text class="title">用户登录</text>
			<input class="input" type="text" v-model="username" placeholder="请输入用户名（5-16位，不含空格）" />
			<input class="input" type="password" v-model="password" placeholder="请输入密码（6-16位，不含空格）" />
			<button class="btn" @click="handleLogin">登录</button>
			<view class="links">
				<text class="link" @click="navigateToRegister">注册账号</text>
				<text class="link" @click="navigateToForgetPassword">忘记密码</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				username: '',
				password: ''
			}
		},
		methods: {
			handleLogin() {
				// 前端先简单校验（避免空白字符，与后端规则匹配）
				if (/\s/.test(this.username) || /\s/.test(this.password)) {
					uni.showToast({
						title: '用户名/密码不能包含空格',
						icon: 'none'
					});
					return;
				}
				if (this.username.length < 5 || this.username.length > 16) {
					uni.showToast({
						title: '用户名长度需为5-16位',
						icon: 'none'
					});
					return;
				}
				if (this.password.length < 6 || this.password.length > 16) {
					uni.showToast({
						title: '密码长度需为6-16位',
						icon: 'none'
					});
					return;
				}

				// 表单形式提交（application/x-www-form-urlencoded）
				uni.request({
					url: 'http://192.168.2.194:8080/user/login',
					method: 'POST',
					// 设置请求头为表单格式
					header: {
						'Content-Type': 'application/x-www-form-urlencoded'
					},
					// 数据格式：key=value&key=value（需编码特殊字符）
					data: `username=${encodeURIComponent(this.username)}&password=${encodeURIComponent(this.password)}`,
					success: (res) => {
						if(res.data.code === 0) {
						uni.setStorageSync('isLogin', true);
						uni.setStorageSync('data', res.data.data);
						uni.switchTab({
							url: '/pages/profile/profile'
						});
					} else if(res.data.code === 1) {
						uni.showToast({
							title: res.data.message || '登录失败',
							icon: 'none'
						});
					}
					},
					fail: () => {
						uni.showToast({
							title: '网络错误',
							icon: 'none'
						});
					}
				});
			},
			navigateToRegister() {
				uni.navigateTo({
					url: '/pages/login/register'
				});
			},
			navigateToForgetPassword() {
				uni.navigateTo({
					url: '/pages/login/forgetPassword'
				});
			}
		}
	}
</script>

<style>
	.login-container {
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
		justify-content: space-between;
	}
	.link {
		color: #151d3a;
		font-size: 28rpx;
	}
</style>