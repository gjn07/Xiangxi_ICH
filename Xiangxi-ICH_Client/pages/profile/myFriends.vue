<template>
	<view class="page">
		<view class="header">
			<text class="title">我的好友</text>
		</view>
		
		<view class="friends-list">
			<!-- 好友列表项 -->
			<view class="friend-item" v-for="(friend, index) in friends" :key="index">
				<image class="avatar" :src="friend.avatar" mode="aspectFill"></image>
				<view class="friend-info">
					<text class="username">{{friend.username}}</text>
					<text class="intro">{{friend.intro}}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				friends: [
					{ username: '好友1', avatar: '/static/portrait.png', intro: '这是好友1的简介' },
					{ username: '好友2', avatar: '/static/portrait.png', intro: '这是好友2的简介' },
					{ username: '好友3', avatar: '/static/portrait.png', intro: '这是好友3的简介' }
				]
			}
		}
	}
</script>

<style>
	/* 应用配色方案：浅色 #f5f1e6，深色 #151d3a */
	.page {
		background-color: #2c3973;
		min-height: 100vh;
	}

	.header {
		padding: 30rpx;
		background-color: #fff;
		border-bottom: 1rpx solid #e0d9c5;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.title {
		color: #151d3a;
		font-size: 36rpx;
		font-weight: bold;
	}

	.friends-list {
		padding: 20rpx;
	}

	.friend-item {
		display: flex;
		align-items: center;
		padding: 20rpx;
		margin-bottom: 20rpx;
		background-color: #fff;
		border-radius: 10rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.avatar {
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		margin-right: 20rpx;
		border: 1rpx solid #000;
	}

	.friend-info {
		flex: 1;
	}

	.username {
		color: #151d3a;
		font-size: 28rpx;
		margin-bottom: 5rpx;
	}

	.intro {
		color: #666;
		font-size: 24rpx;
	}
</style>