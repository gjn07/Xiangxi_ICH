"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      project: {}
    };
  },
  onLoad() {
    const eventChannel = this.getOpenerEventChannel();
    eventChannel.on("project", (data) => {
      this.project = data;
    });
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.project.name),
    b: common_vendor.t($data.project.category),
    c: common_vendor.t($data.project.level),
    d: common_vendor.t($data.project.batch),
    e: common_vendor.t($data.project.number),
    f: common_vendor.t($data.project.applicationUnit),
    g: common_vendor.t($data.project.description),
    h: common_vendor.f($data.project.image.split(","), (imgUrl, index, i0) => {
      return {
        a: index,
        b: imgUrl.trim()
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/heritage/projectDetail.js.map
