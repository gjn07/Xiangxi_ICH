Page({
  data: {
    username: '',
    password: '',
    showPassword: false,
    loading: false
  },

  // 处理输入框变化
  handleInput(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      [type]: e.detail.value
    });
  },

  // 切换密码显示/隐藏
  togglePassword() {
    this.setData({
      showPassword: !this.data.showPassword
    });
  },

  // 表单提交
  formSubmit(e) {
    const { username, password } = this.data;

    // 简单验证
    if (!username) {
      wx.showToast({
        title: '请输入用户名',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    if (!password) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none',
        duration: 2000
      });
      return;
    }

    // 显示加载状态
    this.setData({
      loading: true
    });

    // 发送登录请求
    wx.request({
      url: 'http://localhost:8080/user/login',
      method: 'POST',
      data: {
        username: username,
        password: password
      },
      header: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      success: (res) => {
        this.setData({
          loading: false
        });

        // 假设服务器返回 { code: 0, data: { token }, message: 'success' } 表示登录成功
        if (res.data.code === 0) {
          // 保存登录状态，例如token
          wx.setStorageSync('token', res.data.data.token);
          wx.setStorageSync('username', username);
          
          // 显示成功提示
          wx.showToast({
            title: '登录成功',
            icon: 'success',
            duration: 1500
          });
          
          setTimeout(() => {
            // 关闭登录页，跳转到首页（community页面）
            wx.switchTab({
              url: '/pages/community/community' // 替换为你的目标页面路径
            });
          }, 1500); // 与toast duration保持一致，确保用户看到提示
        } else {
          // 登录失败
          wx.showToast({
            title: res.data.message || '登录失败',
            icon: 'none',
            duration: 2000
          });
        }
      },
      fail: (err) => {
        this.setData({
          loading: false
        });
        
        wx.showToast({
          title: '网络错误，请重试',
          icon: 'none',
          duration: 2000
        });
        console.error('登录请求失败:', err);
      }
    });
  }
});
