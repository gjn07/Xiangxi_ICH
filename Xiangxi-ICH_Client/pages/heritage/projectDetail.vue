<template>
	<view>
		<view class="info-table">
			<view class="table-row">
				<text class="table-label">项目名称</text>
				<text class="table-value">{{project.name}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">类别</text>
				<text class="table-value">{{project.category}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">级别</text>
				<text class="table-value">{{project.level}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">批次</text>
				<text class="table-value">{{project.batch}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">编号</text>
				<text class="table-value">{{project.number}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">申报单位</text>
				<text class="table-value">{{project.applicationUnit}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">项目简介</text>
				<text class="table-value">{{project.description}}</text>
			</view>
			<view class="table-row">
				<text class="table-label">图片资料</text>
				<view class="image-container">
					<view class="image-list">
						<image v-for="(imgUrl, index) in project.image.split(',')" :key="index" class="table-image" :src="imgUrl.trim()" mode="aspectFill"></image>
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
				project: {}
			}
		},
		onLoad() {
			const eventChannel = this.getOpenerEventChannel();
			eventChannel.on('project', (data) => {
				this.project = data;
			});
		}
	}
</script>

<style>
	/* 页面背景色 - 浅色 #f5f1e6 */
	page {
		background-color: #2c3973;
	}

	.table-image {
		width: 300rpx;
		height: 200rpx;
		border-radius: 10rpx;
	}
	.image-container {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.image-list {
		display: flex;
		flex-wrap: wrap;
		gap: 20rpx;
		justify-content: center;
	}
	.image-url {
		margin-top: 10rpx;
		font-size: 24rpx;
		color: #666;
		word-break: break-all;
	}

	.info-table {
		margin: 30rpx;
		border: 1rpx solid #e0d9c5;
		border-radius: 10rpx;
		background-color: #fff;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.table-row {
		display: flex;
		padding: 20rpx;
		border-bottom: 1rpx solid #e0d9c5;
		transition: background-color 0.3s;
	}

	.table-row:hover {
		background-color: rgba(245, 241, 230, 0.5);
	}

	.table-row:last-child {
		border-bottom: none;
	}

	.table-label {
		width: 180rpx;
		font-weight: bold;
		color: #151d3a; /* 深色 #151d3a */
	}

	.table-value {
		flex: 1;
	}

	.description {
		margin: 30rpx;
	}

	.desc-title {
		display: block;
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		color: #151d3a; /* 深色 #151d3a */
	}

	.desc-content {
		line-height: 1.6;
		text-align: justify;
	}
</style>