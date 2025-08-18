<template>
	<view>
		<view class="profile-header">
			<image class="avatar" :src="userAvatar" mode="aspectFill" @click="changeAvatar"></image>
			<text class="username">{{username}}</text>
			<image class="arrow" src="/static/arrow.png" mode="aspectFit" @click="navigateToEdit"></image>
		</view>
		<view class="section" @click="navigateToWorks">
			<text>我的作品</text>
		</view>
		<view class="section" @click="navigateToFriends">
			<text>我的好友</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				username: uni.getStorageSync('userData')?.username || '用户名',
				userInfo: {}, // 新增：定义userInfo
				userAvatar: '/static/portrait.png',

			}
		},
		onShow() {
			if (!uni.getStorageSync('isLogin')) {
				uni.redirectTo({
					url: '/pages/login/login'
				});
			} else {
				this.username = uni.getStorageSync('userData')?.username || '用户名';
				this.fetchUserInfo();
			} // 修正：添加缺失的闭合括号
		}, // 修正：这里之前可能误写
		methods: {
			fetchUserInfo() {
				uni.request({
					url: 'http://192.168.2.194:8080/user/userInfo', // 建议：修改为正确的用户信息接口
					method: 'GET',
					header: {
						'Authorization': uni.getStorageSync('data') || ''
					},
					success: (res) => {
						if (res.statusCode === 401) {
							uni.setStorageSync('isLogin', 0);
							uni.showToast({
								title: '登录身份已过期',
								icon: 'none'
							});
							uni.redirectTo({
								url: '/pages/login/login'
							});
						} else if (res.data.code === 0) {
							this.userInfo = res.data.data;
							// 建议：更新用户名
							this.username = this.userInfo.username || this.username;
							// 建议：更新用户头像
							this.userAvatar = this.userInfo.avatar || '/static/portrait.png';

						}
					},
					fail: (err) => {
						console.error('获取用户信息失败:', err);
						if (err.statusCode === 401) {
							uni.setStorageSync('isLogin', 0);
							uni.showToast({
								title: '登录身份已过期',
								icon: 'none'
							});
							uni.redirectTo({
								url: '/pages/login/login'
							});
						}
					}
				});
			},
			changeAvatar() {
				// 更换头像逻辑
			},
			navigateToEdit() {
				uni.navigateTo({
					url: '/pages/profile/editProfile'
				});
			},
			navigateToWorks() {
				uni.navigateTo({
					url: '/pages/profile/myWorks'
				});
			},
			navigateToFriends() {
				uni.navigateTo({
					url: '/pages/profile/myFriends'
				});
			}
		}
	}
</script>

<style>
	/* 应用配色方案：浅色 #f5f1e6，深色 #151d3a */
	page {
		background-color: #2c3973; /* 浅色背景 */
	}

	.profile-header {
		display: flex;
		align-items: center;
		padding: 20rpx;
		border-bottom: 1rpx solid #e0d9c5; /* 边框颜色 */
		background-color: #fff; /* 卡片背景 */
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); /* 阴影效果 */
	}

	.avatar {
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
		background-color: #f1f1f1;
	}

	.username {
		flex: 1;
		margin-left: 20rpx;
		font-size: 32rpx;
		color: #151d3a; /* 深色文字 */
	}

	.arrow {
		width: 40rpx;
		height: 40rpx;
	}

	.section {
		padding: 30rpx;
		border-bottom: 1rpx solid #e0d9c5; /* 边框颜色 */
		font-size: 28rpx;
		background-color: #fff; /* 卡片背景 */
		color: #151d3a; /* 深色文字 */
		margin-top: 10rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05); /* 阴影效果 */
	}

	.welcome-text {
		font-size: 32rpx;
		color: #151d3a; /* 深色文字 */
		margin-top: 20rpx;
		display: block;
		text-align: center;
	}
</style>