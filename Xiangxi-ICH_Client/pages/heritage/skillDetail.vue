<template>
	<view>
		<view class="skill-header">
			<text class="title">{{skill.title}}</text>
		</view>
		<view class="content">
			<text>{{skill.content}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				skill: {}
			}
		},
		onLoad() {
			const eventChannel = this.getOpenerEventChannel();
			eventChannel.on('skill', (data) => {
				this.skill = data;
			});
		}
	}
</script>

<style>
	/* 页面背景色 - 浅色 #f5f1e6 */
	page {
		background-color: #2c3973;
	}

	.skill-header {
		padding: 30rpx;
		border-bottom: 1rpx solid #e0d9c5;
		background-color: #f1f8ff;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
		text-align: center;
	}

	.title {
		font-size: 36rpx;
		font-weight: bold;
		color: #151d3a; /* 深色 #8b4513 */
	}

	.content {
		padding: 30rpx;
		font-size: 28rpx;
		line-height: 1.6;
		color: #333;
		background-color: #f1f8ff;
		margin-top: 20rpx;
		border-radius: 10rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}
</style>