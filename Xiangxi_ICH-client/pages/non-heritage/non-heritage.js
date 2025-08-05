// pages/non-heritage/non-heritage.js
Page({
  data: {
    heritages: [
      { id: 1, name: '苗绣', description: '苗绣是中国特有的民族绣艺...', image: '/images/miaoxie.jpg' },
      { id: 2, name: '扎染', description: '扎染是一种传统的染色工艺...', image: '/images/zashu.jpg' },
      { id: 3, name: '苗画', description: '苗画是苗族特有的绘画形式...', image: '/images/miaohua.jpg' },
      { id: 4, name: '银饰', description: '银饰是苗民传统的饰品...', image: '/images/yinshi.jpg' },
      { id: 5, name: '剪纸', description: '剪纸是一种造型艺术...', image: '/images/jianzhi.jpg' },
      { id: 6, name: '印染', description: '印染是一种传统的染色技艺...', image: '/images/yinran.jpg' },
      { id: 7, name: '挑花', description: '挑花是一种特殊的刺绣工艺...', image: '/images/tiaohua.jpg' }
    ]
  },
  onTapHeritage: function(e) {
    const id = e.currentTarget.dataset.id
    // 这里可以跳转到详细介绍页面，暂时用弹窗代替
    const heritage = this.data.heritages.find(item => item.id === id)
    wx.showModal({
      title: heritage.name,
      content: heritage.description,
      showCancel: false
    })
  }
})
