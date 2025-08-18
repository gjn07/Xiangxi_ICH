<template>
	<view>
		<view class="form-container">
			<view class="form-item">
				<text>用户名</text>
				<input v-model="form.username" placeholder="请输入用户名" />
			</view>
			<view class="form-item">
				<text>密码</text>
				<input v-model="form.password" type="password" placeholder="请输入新密码" />
			</view>
			<view class="form-item">
				<text>个人简介</text>
				<textarea v-model="form.intro" placeholder="请输入个人简介" />
			</view>
			<button @click="confirmSubmit">保存修改</button>
			<button @click="confirmLogout" class="logout-btn">退出登录</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				form: {
					username: '',
					password: '',
					intro: ''
				}
			}
		},
		methods: {
			confirmSubmit() {
				uni.showModal({
					title: '确认',
					content: '确定要保存修改吗？',
					success: (res) => {
						if (res.confirm) {
							this.submitForm();
						}
					}
				});
			},
			confirmLogout() {
				uni.showModal({
					title: '确认',
					content: '确定要退出登录吗？',
					success: (res) => {
						if (res.confirm) {
							uni.removeStorageSync('userData');
							uni.setStorageSync('isLogin', 0);
							uni.reLaunch({
								url: '/pages/login/login'
							});
						}
					}
				});
			},
			submitForm() {
				uni.request({
					url: 'http://192.168.2.194:8080/user/update',
					method: 'POST',
					header: {
						'Authorization': uni.getStorageSync('userData')?.token || '',
						'Content-Type': 'application/json'
					},
					data: this.form,
					success: (res) => {
						if(res.data.code === 0) {
							uni.showToast({ title: '修改成功' });
							uni.navigateBack();
						} else {
							uni.showToast({ title: res.data.message || '修改失败', icon: 'none' });
						}
					},
					fail: (err) => {
						console.error('更新失败:', err);
						uni.showToast({ title: '网络错误', icon: 'none' });
					}
				});
			}
		}
	}
</script>

<style>
	/* 应用配色方案：浅色 #f5f1e6，深色 #f1f8ff */
	page {
		background-color: #2c3973;
	}

	.form-container {
		padding: 30rpx;
	}

	.form-item {
		display: flex;
		flex-direction: column;
		margin-bottom: 30rpx;
	}

	.form-item text {
		color: #f1f8ff;
		font-size: 28rpx;
		margin-bottom: 10rpx;
	}

	input, textarea {
		padding: 20rpx;
		border: 1rpx solid #e0d9c5;
		border-radius: 10rpx;
		background-color: #fff;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	textarea {
		min-height: 150rpx;
	}

	button {
		background-color: #2c3973;
		border: 1rpx solid #f1f8ff;
		color: #fff;
		border-radius: 10rpx;
		margin-top: 20rpx;
	}

	.logout-btn {
		background-color: #2c3973;
		color: #f1f8ff;
		border: 1rpx solid #f1f8ff;
	}
</style>