// pages/preview/preview.js
const app = getApp();

Page({
  data: {
    result: {},
    showCompare: false,
    comparePosition: 50,
    showFilter: false,
    currentFilter: 'none',
    borderTypeName: ''
  },

  onLoad(options) {
    if (options.result) {
      const result = JSON.parse(decodeURIComponent(options.result));
      this.setData({
        result,
        borderTypeName: this.getBorderTypeName(result.borderType)
      });
    }
  },

  getBorderTypeName(type) {
    const typeMap = {
      'white': '白色边框',
      'color': '彩色边框',
      'harry': '哈利波特',
      'custom': '自定义'
    };
    return typeMap[type] || '未知边框';
  },

  toggleCompare() {
    this.setData({
      showCompare: !this.data.showCompare
    });
  },

  onCompareMove(e) {
    const x = e.touches[0].clientX;
    const width = wx.getSystemInfoSync().windowWidth;
    const position = Math.max(0, Math.min(100, (x / width) * 100));
    this.setData({ comparePosition: position });
  },

  showFilterPanel() {
    this.setData({ showFilter: true });
  },

  hideFilterPanel() {
    this.setData({ showFilter: false });
  },

  applyFilter(e) {
    const filter = e.currentTarget.dataset.filter;
    this.setData({ currentFilter: filter });

    if (filter === 'none') {
      // 恢复原图
      return;
    }

    // TODO: 调用滤镜API或本地处理
    wx.showToast({
      title: '滤镜应用成功',
      icon: 'success'
    });
  },

  async saveToAlbum() {
    try {
      const { processedImageUrl } = this.data.result;

      // 下载图片到本地
      const downloadResult = await wx.downloadFile({
        url: processedImageUrl
      });

      // 保存到相册
      await wx.saveImageToPhotosAlbum({
        filePath: downloadResult.tempFilePath
      });

      wx.showToast({
        title: '保存成功',
        icon: 'success'
      });

    } catch (err) {
      if (err.errMsg.includes('auth deny')) {
        wx.showModal({
          title: '提示',
          content: '需要授权保存到相册',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting();
            }
          }
        });
      } else {
        wx.showToast({
          title: '保存失败',
          icon: 'none'
        });
      }
    }
  },

  onShareAppMessage() {
    const { processedImageUrl } = this.data.result;
    return {
      title: '我用拍立得扫描宝保存了这张照片',
      path: '/pages/index/index',
      imageUrl: processedImageUrl
    };
  }
});
