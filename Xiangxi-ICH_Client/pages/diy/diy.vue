<template>
	<view class="diy-container">
		<!-- 顶部切换栏 -->
		<view class="tabs">
			<view class="tab-item" :class="{ 'active': currentTab === 0 }" @click="switchTab(0)">
				<text>非遗元素创作</text>
			</view>
			<view class="tab-item" :class="{ 'active': currentTab === 1 }" @click="switchTab(1)">
				<text>AI自由创作</text>
			</view>
		</view>

		<!-- 内容区域 -->
		<view class="tab-content">
			<view v-if="currentTab === 0" class="content-item">
				<text class="title">非遗元素创作</text>

				<!-- 图片上传区域 -->
			<view class="upload-area">
				<text>上传图片并选择融合风格</text>
				<view style="display: flex; width: 100%;">
					<view class="upload-btn" @click="chooseImage">
						<image src="/static/add_img.png" mode="aspectFit"></image>
						<text>点击上传</text>
					</view>
					<view class="preview-container" v-if="uploadedImage">
						<view class="preview-image">
							<image :src="uploadedImage" mode="aspectFit"></image>
							<view class="delete-btn" @click="deleteImage">删除</view>
						</view>
					</view>
				</view>
			</view>

			<view class="separator"></view>

			<!-- 风格选择区域 -->
				<view class="style-area">
					<text>选择风格</text>
					<view class="style-list">
						<view class="style-item" v-for="(item, index) in heritageFeatures" :key="index"
							:class="{ 'selected': selectedStyleIndex === index }" @click="selectStyleImage(index)">
							<image :src="item.image" mode="aspectFill"></image>
							<text>{{ item.name }}</text>
						</view>
					</view>
				</view>

			<view class="separator"></view>

			<!-- 生成按钮 -->
				<button class="generate-btn" @click="generateImage"
					:disabled="!uploadedImage || selectedStyleIndex === -1">生成作品</button>

			<view class="separator"></view>

			<!-- 结果展示区域 -->
				<view v-if="generatedImage" class="result-area">
					<text>生成结果</text>
					<image :src="generatedImage" mode="aspectFit" @click="previewImage"></image>
					<button class="download-btn" @click="downloadImage">下载图片</button>
				</view>
			</view>

			<view v-else class="content-item">
				<text class="title">AI自由创作</text>
				<view class="ai-tools">
					<!-- AI创作工具 -->
					<view class="tool-item">
						<text>输入需要AI创作的物品</text>
						<input type="text" v-model="aiDescription" placeholder="输入创作描述..." />
					</view>
					<button class="generate-btn" @click="generateAIArt">生成作品</button>
				</view>

				<!-- 结果展示区域 -->
				<view v-if="generatedImage" class="result-area">
					<text>生成结果</text>
					<image :src="generatedImage" mode="aspectFit" @click="previewImage"></image>
					<button class="download-btn" @click="downloadImage">下载图片</button>
				</view>
			</view>
		</view>
			<!-- 用于图片融合的canvas (隐藏) -->
		<canvas canvas-id="mergeCanvas" style="width: 0px; height: 0px; position: absolute; left: -9999px;"></canvas>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				currentTab: 0, // 0: 非遗元素创作, 1: AI自由创作
				heritageFeatures: [{
						name: '苗绣',
						image: '/static/choice/苗绣凤凰.png'
					},
					{
						name: '蜡染',
						image: '/static/choice/蜡染凤凰.png'
					},
					{
						name: '花框',
						image: '/static/choice/花框.png'
					},
					{
						name: '花边',
						image: '/static/choice/花边.png'
					},
					{
						name: '凤凰形象',
						image: '/static/choice/凤凰形象.png'
					},
					{
						name: '大花',
						image: '/static/choice/大花.png'
					},
					{
						name: '苗绣凤凰形象',
						image: '/static/choice/苗绣凤凰形象.png'
					},
					{
						name: '苗绣框框',
						image: '/static/choice/苗绣框框.png'
					},
					{
						name: '苗绣花鱼',
						image: '/static/choice/苗绣花鱼.png'
					},
					{
						name: '织金',
						image: '/static/choice/织金.png'
					},
					{
						name: '蜡染大花',
						image: '/static/choice/蜡染大花.png'
					},
					{
						name: '蜡染鱼',
						image: '/static/choice/蜡染鱼.png'
					},
					{
						name: '蜡染鱼鸟',
						image: '/static/choice/蜡染鱼鸟.png'
					},
					{
						name: '蝙蝠形象',
						image: '/static/choice/蝙蝠形象.jpg'
					},
					{
						name: '黑蝙蝠形象',
						image: '/static/choice/黑蝙蝠形象.png'
					}
				],
				aiDescription: '',
				uploadedImage: '', // 用户上传的图片
				selectedStyleIndex: -1, // 选择的风格索引，-1表示未选择
				generatedImage: '' // 生成的图片
			}
		},
		methods: {
			switchTab(tabIndex) {
				this.currentTab = tabIndex;
			},
			generateAIArt() {
				if (!this.aiDescription) {
					uni.showToast({
						title: '请输入创作描述',
						icon: 'none'
					});
					return;
				}
				
				// 显示加载中
				uni.showLoading({
					title: '生成中...'
				});
				
				// 构建AI API请求
				const token = encodeURIComponent(this.aiDescription);
				const prompt = `以剪纸化风格，天然颜料的颜色，做一个有独特花纹的${token}`;
				const apiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
				
				// 调用AI API
				uni.request({
					url: apiUrl,
					method: 'GET',
					responseType: 'arraybuffer', // 以二进制数据获取图片
					success: (res) => {
						// 将二进制数据转换为临时文件
						// 使用时间戳确保文件名唯一
						const timestamp = new Date().getTime();
						const tempFilePath = `${wx.env.USER_DATA_PATH}/ai_generated_image_${timestamp}.png`;
						console.log('临时文件路径:', tempFilePath);
						
						// 保存图片到临时路径
						wx.getFileSystemManager().writeFile({
							filePath: tempFilePath,
							data: res.data,
							encoding: 'binary',
							success: () => {
							this.generatedImage = tempFilePath;
							console.log('生成的图片路径:', tempFilePath);
							console.log('generatedImage状态:', this.generatedImage);
							
							// 检查文件是否存在
							wx.getFileSystemManager().access({
								path: tempFilePath,
								success: () => {
									console.log('图片文件存在，可以显示');
									uni.hideLoading();
									uni.showToast({
										title: '生成成功',
										icon: 'success'
									});
									// 强制更新视图
									this.$forceUpdate();
								},
								fail: (err) => {
									console.error('图片文件不存在:', err);
									uni.hideLoading();
									uni.showToast({
										title: '生成失败，文件不存在',
										icon: 'none'
									});
								}
							});
						},
							fail: (err) => {
								console.error('保存图片失败:', err);
								uni.hideLoading();
								uni.showToast({
									title: '生成失败',
									icon: 'none'
								});
							}
						});
					},
					fail: (err) => {
						console.error('调用AI API失败:', err);
						uni.hideLoading();
						uni.showToast({
							title: '生成失败',
							icon: 'none'
						});
					}
				});
			},
			// 选择图片
			chooseImage() {
				uni.chooseImage({
					count: 1,
					success: (res) => {
						this.uploadedImage = res.tempFilePaths[0];
					},
					fail: () => {
						uni.showToast({
							title: '图片选择失败',
							icon: 'none'
						});
					}
				});
			},
			// 删除图片
			deleteImage() {
				this.uploadedImage = '';
			},
			// 选择风格图片
			selectStyleImage(index) {
				this.selectedStyleIndex = index;
			},
			// 生成图片
			generateImage() {
				if (!this.uploadedImage || this.selectedStyleIndex === -1) {
					return;
				}

				// 显示加载中
				uni.showLoading({
					title: '生成中...'
				});

				// 获取选中的风格图片
				const styleImage = this.heritageFeatures[this.selectedStyleIndex].image;

				// 调用图片融合函数
				this.processImage(this.uploadedImage, styleImage, (result) => {
					this.generatedImage = result;
					uni.hideLoading();
					uni.showToast({
						title: '生成成功',
						icon: 'success'
					});
				}, (error) => {
					uni.hideLoading();
					uni.showToast({
						title: '生成失败',
						icon: 'none'
					});
					console.error('生成图片错误:', error);
				});
			},

			// 图片融合函数 (微信小程序兼容版 - 使用Canvas)
			processImage(uploadedImage, styleImage, successCallback, errorCallback) {
				// 创建canvas上下文
				const ctx = wx.createCanvasContext('mergeCanvas');

				let baseImgInfo = null;
				let overlayImgInfo = null;

				// 加载基础图片
				wx.getImageInfo({
					src: uploadedImage,
					success: (res) => {
						baseImgInfo = res;
						checkImagesLoaded();
					},
					fail: (err) => {
						console.error('加载基础图片失败:', err);
						errorCallback('加载基础图片失败');
					}
				});

				// 加载风格图片
				wx.getImageInfo({
					src: styleImage,
					success: (res) => {
						overlayImgInfo = res;
						checkImagesLoaded();
					},
					fail: (err) => {
						console.error('加载风格图片失败:', err);
						errorCallback('加载风格图片失败');
					}
				});

				// 检查图片是否都已加载完成
				const checkImagesLoaded = () => {
					if (baseImgInfo && overlayImgInfo) {
						// 计算canvas尺寸 (使用基础图片的尺寸)
						const canvasWidth = baseImgInfo.width;
						const canvasHeight = baseImgInfo.height;

						// 设置canvas尺寸
						ctx.canvas.width = canvasWidth;
						ctx.canvas.height = canvasHeight;

						// 计算风格图片尺寸（保持 aspect ratio）
						const overlayRatio = overlayImgInfo.width / overlayImgInfo.height;
						let overlayWidth = canvasWidth;
						let overlayHeight = canvasWidth / overlayRatio;

						if (overlayHeight > canvasHeight) {
							overlayHeight = canvasHeight;
							overlayWidth = overlayHeight * overlayRatio;
						}

						// 计算风格图片位置（居中）
						const overlayX = (canvasWidth - overlayWidth) / 2;
						const overlayY = (canvasHeight - overlayHeight) / 2;

						// 绘制基础图片
						ctx.drawImage(
							baseImgInfo.path,
							0, 0, canvasWidth, canvasHeight
						);

						// 设置融合模式
						ctx.globalCompositeOperation = 'overlay';

						// 绘制风格图片
						ctx.drawImage(
							overlayImgInfo.path,
							overlayX, overlayY, overlayWidth, overlayHeight
						);

						// 绘制到canvas
						ctx.draw(false, () => {
							// 将canvas转换为图片
							wx.canvasToTempFilePath({
								canvasId: 'mergeCanvas',
								success: (res) => {
									successCallback(res.tempFilePath);
								},
								fail: (err) => {
									console.error('canvas转图片失败:', err);
									errorCallback('生成融合图片失败');
								}
							});
						});
					}
				};

				// 注意：微信小程序中没有baseImage和overlayImage对象，
				// 错误处理已在wx.getImageInfo的fail回调中实现
				// 设置错误回调
				const dummyErrorHandler = () => {
					// 此函数在微信小程序版本中不会被调用
					// 错误处理已在wx.getImageInfo的fail回调中实现
					errorCallback('图片加载失败');
				};
				// 在微信小程序版本中，我们不需要设置这些错误处理程序
				// 因为错误处理已在wx.getImageInfo的fail回调中实现
			},

			// 预览图片
			previewImage() {
				uni.previewImage({
					urls: [this.generatedImage],
					success: () => {
						console.log('预览图片成功');
					}
				});
			},

			// 下载图片
			downloadImage() {
				if (!this.generatedImage) {
					return;
				}

				uni.saveImageToPhotosAlbum({
					filePath: this.generatedImage,
					success: () => {
						uni.showToast({
							title: '下载成功',
							icon: 'success'
						});
					},
					fail: () => {
						uni.showToast({
							title: '下载失败，请授权后重试',
							icon: 'none'
						});
					}
				});
			}
		}
	}
