"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      works: [
        { title: "作品1", description: "这是我的第一个作品", image: "/static/banner/banner1.jpg", createTime: "2023-10-01" },
        { title: "作品2", description: "这是我的第二个作品", image: "/static/banner/banner2.jpg", createTime: "2023-10-05" },
        { title: "作品3", description: "这是我的第三个作品", image: "/static/banner/banner3.jpg", createTime: "2023-10-10" }
      ]
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.works, (work, index, i0) => {
      return {
        a: work.image,
        b: common_vendor.t(work.title),
        c: common_vendor.t(work.description),
        d: common_vendor.t(work.createTime),
        e: index
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/profile/myWorks.js.map
