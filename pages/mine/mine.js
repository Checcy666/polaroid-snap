// pages/mine/mine.js
Page({
  data: {
    userInfo: null,
    stats: {
      scanCount: 0,
      savedCount: 0
    }
  },

  onShow() {
    this.loadStats();
  },

  getUserProfile() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        this.setData({ userInfo: res.userInfo });
        wx.setStorageSync('userInfo', res.userInfo);
      }
    });
  },

  loadStats() {
    // 从本地或云端加载统计
    const stored = wx.getStorageSync('stats');
    if (stored) {
      this.setData({ stats: stored });
    }
  },

  viewHistory() {
    wx.showToast({ title: '功能开发中', icon: 'none' });
  },

  viewGuide() {
    wx.navigateTo({
      url: '/pages/guide/guide'
    });
  },

  contactSupport() {
    wx.showModal({
      title: '联系客服',
      content: '微信：xxxxx',
      showCancel: false
    });
  },

  viewAbout() {
    wx.showModal({
      title: '关于',
      content: '拍立得扫描宝 v1.0.0\n让每一张拍立得都被珍藏',
      showCancel: false
    });
  }
});
