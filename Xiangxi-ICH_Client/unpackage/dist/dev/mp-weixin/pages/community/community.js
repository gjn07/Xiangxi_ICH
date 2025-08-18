"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      activeTab: "latest",
      showPostPanel: false,
      userAvatar: "/static/portrait.png",
      content: "",
      images: [],
      // 存储已选图片路径（最多9张）
      draggingIndex: -1,
      userId: 0,
      workList: []
    };
  },
  onShow() {
    if (!common_vendor.index.getStorageSync("isLogin")) {
      common_vendor.index.redirectTo({
        url: "/pages/login/login"
      });
    } else {
      this.fetchUserInfo();
      this.fetchWorkList();
    }
  },
  methods: {
    // 1. 获取用户信息（含登录令牌校验）
    fetchUserInfo() {
      common_vendor.index.request({
        url: "http://192.168.2.194:8080/user/userInfo",
        method: "GET",
        header: {
          "Authorization": common_vendor.index.getStorageSync("data") || ""
        },
        success: (res) => {
          var _a, _b;
          if (res.statusCode === 401) {
            common_vendor.index.setStorageSync("isLogin", 0);
            common_vendor.index.showToast({
              title: "登录身份已过期",
              icon: "none"
            });
            common_vendor.index.redirectTo({
              url: "/pages/login/login"
            });
          } else if (res.data.code === 0) {
            this.userAvatar = ((_a = res.data.data) == null ? void 0 : _a.avatar) || "/static/portrait.png";
            this.userId = parseInt((_b = res.data.data) == null ? void 0 : _b.id) || 0;
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/community/community.vue:98", "获取用户信息失败:", err);
          if (err.statusCode === 401) {
            common_vendor.index.setStorageSync("isLogin", 0);
            common_vendor.index.showToast({
              title: "登录身份已过期",
              icon: "none"
            });
            common_vendor.index.redirectTo({
              url: "/pages/login/login"
            });
          }
        }
      });
    },
    // 2. 选择图片（压缩+限制9张）
    chooseImage() {
      common_vendor.index.chooseImage({
        count: 9 - this.images.length,
        // 剩余可选数量
        sourceType: ["album", "camera"],
        sizeType: ["compressed"],
        // 压缩图片
        success: (res) => {
          if (!res.tempFilePaths.length) {
            common_vendor.index.showToast({
              title: "未选择有效图片",
              icon: "none"
            });
            return;
          }
          const compressTasks = res.tempFilePaths.map((filePath) => {
            return new Promise((resolve) => {
              common_vendor.index.compressImage({
                src: filePath,
                quality: 60,
                // 压缩质量
                width: 800,
                // 最大宽度
                success: (compressRes) => resolve(compressRes.tempFilePath),
                fail: () => resolve(filePath)
                // 压缩失败则用原路径
              });
            });
          });
          Promise.all(compressTasks).then((compressedPaths) => {
            this.images = [...this.images, ...compressedPaths];
          });
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/community/community.vue:148", "选择图片失败:", err.errMsg);
          common_vendor.index.showToast({
            title: "选择失败: " + err.errMsg,
            icon: "none"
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
      if (this.draggingIndex === -1)
        return;
      const touch = e.touches[0];
      common_vendor.index.createSelectorQuery().in(this).select(".image-grid").boundingClientRect((rect) => {
        if (!rect)
          return;
        const itemSize = 90;
        const colCount = Math.floor(rect.width / itemSize);
        const relativeX = touch.clientX - rect.left;
        const relativeY = touch.clientY - rect.top;
        const col = Math.floor(relativeX / itemSize);
        const row = Math.floor(relativeY / itemSize);
        const targetIndex = row * colCount + col;
        if (targetIndex >= 0 && targetIndex < this.images.length && targetIndex !== this.draggingIndex) {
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
      common_vendor.index.request({
        url: "http://192.168.2.194:8080/work/list",
        method: "GET",
        header: {
          "Authorization": common_vendor.index.getStorageSync("data") || ""
        },
        success: (res) => {
          if (res.data.code === 0) {
            this.workList = res.data.data;
          } else {
            common_vendor.index.showToast({
              title: res.data.message || "获取作品列表失败",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/community/community.vue:213", "获取作品列表失败:", err);
          common_vendor.index.showToast({
            title: "获取作品列表失败",
            icon: "none"
          });
        }
      });
    },
    onRefresh() {
      this.fetchWorkList();
      common_vendor.index.stopPullDownRefresh();
    },
    // 5. 发布内容（核心修复：补充filePath和name，兼容低版本基础库）
    submitPost() {
      if (!this.content.trim()) {
        common_vendor.index.showToast({
          title: "作品内容不能为空",
          icon: "none"
        });
        return;
      }
      if (this.userId <= 0) {
        common_vendor.index.showToast({
          title: "用户ID无效",
          icon: "none"
        });
        return;
      }
      const formData = {
        content: this.content.trim(),
        userId: this.userId.toString()
      };
      common_vendor.index.showLoading({
        title: "发布中..."
      });
      common_vendor.index.uploadFile({
        url: "http://192.168.2.194:8080/work/add",
        filePath: this.images[0] || "",
        // 只上传第一张图片
        name: "image",
        // 后端接收文件的参数名
        formData,
        // 只传递文本参数
        header: {
          "Authorization": common_vendor.index.getStorageSync("data") || "",
          "Content-Type": "multipart/form-data"
          // 文件上传格式
        },
        success: (res) => {
          try {
            const parsedRes = JSON.parse(res.data);
            if (parsedRes.code === 0) {
              common_vendor.index.showToast({
                title: "发布成功",
                icon: "success"
              });
              this.resetForm();
              this.fetchWorkList();
            } else {
              common_vendor.index.showToast({
                title: parsedRes.message || "发布失败",
                icon: "none"
              });
            }
          } catch (e) {
            common_vendor.index.__f__("error", "at pages/community/community.vue:282", "解析响应失败:", e);
            common_vendor.index.showToast({
              title: "后端返回格式错误",
              icon: "none"
            });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/community/community.vue:290", "发布失败:", err.errMsg);
          common_vendor.index.showToast({
            title: "发布失败: " + err.errMsg,
            icon: "none"
          });
        },
        complete: () => common_vendor.index.hideLoading()
        // 无论成败，隐藏加载框
      });
    },
    // 6. 重置表单
    resetForm() {
      this.content = "";
      this.images = [];
      this.showPostPanel = false;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.userAvatar,
    b: common_vendor.n({
      active: $data.activeTab === "latest"
    }),
    c: common_vendor.o(($event) => $data.activeTab = "latest"),
    d: common_vendor.n({
      active: $data.activeTab === "recommend"
    }),
    e: common_vendor.o(($event) => $data.activeTab = "recommend"),
    f: common_assets._imports_0,
    g: common_vendor.o(($event) => $data.showPostPanel = true),
    h: common_vendor.f($data.workList, (work, index, i0) => {
      return common_vendor.e({
        a: work.avatar,
        b: common_vendor.t(work.username),
        c: common_vendor.t(work.content),
        d: work.image
      }, work.image ? {
        e: work.image
      } : {}, {
        f: index
      });
    }),
    i: common_vendor.o((...args) => $options.onRefresh && $options.onRefresh(...args)),
    j: $data.showPostPanel
  }, $data.showPostPanel ? common_vendor.e({
    k: $data.content,
    l: common_vendor.o(($event) => $data.content = $event.detail.value),
    m: common_vendor.f($data.images, (image, index, i0) => {
      return {
        a: image,
        b: common_vendor.t(index + 1),
        c: common_vendor.o(($event) => $options.deleteImage(index), index),
        d: index,
        e: common_vendor.o(($event) => $options.startDrag(index), index),
        f: common_vendor.o((...args) => $options.onDrag && $options.onDrag(...args), index),
        g: common_vendor.o((...args) => $options.endDrag && $options.endDrag(...args), index)
      };
    }),
    n: $data.images.length < 9
  }, $data.images.length < 9 ? {
    o: common_assets._imports_1,
    p: common_vendor.o((...args) => $options.chooseImage && $options.chooseImage(...args))
  } : {}, {
    q: common_vendor.o((...args) => $options.submitPost && $options.submitPost(...args)),
    r: common_vendor.o(() => {
    }),
    s: common_vendor.o(($event) => $data.showPostPanel = false)
  }) : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/community/community.js.map
