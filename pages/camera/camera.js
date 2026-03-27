// pages/camera/camera.js
const app = getApp();

Page({
  data: {
    isProcessing: false,
    tempImagePath: ''
  },

  onLoad() {
    this.ctx = wx.createCameraContext();
  },

  takePhoto() {
    this.setData({ isProcessing: true });

    this.ctx.takePhoto({
      quality: 'high',
      success: (res) => {
        this.setData({ tempImagePath: res.tempImagePath });
        this.uploadAndProcess(res.tempImagePath);
      },
      fail: (err) => {
        this.setData({ isProcessing: false });
        wx.showToast({
          title: '拍摄失败',
          icon: 'none'
        });
        console.error('takePhoto error:', err);
      }
    });
  },

  chooseFromAlbum() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album'],
      success: (res) => {
        const tempFilePath = res.tempFiles[0].tempFilePath;
        this.setData({
          tempImagePath: tempFilePath,
          isProcessing: true
        });
        this.uploadAndProcess(tempFilePath);
      }
    });
  },

  switchCamera() {
    const currentPosition = this.data.devicePosition || 'back';
    const newPosition = currentPosition === 'back' ? 'front' : 'back';
    this.setData({ devicePosition: newPosition });
  },

  cameraError(e) {
    wx.showToast({
      title: '相机权限未开启',
      icon: 'none'
    });
  },

  async uploadAndProcess(imagePath) {
    try {
      wx.showLoading({ title: '正在处理...' });

      // 上传到云端临时存储
      const uploadResult = await this.uploadImage(imagePath);

      // 调用云端AI处理
      const processResult = await this.processImage(uploadResult.url);

      wx.hideLoading();
      this.setData({ isProcessing: false });

      // 跳转到预览页
      wx.navigateTo({
        url: `/pages/preview/preview?result=${encodeURIComponent(JSON.stringify(processResult))}`
      });

    } catch (err) {
      wx.hideLoading();
      this.setData({ isProcessing: false });
      wx.showToast({
        title: '处理失败，请重试',
        icon: 'none'
      });
      console.error('process error:', err);
    }
  },

  uploadImage(filePath) {
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: `${app.globalData.apiBaseUrl}/api/upload`,
        filePath: filePath,
        name: 'file',
        success: (res) => {
          const data = JSON.parse(res.data);
          if (data.code === 0) {
            resolve(data.data);
          } else {
            reject(new Error(data.message));
          }
        },
        fail: reject
      });
    });
  },

  processImage(imageUrl) {
    return app.request({
      url: '/api/polaroid/process',
      method: 'POST',
      data: { imageUrl }
    });
  }
});
