"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      username: "",
      email: ""
    };
  },
  methods: {
    handleReset() {
      common_vendor.index.showToast({
        title: "重置链接已发送到邮箱",
        icon: "none"
      });
    },
    navigateToLogin() {
      common_vendor.index.navigateTo({
        url: "/pages/login/login"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.username,
    b: common_vendor.o(($event) => $data.username = $event.detail.value),
    c: $data.email,
    d: common_vendor.o(($event) => $data.email = $event.detail.value),
    e: common_vendor.o((...args) => $options.handleReset && $options.handleReset(...args)),
    f: common_vendor.o((...args) => $options.navigateToLogin && $options.navigateToLogin(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/login/forgetPassword.js.map
