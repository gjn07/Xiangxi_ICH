<template>
	<view class="header">
		<image class="avatar" :src="userAvatar" mode="aspectFill"></image>
		<view class="tabs">
			<text :class="['tab', {active: activeTab === 'latest'}]" @click="activeTab = 'latest'">最新</text>
			<text :class="['tab', {active: activeTab === 'recommend'}]" @click="activeTab = 'recommend'">推荐</text>
		</view>
		<image class="post-btn" src="/static/add.png" @click="showPostPanel = true"></image>
	</view>

	<scroll-view class="content" scroll-y="true" @refresherrefresh="onRefresh" refresher-enabled="true"
		style="height: calc(100vh - 50px);">
		<view v-for="(work, index) in workList" :key="index" class="work-item">
			<view class="work-header">
				<image class="avatar" :src="work.avatar" mode="aspectFill"></image>
				<text class="username">{{work.username}}</text>
			</view>
			<text class="content">{{work.content}}</text>
			<image v-if="work.image" class="work-image" :src="work.image" mode="aspectFill"></image>
		</view>
	</scroll-view>

	<view class="post-panel" v-if="showPostPanel" @click="showPostPanel = false">
		<view class="panel-content" @click.stop>
			<textarea v-model="content" placeholder="分享你的想法..." auto-height
				style="min-height: 120px; width: 100%; padding: 10px; border: 1px solid #eee; border-radius: 8px; box-sizing: border-box; resize: none;"></textarea>

			<view class="upload-section">
				<text>添加图片</text>
				<view class="image-grid">
					<view v-for="(image, index) in images" :key="index" class="image-item"
						@touchstart="startDrag(index)" @touchmove="onDrag" @touchend="endDrag">
						<image :src="image" mode="aspectFill"></image>
						<view class="image-index">{{index + 1}}</view>
						<view class="delete-btn" @click.stop="deleteImage(index)">×</view>
					</view>
					<view class="add-image-btn" @click="chooseImage" v-if="images.length < 9">
						<image src="/static/add_img.png" mode="aspectFit"></image>
					</view>
				</view>
			</view>

			<button class="submit-btn" @click="submitPost">发布</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				activeTab: 'latest',
				showPostPanel: false,
				userAvatar: '/static/portrait.png',
				content: '',
				images: [], // 存储已选图片路径（最多9张）
				draggingIndex: -1,
				userId: 0,
				workList: []
			}
		},
		onShow() {
			// 页面显示时校验登录状态
			if (!uni.getStorageSync('isLogin')) {
				uni.redirectTo({
					url: '/pages/login/login'
				});
			} else {
				this.fetchUserInfo();
				this.fetchWorkList(); // 页面加载时获取作品列表
			}
		},
		methods: {
			// 1. 获取用户信息（含登录令牌校验）
			fetchUserInfo() {
				uni.request({
					url: 'http://192.168.2.194:8080/user/userInfo',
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
							this.userAvatar = res.data.data?.avatar || '/static/portrait.png';
							this.userId = parseInt(res.data.data?.id) || 0;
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

			// 2. 选择图片（压缩+限制9张）
			chooseImage() {
				uni.chooseImage({
					count: 9 - this.images.length, // 剩余可选数量
					sourceType: ['album', 'camera'],
					sizeType: ['compressed'], // 压缩图片
					success: (res) => {
						if (!res.tempFilePaths.length) {
							uni.showToast({
								title: '未选择有效图片',
								icon: 'none'
							});
							return;
						}

						// 批量压缩图片
						const compressTasks = res.tempFilePaths.map(filePath => {
							return new Promise((resolve) => {
								uni.compressImage({
									src: filePath,
									quality: 60, // 压缩质量
									width: 800, // 最大宽度
									success: (compressRes) => resolve(compressRes
										.tempFilePath),
									fail: () => resolve(filePath) // 压缩失败则用原路径
								});
							});
						});

						// 合并压缩后的图片路径
						Promise.all(compressTasks).then(compressedPaths => {
							this.images = [...this.images, ...compressedPaths];
						});
					},
					fail: (err) => {
						console.error('选择图片失败:', err.errMsg);
						uni.showToast({
							title: '选择失败: ' + err.errMsg,
							icon: 'none'
						});
					}
				});
			},

			// 3. 删除图片
			deleteImage(index) {
				this.images.splice(index, 1);
			},

			// 4. 图片拖拽排序
			startDrag(index) {
				this.draggingIndex = index;
			},
			onDrag(e) {
				if (this.draggingIndex === -1) return;
				const touch = e.touches[0];
				uni.createSelectorQuery().in(this)
					.select('.image-grid')
					.boundingClientRect(rect => {
						if (!rect) return;
						const itemSize = 90;
						const colCount = Math.floor(rect.width / itemSize);
						const relativeX = touch.clientX - rect.left;
						const relativeY = touch.clientY - rect.top;
						const col = Math.floor(relativeX / itemSize);
						const row = Math.floor(relativeY / itemSize);
						const targetIndex = row * colCount + col;

						// 交换拖拽的图片位置
						if (targetIndex >= 0 && targetIndex < this.images.length && targetIndex !== this
							.draggingIndex) {
							const temp = this.images[this.draggingIndex];
							this.images.splice(this.draggingIndex, 1);
							this.images.splice(targetIndex, 0, temp);
							this.draggingIndex = targetIndex;
						}
					}).exec();
			},
			endDrag() {
				this.draggingIndex = -1;
			},

			fetchWorkList() {
				uni.request({
					url: 'http://192.168.2.194:8080/work/list',
					method: 'GET',
					header: {
						'Authorization': uni.getStorageSync('data') || ''
					},
					success: (res) => {
						if (res.data.code === 0) {
							this.workList = res.data.data;
						} else {
							uni.showToast({
								title: res.data.message || '获取作品列表失败',
								icon: 'none'
							});
						}
					},
					fail: (err) => {
						console.error('获取作品列表失败:', err);
						uni.showToast({
							title: '获取作品列表失败',
							icon: 'none'
						});
					}
				});
			},

			onRefresh() {
				this.fetchWorkList();
				uni.stopPullDownRefresh();
			},

			// 5. 发布内容（核心修复：补充filePath和name，兼容低版本基础库）
			submitPost() {
				// 基础参数校验
				if (!this.content.trim()) {
					uni.showToast({
						title: '作品内容不能为空',
						icon: 'none'
					});
					return;
				}
				if (this.userId <= 0) {
					uni.showToast({
						title: '用户ID无效',
						icon: 'none'
					});
					return;
				}

				// 基础表单数据
				const formData = {
					content: this.content.trim(),
					userId: this.userId.toString()
				};

				uni.showLoading({
					title: '发布中...'
				});

				// 只上传单张图片
				uni.uploadFile({
					url: 'http://192.168.2.194:8080/work/add',
					filePath: this.images[0] || '', // 只上传第一张图片
					name: 'image', // 后端接收文件的参数名
					formData: formData, // 只传递文本参数
					header: {
						'Authorization': uni.getStorageSync('data') || '',
						'Content-Type': 'multipart/form-data' // 文件上传格式
					},
					success: (res) => {
						try {
							const parsedRes = JSON.parse(res.data);
							if (parsedRes.code === 0) {
								uni.showToast({
									title: '发布成功',
									icon: 'success'
								});
								this.resetForm(); // 重置表单
								this.fetchWorkList();
							} else {
								uni.showToast({
									title: parsedRes.message || '发布失败',
									icon: 'none'
								});
							}
						} catch (e) {
							console.error('解析响应失败:', e);
							uni.showToast({
								title: '后端返回格式错误',
								icon: 'none'
							});
						}
					},
					fail: (err) => {
						console.error('发布失败:', err.errMsg);
						uni.showToast({
							title: '发布失败: ' + err.errMsg,
							icon: 'none'
						});
					},
					complete: () => uni.hideLoading() // 无论成败，隐藏加载框
				});
			},

			// 6. 重置表单
			resetForm() {
				this.content = '';
				this.images = [];
				this.showPostPanel = false;
			}
		}
	}
</script>

<style>
	/* 页面背景色 - 浅色 #f5f1e6 */
	page {
		background-color: #2c3973;
	}

	/* 页面样式 */
	.header {
		display: flex;
		align-items: center;
		padding: 10px;
		border-bottom: 1px solid #e0d9c5;
		background-color: #fff;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	.avatar {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		margin-right: 10px;
		border: 1px solid #000;
		/* 添加黑色边框 */
	}

	.username {
		color: #151d3a;
		/* 深色 #151d3a */
		font-size: 12px;
		margin: 0;
		padding: 0;
	}


	.tabs {
		flex: 1;
		display: flex;
		justify-content: center;
	}

	.tab {
		padding: 0 15px;
		color: #666;
		font-size: 14px;
	}

	.tab.active {
		color: #151d3a;
		/* 深色 #151d3a */
		font-weight: bold;
	}

	.post-btn {
		width: 24px;
		height: 24px;
	}

	/* 发布面板样式 */
	.post-panel {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		justify-content: center;
		align-items: flex-end;
		z-index: 999;
	}

	.panel-content {
		width: 100%;
		height: 75vh;
		background: #f1f8ff;
		border-radius: 16px 16px 0 0;
		padding: 20px;
		box-sizing: border-box;
		box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
	}

	/* 图片上传样式 */
	.upload-section {
		margin: 20px 0;
	}

	.image-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 10px;
	}

	.image-item {
		position: relative;
		width: 80px;
		height: 80px;
		border: 1px solid #e0d9c5;
		border-radius: 8px;
		overflow: hidden;
	}

	.image-item image {
		width: 100%;
		height: 100%;
	}

	.image-index {
		position: absolute;
		top: 5px;
		left: 5px;
		background: rgba(0, 0, 0, 0.5);
		color: #fff;
		font-size: 12px;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.delete-btn {
		position: absolute;
		top: 5px;
		right: 5px;
		background: rgba(139, 69, 19, 0.7);
		/* 深色 #151d3a 半透明 */
		color: #fff;
		font-size: 14px;
		width: 18px;
		height: 18px;
		border-radius: 50%;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.add-image-btn {
		width: 80px;
		height: 80px;
		border: 1px dashed #e0d9c5;
		border-radius: 8px;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.add-image-btn image {
		width: 30px;
		height: 30px;
	}

	/* 发布按钮样式 */
	.submit-btn {
		width: 100%;
		margin-top: 20px;
		background: #151d3a;
		/* 深色 #151d3a */
		color: #fff;
		border-radius: 8px;
		padding: 12px 0;
	}

	/* 内容区样式 */
	.content {
		padding: 10px;
	}

	/* 作品项样式 */
	.work-item {
		background-color: #f1f8ff;
		padding: 20rpx;
		margin-bottom: 20rpx;
	}

	/* 作品内容样式 */
	.work-item .content {
		color: #333;
		font-size: 14px;
		line-height: 1.6;
		padding: 10px 0;
	}

	/* 作品图片样式 */
	.work-image {
		width: 90%;
		height: 200px;
		border-radius: 8px;
		margin-top: 10px;
	}
</style>