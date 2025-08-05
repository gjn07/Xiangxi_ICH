// pages/community/community.js
Page({
  data: {
    posts: [
      { id: 1, author: '用户A', image: '/images/post1.jpg', likes: 10 },
      { id: 2, author: '用户B', image: '/images/post2.jpg', likes: 15 },
      { id: 3, author: '用户C', image: '/images/post3.jpg', likes: 8 }
    ]
  },
  onLike: function(e) {
    const id = e.currentTarget.dataset.id
    const posts = this.data.posts.map(item => {
      if (item.id === id) {
        return { ...item, likes: item.likes + 1 }
      }
      return item
    })
    this.setData({ posts })
  }
})