</script>

<style>
	.diy-container {
		background-color: #2c3973;
		min-height: 100vh;
	}

	.tabs {
		display: flex;
		background-color: #fff;
		border-bottom: 1rpx solid #e0d9c5;
	}

	.tab-item {
		flex: 1;
		text-align: center;
		padding: 20rpx 0;
		position: relative;
	}

	.tab-item.active {
		color: #151d3a;
	}

	.tab-item.active::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 20%;
		width: 60%;
		height: 4rpx;
		background-color: #151d3a;
	}

	.tab-content {
		padding: 20rpx;
	}

	.content-item {
		background-color: #fff;
		border-radius: 16rpx;
		padding: 30rpx;
		box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
	}

	.title {
		display: block;
		font-size: 32rpx;
		font-weight: bold;
		color: #151d3a;
		margin-bottom: 30rpx;
	}

	.upload-area {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	margin-bottom: 20rpx;
	align-items: flex-start;
}

.separator {
	height: 2rpx;
	background-color: #e0d9c5;
	margin: 25rpx 0;
	width: 100%;
}

	.upload-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	width: 160rpx;
	height: 160rpx;
	border: 2rpx dashed #e0d9c5;
	border-radius: 10rpx;
	margin: 20rpx 0;
	flex-shrink: 0;
}

	.upload-btn image {
		width: 60rpx;
		height: 60rpx;
		margin-bottom: 10rpx;
	}

	.preview-container {
	flex: 1;
	display: flex;
	justify-content: flex-end;
	margin-left: 20rpx;
}

