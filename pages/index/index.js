// pages/index/index.js
Page({
  data: {},

  goToCamera() {
    wx.navigateTo({
      url: '/pages/camera/camera'
    });
  },

  goToGallery() {
    wx.navigateTo({
      url: '/pages/gallery/gallery'
    });
  }
});
