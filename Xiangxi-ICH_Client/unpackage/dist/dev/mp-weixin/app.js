"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
if (!Math) {
  "./pages/heritage/heritage.js";
  "./pages/heritage/skillDetail.js";
  "./pages/heritage/projectDetail.js";
  "./pages/diy/diy.js";
  "./pages/community/community.js";
  "./pages/login/login.js";
  "./pages/login/register.js";
  "./pages/login/forgetPassword.js";
  "./pages/profile/profile.js";
  "./pages/profile/editProfile.js";
  "./pages/profile/myWorks.js";
  "./pages/profile/myFriends.js";
}
const _sfc_main = {
  onLaunch: function() {
    common_vendor.index.__f__("log", "at App.vue:4", "App Launch");
  },
  onShow: function() {
    common_vendor.index.__f__("log", "at App.vue:7", "App Show");
  },
  onHide: function() {
    common_vendor.index.__f__("log", "at App.vue:10", "App Hide");
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  return {
    app
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
