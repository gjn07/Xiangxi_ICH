"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      currentTab: 0,
      // 0: 非遗元素创作, 1: AI自由创作
      heritageFeatures: [
        {
          name: "苗绣",
          image: "/static/choice/苗绣凤凰.png"
        },
        {
          name: "蜡染",
          image: "/static/choice/蜡染凤凰.png"
        },
        {
          name: "花框",
          image: "/static/choice/花框.png"
        },
        {
          name: "花边",
          image: "/static/choice/花边.png"
        },
        {
          name: "凤凰形象",
          image: "/static/choice/凤凰形象.png"
        },
        {
          name: "大花",
          image: "/static/choice/大花.png"
        },
        {
          name: "苗绣凤凰形象",
          image: "/static/choice/苗绣凤凰形象.png"
        },
        {
          name: "苗绣框框",
          image: "/static/choice/苗绣框框.png"
        },
        {
          name: "苗绣花鱼",
          image: "/static/choice/苗绣花鱼.png"
        },
        {
          name: "织金",
          image: "/static/choice/织金.png"
        },
        {
          name: "蜡染大花",
          image: "/static/choice/蜡染大花.png"
        },
        {
          name: "蜡染鱼",
          image: "/static/choice/蜡染鱼.png"
        },
        {
          name: "蜡染鱼鸟",
          image: "/static/choice/蜡染鱼鸟.png"
        },
        {
          name: "蝙蝠形象",
          image: "/static/choice/蝙蝠形象.jpg"
        },
        {
          name: "黑蝙蝠形象",
          image: "/static/choice/黑蝙蝠形象.png"
        }
      ],
      aiDescription: "",
      uploadedImage: "",
      // 用户上传的图片
      selectedStyleIndex: -1,
      // 选择的风格索引，-1表示未选择
      generatedImage: ""
      // 生成的图片
    };
  },
  methods: {
    switchTab(tabIndex) {
      this.currentTab = tabIndex;
    },
    generateAIArt() {
      if (!this.aiDescription) {
        common_vendor.index.showToast({
          title: "请输入创作描述",
          icon: "none"
        });
        return;
      }
      common_vendor.index.showLoading({
        title: "生成中..."
      });
      const token = encodeURIComponent(this.aiDescription);
      const prompt = `以剪纸化风格，天然颜料的颜色，做一个有独特花纹的${token}`;
      const apiUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`;
      common_vendor.index.request({
        url: apiUrl,
        method: "GET",
        responseType: "arraybuffer",
        // 以二进制数据获取图片
        success: (res) => {
          const timestamp = (/* @__PURE__ */ new Date()).getTime();
          const tempFilePath = `${common_vendor.wx$1.env.USER_DATA_PATH}/ai_generated_image_${timestamp}.png`;
          common_vendor.index.__f__("log", "at pages/diy/diy.vue:194", "临时文件路径:", tempFilePath);
          common_vendor.wx$1.getFileSystemManager().writeFile({
            filePath: tempFilePath,
            data: res.data,
            encoding: "binary",
            success: () => {
              this.generatedImage = tempFilePath;
              common_vendor.index.__f__("log", "at pages/diy/diy.vue:203", "生成的图片路径:", tempFilePath);
              common_vendor.index.__f__("log", "at pages/diy/diy.vue:204", "generatedImage状态:", this.generatedImage);
              common_vendor.wx$1.getFileSystemManager().access({
                path: tempFilePath,
                success: () => {
                  common_vendor.index.__f__("log", "at pages/diy/diy.vue:210", "图片文件存在，可以显示");
                  common_vendor.index.hideLoading();
                  common_vendor.index.showToast({
                    title: "生成成功",
                    icon: "success"
                  });
                  this.$forceUpdate();
                },
                fail: (err) => {
                  common_vendor.index.__f__("error", "at pages/diy/diy.vue:220", "图片文件不存在:", err);
                  common_vendor.index.hideLoading();
                  common_vendor.index.showToast({
                    title: "生成失败，文件不存在",
                    icon: "none"
                  });
                }
              });
            },
            fail: (err) => {
              common_vendor.index.__f__("error", "at pages/diy/diy.vue:230", "保存图片失败:", err);
              common_vendor.index.hideLoading();
              common_vendor.index.showToast({
                title: "生成失败",
                icon: "none"
              });
            }
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/diy/diy.vue:240", "调用AI API失败:", err);
          common_vendor.index.hideLoading();
          common_vendor.index.showToast({
            title: "生成失败",
            icon: "none"
          });
        }
      });
    },
    // 选择图片
    chooseImage() {
      common_vendor.index.chooseImage({
        count: 1,
        success: (res) => {
          this.uploadedImage = res.tempFilePaths[0];
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "图片选择失败",
            icon: "none"
          });
        }
      });
    },
    // 删除图片
    deleteImage() {
      this.uploadedImage = "";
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
      common_vendor.index.showLoading({
        title: "生成中..."
      });
      const styleImage = this.heritageFeatures[this.selectedStyleIndex].image;
      this.processImage(this.uploadedImage, styleImage, (result) => {
        this.generatedImage = result;
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "生成成功",
          icon: "success"
        });
      }, (error) => {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "生成失败",
          icon: "none"
        });
        common_vendor.index.__f__("error", "at pages/diy/diy.vue:300", "生成图片错误:", error);
      });
    },
    // 图片融合函数 (微信小程序兼容版 - 使用Canvas)
    processImage(uploadedImage, styleImage, successCallback, errorCallback) {
      const ctx = common_vendor.wx$1.createCanvasContext("mergeCanvas");
      let baseImgInfo = null;
      let overlayImgInfo = null;
      common_vendor.wx$1.getImageInfo({
        src: uploadedImage,
        success: (res) => {
          baseImgInfo = res;
          checkImagesLoaded();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/diy/diy.vue:320", "加载基础图片失败:", err);
          errorCallback("加载基础图片失败");
        }
      });
      common_vendor.wx$1.getImageInfo({
        src: styleImage,
        success: (res) => {
          overlayImgInfo = res;
          checkImagesLoaded();
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/diy/diy.vue:333", "加载风格图片失败:", err);
          errorCallback("加载风格图片失败");
        }
      });
      const checkImagesLoaded = () => {
        if (baseImgInfo && overlayImgInfo) {
          const canvasWidth = baseImgInfo.width;
          const canvasHeight = baseImgInfo.height;
          ctx.canvas.width = canvasWidth;
          ctx.canvas.height = canvasHeight;
          const overlayRatio = overlayImgInfo.width / overlayImgInfo.height;
          let overlayWidth = canvasWidth;
          let overlayHeight = canvasWidth / overlayRatio;
          if (overlayHeight > canvasHeight) {
            overlayHeight = canvasHeight;
            overlayWidth = overlayHeight * overlayRatio;
          }
          const overlayX = (canvasWidth - overlayWidth) / 2;
          const overlayY = (canvasHeight - overlayHeight) / 2;
          ctx.drawImage(
            baseImgInfo.path,
            0,
            0,
            canvasWidth,
            canvasHeight
          );
          ctx.globalCompositeOperation = "overlay";
          ctx.drawImage(
            overlayImgInfo.path,
            overlayX,
            overlayY,
            overlayWidth,
            overlayHeight
          );
          ctx.draw(false, () => {
            common_vendor.wx$1.canvasToTempFilePath({
              canvasId: "mergeCanvas",
              success: (res) => {
                successCallback(res.tempFilePath);
              },
              fail: (err) => {
                common_vendor.index.__f__("error", "at pages/diy/diy.vue:387", "canvas转图片失败:", err);
                errorCallback("生成融合图片失败");
              }
            });
          });
        }
      };
    },
    // 预览图片
    previewImage() {
      common_vendor.index.previewImage({
        urls: [this.generatedImage],
        success: () => {
          common_vendor.index.__f__("log", "at pages/diy/diy.vue:412", "预览图片成功");
        }
      });
    },
    // 下载图片
    downloadImage() {
      if (!this.generatedImage) {
        return;
      }
      common_vendor.index.saveImageToPhotosAlbum({
        filePath: this.generatedImage,
        success: () => {
          common_vendor.index.showToast({
            title: "下载成功",
            icon: "success"
          });
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "下载失败，请授权后重试",
            icon: "none"
          });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.currentTab === 0 ? 1 : "",
    b: common_vendor.o(($event) => $options.switchTab(0)),
    c: $data.currentTab === 1 ? 1 : "",
    d: common_vendor.o(($event) => $options.switchTab(1)),
    e: $data.currentTab === 0
  }, $data.currentTab === 0 ? common_vendor.e({
    f: common_assets._imports_1,
    g: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args)),
    h: $data.uploadedImage
  }, $data.uploadedImage ? {
    i: $data.uploadedImage,
    j: common_vendor.o((...args) => $options.deleteImage && $options.deleteImage(...args))
  } : {}, {
    k: common_vendor.f($data.heritageFeatures, (item, index, i0) => {
      return {
        a: item.image,
        b: common_vendor.t(item.name),
        c: index,
        d: $data.selectedStyleIndex === index ? 1 : "",
        e: common_vendor.o(($event) => $options.selectStyleImage(index), index)
      };
    }),
    l: common_vendor.o((...args) => $options.generateImage && $options.generateImage(...args)),
    m: !$data.uploadedImage || $data.selectedStyleIndex === -1,
    n: $data.generatedImage
  }, $data.generatedImage ? {
    o: $data.generatedImage,
    p: common_vendor.o((...args) => $options.previewImage && $options.previewImage(...args)),
    q: common_vendor.o((...args) => $options.downloadImage && $options.downloadImage(...args))
  } : {}) : common_vendor.e({
    r: $data.aiDescription,
    s: common_vendor.o(($event) => $data.aiDescription = $event.detail.value),
    t: common_vendor.o((...args) => $options.generateAIArt && $options.generateAIArt(...args)),
    v: $data.generatedImage
  }, $data.generatedImage ? {
    w: $data.generatedImage,
    x: common_vendor.o((...args) => $options.previewImage && $options.previewImage(...args)),
    y: common_vendor.o((...args) => $options.downloadImage && $options.downloadImage(...args))
  } : {}));
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/diy/diy.js.map
