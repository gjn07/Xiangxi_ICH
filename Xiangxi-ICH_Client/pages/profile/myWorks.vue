<template>
	<view class="page">
		<view class="header">
			<text class="title">我的作品</text>
		</view>
		
		<view class="works-list">
			<!-- 作品列表项 -->
			<view class="work-item" v-for="(work, index) in works" :key="index">
				<image class="work-image" :src="work.image" mode="aspectFill"></image>
				<view class="work-info">
					<text class="work-title">{{work.title}}</text>
					<text class="work-desc">{{work.description}}</text>
					<view class="work-date">
						<text>{{work.createTime}}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				works: [
					{ title: '作品1', description: '这是我的第一个作品', image: '/static/banner/banner1.jpg', createTime: '2023-10-01' },
					{ title: '作品2', description: '这是我的第二个作品', image: '/static/banner/banner2.jpg', createTime: '2023-10-05' },
					{ title: '作品3', description: '这是我的第三个作品', image: '/static/banner/banner3.jpg', createTime: '2023-10-10' }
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

	.works-list {
		padding: 20rpx;
	}

	.work-item {
		margin-bottom: 30rpx;
		background-color: #fff;
		border-radius: 10rpx;
		overflow: hidden;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.work-image {
		width: 100%;
		height: 300rpx;
	}

	.work-info {
		padding: 20rpx;
	}

	.work-title {
		color: #151d3a;
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.work-desc {
		color: #333;
		font-size: 24rpx;
		margin-bottom: 10rpx;
		line-height: 1.6;
	}

	.work-date {
		display: flex;
		justify-content: flex-end;
	}

	.work-date text {
		color: #999;
		font-size: 20rpx;
	}
</style>