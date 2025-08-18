"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      username: "",
      password: ""
    };
  },
  methods: {
    handleLogin() {
      if (/\s/.test(this.username) || /\s/.test(this.password)) {
        common_vendor.index.showToast({
          title: "用户名/密码不能包含空格",
          icon: "none"
        });
        return;
      }
      if (this.username.length < 5 || this.username.length > 16) {
        common_vendor.index.showToast({
          title: "用户名长度需为5-16位",
          icon: "none"
        });
        return;
      }
      if (this.password.length < 6 || this.password.length > 16) {
        common_vendor.index.showToast({
          title: "密码长度需为6-16位",
          icon: "none"
        });
        return;
      }
      common_vendor.index.request({
        url: "http://192.168.2.194:8080/user/login",
        method: "POST",
        // 设置请求头为表单格式
        header: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        // 数据格式：key=value&key=value（需编码特殊字符）
        data: `username=${encodeURIComponent(this.username)}&password=${encodeURIComponent(this.password)}`,
        success: (res) => {
          if (res.data.code === 0) {
            common_vendor.index.setStorageSync("isLogin", true);
            common_vendor.index.setStorageSync("data", res.data.data);
            common_vendor.index.switchTab({
              url: "/pages/profile/profile"
            });
          } else if (res.data.code === 1) {
            common_vendor.index.showToast({
              title: res.data.message || "登录失败",
              icon: "none"
            });
          }
        },
        fail: () => {
          common_vendor.index.showToast({
            title: "网络错误",
            icon: "none"
          });
        }
      });
    },
    navigateToRegister() {
      common_vendor.index.navigateTo({
        url: "/pages/login/register"
      });
    },
    navigateToForgetPassword() {
      common_vendor.index.navigateTo({
        url: "/pages/login/forgetPassword"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.username,
    b: common_vendor.o(($event) => $data.username = $event.detail.value),
    c: $data.password,
    d: common_vendor.o(($event) => $data.password = $event.detail.value),
    e: common_vendor.o((...args) => $options.handleLogin && $options.handleLogin(...args)),
    f: common_vendor.o((...args) => $options.navigateToRegister && $options.navigateToRegister(...args)),
    g: common_vendor.o((...args) => $options.navigateToForgetPassword && $options.navigateToForgetPassword(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/login.js.map
