// pages/gallery/gallery.js
const app = getApp();

Page({
  data: {
    images: [],
    selectedIndex: null
  },

  onLoad() {
    this.loadImages();
  },

  loadImages() {
    wx.chooseMedia({
      count: 9,
      mediaType: ['image'],
      sourceType: ['album'],
      success: (res) => {
        const images = res.tempFiles.map(item => item.tempFilePath);
        this.setData({ images });
      }
    });
  },

  selectImage(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ selectedIndex: index });
  },

  confirmSelect() {
    const { images, selectedIndex } = this.data;
    const selectedImage = images[selectedIndex];

    wx.navigateTo({
      url: `/pages/preview/preview?mode=gallery&image=${encodeURIComponent(selectedImage)}`
    });
  }
});
