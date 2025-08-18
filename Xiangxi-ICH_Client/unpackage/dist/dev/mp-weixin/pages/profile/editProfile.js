"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      form: {
        username: "",
        password: "",
        intro: ""
      }
    };
  },
  methods: {
    confirmSubmit() {
      common_vendor.index.showModal({
        title: "确认",
        content: "确定要保存修改吗？",
        success: (res) => {
          if (res.confirm) {
            this.submitForm();
          }
        }
      });
    },
    confirmLogout() {
      common_vendor.index.showModal({
        title: "确认",
        content: "确定要退出登录吗？",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.removeStorageSync("userData");
            common_vendor.index.setStorageSync("isLogin", 0);
            common_vendor.index.reLaunch({
              url: "/pages/login/login"
            });
          }
        }
      });
    },
    submitForm() {
      var _a;
      common_vendor.index.request({
        url: "http://192.168.2.194:8080/user/update",
        method: "POST",
        header: {
          "Authorization": ((_a = common_vendor.index.getStorageSync("userData")) == null ? void 0 : _a.token) || "",
          "Content-Type": "application/json"
        },
        data: this.form,
        success: (res) => {
          if (res.data.code === 0) {
            common_vendor.index.showToast({ title: "修改成功" });
            common_vendor.index.navigateBack();
          } else {
            common_vendor.index.showToast({ title: res.data.message || "修改失败", icon: "none" });
          }
        },
        fail: (err) => {
          common_vendor.index.__f__("error", "at pages/profile/editProfile.vue:78", "更新失败:", err);
          common_vendor.index.showToast({ title: "网络错误", icon: "none" });
        }
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.form.username,
    b: common_vendor.o(($event) => $data.form.username = $event.detail.value),
    c: $data.form.password,
    d: common_vendor.o(($event) => $data.form.password = $event.detail.value),
    e: $data.form.intro,
    f: common_vendor.o(($event) => $data.form.intro = $event.detail.value),
    g: common_vendor.o((...args) => $options.confirmSubmit && $options.confirmSubmit(...args)),
    h: common_vendor.o((...args) => $options.confirmLogout && $options.confirmLogout(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/editProfile.js.map
