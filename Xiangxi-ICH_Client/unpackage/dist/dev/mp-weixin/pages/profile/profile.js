"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    var _a;
    return {
      username: ((_a = common_vendor.index.getStorageSync("userData")) == null ? void 0 : _a.username) || "用户名",
      userInfo: {},
      // 新增：定义userInfo
      userAvatar: "/static/portrait.png"
    };
  },
  onShow() {
    var _a;
    if (!common_vendor.index.getStorageSync("isLogin")) {
      common_vendor.index.redirectTo({
        url: "/pages/login/login"
      });
    } else {
      this.username = ((_a = common_vendor.index.getStorageSync("userData")) == null ? void 0 : _a.username) || "用户名";
      this.fetchUserInfo();
    }
  },
  // 修正：这里之前可能误写
  methods: {
    fetchUserInfo() {
      common_vendor.index.request({
        url: "http://192.168.2.194:8080/user/userInfo",
        // 建议：修改为正确的用户信息接口
        method: "GET",
        header: {
          "Authorization": common_vendor.index.getStorageSync("data") || ""
        },
        success: (res) => {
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
            this.userInfo = res.data.data;
            this.username = this.userInfo.username || this.username;
            this.userAvatar = this.userInfo.avatar || "/static/portrait.png";
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/profile/profile.vue:65", "获取用户信息失败:", err);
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
    changeAvatar() {
    },
    navigateToEdit() {
      common_vendor.index.navigateTo({
        url: "/pages/profile/editProfile"
      });
    },
    navigateToWorks() {
      common_vendor.index.navigateTo({
        url: "/pages/profile/myWorks"
      });
    },
    navigateToFriends() {
      common_vendor.index.navigateTo({
        url: "/pages/profile/myFriends"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.userAvatar,
    b: common_vendor.o((...args) => $options.changeAvatar && $options.changeAvatar(...args)),
    c: common_vendor.t($data.username),
    d: common_assets._imports_0$1,
    e: common_vendor.o((...args) => $options.navigateToEdit && $options.navigateToEdit(...args)),
    f: common_vendor.o((...args) => $options.navigateToWorks && $options.navigateToWorks(...args)),
    g: common_vendor.o((...args) => $options.navigateToFriends && $options.navigateToFriends(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/profile.js.map