.preview-image {
	margin-top: 20rpx;
	position: relative;
	width: 300rpx;
	height: 300rpx;
	display: flex;
	justify-content: center;
	align-items: center;
}

	.preview-image image {
	max-width: 100%;
	max-height: 300rpx;
	border-radius: 10rpx;
}

	.delete-btn {
	position: absolute;
	top: 10rpx;
	right: 10rpx;
	background-color: rgba(0, 0, 0, 0.5);
	color: #fff;
	padding: 5rpx 10rpx;
	border-radius: 5rpx;
	font-size: 24rpx;
}

	.style-area {
		margin-bottom: 30rpx;
	}

	.style-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		margin-top: 10rpx;
		gap: 10rpx;
	}

	.style-item {
		width: calc(30.33% - 7rpx);
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-bottom: 15rpx;
		padding: 8rpx;
		border: 2rpx solid transparent;
		border-radius: 12rpx;
		text-align: center;
		box-sizing: border-box;
	}

	.style-item.selected {
		border-color: #151d3a;
		background-color: rgba(139, 69, 19, 0.1);
	}

	.style-item image {
		width: 80rpx;
		height: 80rpx;
		border-radius: 8rpx;
		margin-bottom: 6rpx;
	}

	.style-item text {
		font-size: 22rpx;
		color: #151d3a;
		display: flex;
		align-items: center;
		justify-content: center;
		height: 36rpx;
	}

	.result-area {
		margin-top: 30rpx;
		text-align: center;
	}

	.result-area image {
		width: 80%;
		height: auto;
		border-radius: 10rpx;
		margin: 20rpx 0;
	}

	.download-btn {
		width: 80%;
		height: 80rpx;
		background-color: #fff;
		color: #151d3a;
		border: 1rpx solid #151d3a;
		border-radius: 8rpx;
		margin-top: 20rpx;
	}

	.feature-list {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.feature-item {
		width: 45%;
		margin-bottom: 20rpx;
		text-align: center;
	}

	.feature-item image {
		width: 160rpx;
		height: 160rpx;
		border-radius: 10rpx;
	}

	.tool-item {
		width: 90%;
		margin-bottom: 30rpx;
	}

	.style-options {
		display: flex;
		flex-wrap: wrap;
		margin-top: 10rpx;
	}

	.style-option {
		padding: 10rpx 20rpx;
		margin-right: 15rpx;
		margin-bottom: 15rpx;
		background-color: #f5f1e6;
		border-radius: 8rpx;
	}

	.style-option.selected {
		background-color: #151d3a;
		color: #fff;
	}

	input {
		width: 100%;
		height: 80rpx;
		border: 1rpx solid #e0d9c5;
		border-radius: 8rpx;
		padding: 0 20rpx;
		margin-top: 10rpx;
	}

	.generate-btn {
		width: 100%;
		height: 80rpx;
		background-color: #151d3a;
		color: #fff;
		border-radius: 8rpx;
		margin-top: 20rpx;
	}
</style>