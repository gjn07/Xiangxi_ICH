<template>
	<view>
		<!-- 轮播图 -->
		<swiper class="banner" indicator-dots autoplay circular>
			<swiper-item v-for="(item, index) in banners" :key="index">
				<image :src="item" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

		<!-- 非遗技艺 -->
		<view class="section">
			<view class="section-header">
				<text>湘西非遗技艺</text>
			</view>
			<view class="skill-list">
				<view class="skill-item" v-for="skill in skills" :key="skill.id" @click="navigateToSkillDetail(skill)">
					<text>{{ skill.title }}</text>
				</view>
			</view>
		</view>

		<!-- 非遗项目 -->
		<view class="section">
			<view class="section-header">
				<text>湘西非遗项目</text>
			</view>
			<view class="project-list">
				<view class="project-item" v-for="(project, index) in projects" :key="project.id"
					@click="navigateToProjectDetail(project)">
					<!-- 左侧图片 -->
					<image class="project-image" :src="project.image.split(',')[0]" mode="aspectFill"></image>

					<!-- 右侧信息区 -->
					<view class="project-info">
						<text class="project-name">{{ project.name }}</text>
						<text class="project-desc">{{ project.description }}</text>
					</view>

					<!-- 分隔线（最后一项不显示） -->
					<view class="divider" v-if="index !== projects.length - 1"></view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				banners: [
					'/static/banner/banner1.jpg',
					'/static/banner/banner2.jpg',
					'/static/banner/banner3.jpg',
					'/static/banner/banner4.jpg',
					'/static/banner/banner5.jpg'
				],
				skills: [],
				projects: []
			}
		},
		methods: {
			async fetchSkills() {
				try {
					const res = await uni.request({
						//url: config.baseUrl + '/skill',
						url: 'http://192.168.2.194:8080/skill',
						data: {
							pageNum: 1,
							pageSize: 6
						}
					});

					this.skills = res.data.data.items;
				} catch (error) {
					console.error('获取非遗技艺失败:', error);
				}
			},
			navigateToSkillDetail(skill) {
				uni.navigateTo({
					url: '/pages/heritage/skillDetail',
					success: function(res) {
						res.eventChannel.emit('skill', skill);
					}
				});
			},
			async fetchProjects() {
				try {
					const res = await uni.request({
						url: 'http://192.168.2.194:8080/project',
						data: {
							pageNum: 1,
							pageSize: 23
						}
					});
					this.projects = res.data.data.items;
				} catch (error) {
					console.error('获取非遗项目失败:', error);
				}
			},
			// 跳转项目详情页
			navigateToProjectDetail(project) {
				uni.navigateTo({
					url: '/pages/heritage/projectDetail',
					success: function(res) {
						// 通过eventChannel传递项目数据到详情页
						res.eventChannel.emit('project', project);
					}
				});
			}
		},
		onLoad() {
			this.fetchSkills();
			this.fetchProjects();
		}
	}
</script>

<style>
	/* 页面背景色 - 浅色 #f5f1e6 */
	page {
		background-color: #2c3973;
	}

	.banner {
		height: 300rpx;
		margin-bottom: 20rpx;
	}

	.banner image {
		width: 100%;
		height: 100%;
	}

	.section {
		margin-bottom: 30rpx;
		padding: 0 20rpx;
	}

	.section-header {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		color: #f1f8ff;
		/* 深色 #8b4513 */
	}

	.skill-list {
		background-color: #f1f8ff;
		border-radius: 10rpx;
		padding: 20rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.skill-item {
		padding: 20rpx 0;
		border-bottom: 1rpx solid #e0d9c5;
		transition: background-color 0.3s;
	}

	.skill-item text {
		color: #151d3a;
		/* 深色 #8b4513 */
	}

	.skill-item:hover {
		background-color: rgba(245, 241, 230, 0.5);
	}

	.skill-item:last-child {
		border-bottom: none;
	}

	/* 项目列表容器 */
	.project-list {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 10rpx 0;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	/* 项目项容器 - 长方形框 */
	.project-item {
		display: flex;
		padding: 20rpx;
		align-items: center;
		transition: background-color 0.3s;
	}

	.project-item:hover {
		background-color: rgba(245, 241, 230, 0.5);
	}

	/* 左侧图片 */
	.project-image {
		width: 200rpx;
		/* 固定宽度 */
		height: 150rpx;
		/* 固定高度 */
		border-radius: 8rpx;
		/* 轻微圆角 */
		flex-shrink: 0;
		/* 不允许图片缩小 */
	}

	/* 右侧信息区 */
	.project-info {
		margin-left: 20rpx;
		/* 与图片保持距离 */
		flex: 1;
		/* 占满剩余空间 */
		display: flex;
		flex-direction: column;
		/* 纵向排列标题和描述 */
	}

	/* 标题 - 右上方 */
	.project-name {
		font-size: 28rpx;
		font-weight: bold;
		color: #151d3a;
		/* 深色 #8b4513 */
		margin-bottom: 10rpx;
	}

	/* 描述 - 右下方 */
	.project-desc {
		font-size: 24rpx;
		color: #666;
		line-height: 1.5;
		/* 省略号效果 */
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		/* 最多显示2行 */
		overflow: hidden;
		text-overflow: ellipsis;
	}

	/* 分隔线 - 浅灰色横线 */
	.divider {
		height: 1rpx;
		background-color: #e0d9c5;
		margin: 0 20rpx;
	}
</style>