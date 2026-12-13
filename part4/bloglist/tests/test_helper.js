const Blog = require('../models/blog')

const initialBlogList = [
  {
    title: 'First Placeholder Blog',
    author: 'Author One',
    url: 'https://example.com/blog-1',
    likes: 4
  },
  {
    title: 'Second Placeholder Blog',
    author: 'Author Two',
    url: 'https://example.com/blog-2',
    likes: 2
  },
  {
    title: 'Third Placeholder Blog',
    author: 'Author Three',
    url: 'https://example.com/blog-3',
    likes: 15
  }
]

const blogsInDb = async () => {
  const blogs = await Blog.find({})
  return blogs.map(blog => blog.toJSON())
}

const nonExistingId = async () => {
  const blog = new Blog({
    title: 'willremovethissoon',
    url: 'https://example.com/temp',
  })
  await blog.save()
  await blog.deleteOne()

  return blog._id.toString()
}

module.exports = {
  Blog,
  initialBlogList,
  blogsInDb,
  nonExistingId,
}