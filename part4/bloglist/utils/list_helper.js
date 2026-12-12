const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  return blogs.reduce((sum, blog) => sum + blog.likes, 0)
}

const favoriteBlog = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  return blogs.reduce((fav, blog) => {
    return (fav.likes >= blog.likes) ? fav : blog
  })
}

const mostBlogs = (blogs) => {
  if (blogs.length === 0) {
    return null
  }

  const blogCount = new Map()
  let topAuthor = ''
  let maxBlogs = 0

  for (const blog of blogs) {
    const count = (blogCount.get(blog.author) || 0) + 1
    blogCount.set(blog.author, count)

    if (count > maxBlogs) {
      topAuthor = blog.author
      maxBlogs = count
    }
  }

  return {
    author: topAuthor,
    blogs: maxBlogs,
  }
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
}