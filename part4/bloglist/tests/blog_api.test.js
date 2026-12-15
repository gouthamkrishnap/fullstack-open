const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const supertest = require('supertest')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const Blog = require('../models/blog')
const User = require('../models/user')

const helper = require('./test_helper')

const app = require('../app')
const api = supertest(app)

let token = null

beforeEach(async () => {
  await Blog.deleteMany({})
  await User.deleteMany({})

  const passwordHash = await bcrypt.hash('secretpassword', 10)
  const user = new User({ username: 'testuser', name: 'Test User', passwordHash })
  const savedUser = await user.save()

  const blogsWithUser = helper.initialBlogList.map(blog => ({
    ...blog,
    user: savedUser._id,
  }))
  await Blog.insertMany(blogsWithUser)

  const loginResponse = await api
    .post('/api/login')
    .send({ username: 'testuser', password: 'secretpassword' })

  token = loginResponse.body.token
})

describe('when there are initially some blogs saved', () => {
  test('blogs are returned as json', async () => {
    await api
      .get('/api/blogs')
      .expect(200)
      .expect('Content-Type', /application\/json/)
  })

  test('all blogs are returned', async () => {
    const response = await api.get('/api/blogs')
    assert.deepStrictEqual(response.body.length, helper.initialBlogList.length)
  })

  test('unique identifier property of the blog posts is named id', async () => {
    const response = await api.get('/api/blogs')

    for (const blog of response.body) {
      assert(blog.id)
      assert.strictEqual(blog._id, undefined)
    }
  })
})

describe('addition of a new blog', () => {
  test('a valid blog can be added', async () => {
    const newBlog = {
      title: 'Fourth Placeholder Blog',
      author: 'Author Four',
      url: 'https://example.com/blog-4',
      likes: 7
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(newBlog)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    const updatedList = await helper.blogsInDb()
    assert.strictEqual(updatedList.length, helper.initialBlogList.length + 1)

    const titles = updatedList.map(blog => blog.title)
    assert(titles.includes('Fourth Placeholder Blog'))
  })

  test('likes property default to the value 0', async () => {
    const blogWithoutLikes = {
      title: 'Fourth Placeholder Blog',
      author: 'Author Four',
      url: 'https://example.com/blog-4',
    }

    const response = await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogWithoutLikes)
      .expect(201)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, 0)
  })

  test('blog without title or url is not added', async () => {
    const blogWithoutTitle = {
      author: 'Author Four',
      url: 'https://example.com/blog-4',
      likes: 4
    }

    const blogWithoutUrl = {
      title: 'Fourth Placeholder Blog',
      author: 'Author Four',
      likes: 4
    }

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogWithoutTitle)
      .expect(400)

    await api
      .post('/api/blogs')
      .set('Authorization', `Bearer ${token}`)
      .send(blogWithoutUrl)
      .expect(400)

    const finalDb = await helper.blogsInDb()

    assert.strictEqual(finalDb.length, helper.initialBlogList.length)
  })

  test('adding a blog fails with 401 if token is not provided', async () => {
    const newBlog = {
      title: 'Unauthorised blog',
      author: 'Anonymous',
      url: 'https://example.com/unauthorised',
      likes: 2,
    }

    await api
      .post('/api/blogs')
      .send(newBlog)
      .expect(401)

    const blogsAtEnd = await helper.blogsInDb()

    assert.strictEqual(blogsAtEnd.length, helper.initialBlogList.length)
  })
})

describe('viewing a specific blog', () => {
  test('succeeds with a valid id', async () => {
    const blogAtStart = await helper.blogsInDb()
    const blogToView = await Blog
      .findById(blogAtStart[0].id)
      .populate('user', { username: 1, name: 1 })

    const result = await api
      .get(`/api/blogs/${blogToView.id}`)
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.deepStrictEqual(result.body, blogToView.toJSON())
  })

  test('fails with statuscode 404 if blog does not exist', async () => {
    const nonExistingId = await helper.nonExistingId()

    await api
      .get(`/api/blogs/${nonExistingId}`)
      .expect(404)
  })

  test('fails with statuscode 400 if id is invalid', async () => {
    const invalidId = 'invalidid1'

    await api
      .get(`/api/blogs/${invalidId}`)
      .expect(400)
  })
})

describe('deletion of a blog', () => {
  test('succeeds with status code 204 if id is valid', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204)

    const blogsAtEnd = await helper.blogsInDb()

    assert.strictEqual(blogsAtEnd.length, helper.initialBlogList.length - 1)

    const ids = blogsAtEnd.map(blog => blog.id)
    assert(!ids.includes(blogToDelete.id))
  })
})

describe('updating a blog', () => {
  test('succeeds in updating likes with a valid id', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToUpdate = blogsAtStart[0]

    const updatedData = {
      ...blogToUpdate,
      likes: blogToUpdate.likes + 1,
    }

    const response = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send(updatedData)
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.strictEqual(response.body.likes, blogToUpdate.likes + 1)

    const blogsAtEnd = await helper.blogsInDb()
    const updatedInDb = blogsAtEnd.find(blog => blog.id === blogToUpdate.id)
    assert.strictEqual(updatedInDb.likes, blogToUpdate.likes + 1)
  })

  test('fails if blog does not exist', async () => {
    const nonExistingId = await helper.nonExistingId()

    await api
      .put(`/api/blogs/${nonExistingId}`)
      .send({ likes: 10 })
      .expect(404)
  })

  test('fails with 400 if id invalid', async () => {
    const invalidId = 'invalidid2'

    await api
      .put(`/api/blogs/${invalidId}`)
      .send({ likes: 10 })
      .expect(400)
  })
})

after(async () => {
  await mongoose.connection.close()
})