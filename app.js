// app.js
App({
  globalData: {
    userInfo: null,
    apiBaseUrl: 'https://your-api-domain.com'
  },

  onLaunch() {
    // 检查登录状态
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    const token = wx.getStorageSync('token');
    if (!token) {
      this.doLogin();
    }
  },

  doLogin() {
    wx.login({
      success: res => {
        // TODO: 发送到后端获取token
        console.log('login code:', res.code);
      }
    });
  },

  // 封装网络请求
  request(options) {
    return new Promise((resolve, reject) => {
      const defaultOptions = {
        url: this.globalData.apiBaseUrl + options.url,
        method: options.method || 'GET',
        header: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${wx.getStorageSync('token') || ''}`
        },
        success: (res) => {
          if (res.data.code === 0) {
            resolve(res.data.data);
          } else {
            wx.showToast({
              title: res.data.message || '请求失败',
              icon: 'none'
            });
            reject(res.data);
          }
        },
        fail: (err) => {
          wx.showToast({
            title: '网络错误',
            icon: 'none'
          });
          reject(err);
        }
      };
      wx.request({ ...defaultOptions, ...options });
    });
  }
});
