// pages/profile/profile.js
Page({
  data: {
    userInfo: {},
    diyProjects: [
      { id: 1, name: '我的苗绣作品', image: '/images/my-miaoxie.jpg' },
      { id: 2, name: '我的扎染作品', image: '/images/my-zashu.jpg' }
    ],
    likes: [
      { id: 1, name: '扎染鞋垫', likes: 5 },
      { id: 2, name: '苗绣护镜', likes: 3 }
    ]
  },
  onLoad: function() {
    const app = getApp()
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo
      })
    }
  }
})
