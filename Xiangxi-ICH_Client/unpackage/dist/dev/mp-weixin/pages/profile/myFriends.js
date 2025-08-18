"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      friends: [
        { username: "好友1", avatar: "/static/portrait.png", intro: "这是好友1的简介" },
        { username: "好友2", avatar: "/static/portrait.png", intro: "这是好友2的简介" },
        { username: "好友3", avatar: "/static/portrait.png", intro: "这是好友3的简介" }
      ]
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.friends, (friend, index, i0) => {
      return {
        a: friend.avatar,
        b: common_vendor.t(friend.username),
        c: common_vendor.t(friend.intro),
        d: index
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/myFriends.js.map
