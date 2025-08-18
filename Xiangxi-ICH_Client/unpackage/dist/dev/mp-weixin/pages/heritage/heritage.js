"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      banners: [
        "/static/banner/banner1.jpg",
        "/static/banner/banner2.jpg",
        "/static/banner/banner3.jpg",
        "/static/banner/banner4.jpg",
        "/static/banner/banner5.jpg"
      ],
      skills: [],
      projects: []
    };
  },
  methods: {
    async fetchSkills() {
      try {
        const res = await common_vendor.index.request({
          //url: config.baseUrl + '/skill',
          url: "http://192.168.2.194:8080/skill",
          data: {
            pageNum: 1,
            pageSize: 6
          }
        });
        this.skills = res.data.data.items;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/heritage/heritage.vue:76", "获取非遗技艺失败:", error);
      }
    },
    navigateToSkillDetail(skill) {
      common_vendor.index.navigateTo({
        url: "/pages/heritage/skillDetail",
        success: function(res) {
          res.eventChannel.emit("skill", skill);
        }
      });
    },
    async fetchProjects() {
      try {
        const res = await common_vendor.index.request({
          url: "http://192.168.2.194:8080/project",
          data: {
            pageNum: 1,
            pageSize: 23
          }
        });
        this.projects = res.data.data.items;
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/heritage/heritage.vue:98", "获取非遗项目失败:", error);
      }
    },
    // 跳转项目详情页
    navigateToProjectDetail(project) {
      common_vendor.index.navigateTo({
        url: "/pages/heritage/projectDetail",
        success: function(res) {
          res.eventChannel.emit("project", project);
        }
      });
    }
  },
  onLoad() {
    this.fetchSkills();
    this.fetchProjects();
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.banners, (item, index, i0) => {
      return {
        a: item,
        b: index
      };
    }),
    b: common_vendor.f($data.skills, (skill, k0, i0) => {
      return {
        a: common_vendor.t(skill.title),
        b: skill.id,
        c: common_vendor.o(($event) => $options.navigateToSkillDetail(skill), skill.id)
      };
    }),
    c: common_vendor.f($data.projects, (project, index, i0) => {
      return common_vendor.e({
        a: project.image.split(",")[0],
        b: common_vendor.t(project.name),
        c: common_vendor.t(project.description),
        d: index !== $data.projects.length - 1
      }, index !== $data.projects.length - 1 ? {} : {}, {
        e: project.id,
        f: common_vendor.o(($event) => $options.navigateToProjectDetail(project), project.id)
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/heritage/heritage.js.map
