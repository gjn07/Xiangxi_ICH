// pages/diy/diy.js
Page({
  data: {
    products: [
      { id: 1, name: '苗绣护镜', description: '既美观又实用的苗绣护镜...' },
      { id: 2, name: '扎染鞋垫', description: '传统扎染工艺的鞋垫...' },
      { id: 3, name: '苗画壁挂', description: '苗画风格的壁挂...' }
    ],
    selectedProducts: []
  },
  onCheckProduct: function(e) {
    const id = e.currentTarget.dataset.id
    const index = this.data.selectedProducts.indexOf(id)
    if (index === -1) {
      this.data.selectedProducts.push(id)
    } else {
      this.data.selectedProducts.splice(index, 1)
    }
    this.setData({
      selectedProducts: this.data.selectedProducts
    })
  },
  onSubmit: function() {
    if (this.data.selectedProducts.length > 0) {
      wx.showToast({
        title: '提交成功',
        icon: 'success'
      })
      this.setData({
        selectedProducts: []
      })
    } else {
      wx.showToast({
        title: '请选择产品',
        icon: 'none'
      })
    }
  }
})
