import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import BlogForm from './components/BlogForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const notify = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }

  useEffect(() => {
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedInUser')

    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const createBlogRef = useRef() 

  const handleUsername = (event) => {
    setUsername(event.target.value)
  }

  const handlePassword = (event) => {
    setPassword(event.target.value)
  }

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem('loggedInUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
    }
    catch (error) {
      console.error('wrong credentials', error)
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedInUser')
    setUser(null)
  }

  const loginForm = () => (
    <>
      <h2>log in to application</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>
            username
            <input 
              type="text"
              value={username}
              onChange={handleUsername}
            />
          </label>
        </div>
        <div>
          <label>
            password
            <input 
              type="password"
              value={password}
              onChange={handlePassword}
            />
          </label>
        </div>
        <button type="submit">login</button>
      </form>
    </>
  )

  const blogList = () => (
    <div>
      {blogs
        .toSorted((a, b) => b.likes - a.likes)
        .map(blog =>
          <Blog
            key={blog.id}
            blog={blog} 
            handleLike={handleLike} 
            handleRemoveBlog={handleRemoveBlog}
            canRemove={blog.user.username === user.username}
          />
        )
      }
    </div>
  )

  const handleCreateBlog = async (newBlog) => {
    try {
      const returnedBlog = await blogService.create(newBlog)
      setBlogs(blogs.concat(returnedBlog))
      createBlogRef.current.toggleVisibility()
      notify(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`)
    }
    catch (error) {
      console.error('failed to create blog', error)
      notify('failed to create blog', 'error')
    }
  }

  const handleRemoveBlog = async (blog) => {
    const confirmation = confirm(`Remove blog ${blog.title} by ${blog.author}`)
    
    if (confirmation) {
      try {
        await blogService.remove(blog.id)
        setBlogs(blogs.filter(b => b.id !== blog.id))
        notify(`removed ${blog.title}`)
      }
      catch {
        notify(`failed to delete ${blog.title}`, 'error')
      }
    }
  }

  const handleLike = async (blog) => {
    const updatedBlog = {
      user: blog.user.id,
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes+1
    }
    try {
      const returnedBlog = await blogService.update(blog.id, updatedBlog)
      setBlogs(blogs.map(b => b.id === blog.id ? returnedBlog : b))
    }
    catch {
      notify('failed to update likes', 'error')
    }
  }

  return (
    <div>
      <Notification notification={notification} />

      {user === null ? (
        loginForm()
      ) : (
        <>
          <h2>blogs</h2>
          <p>{user.name} logged in</p>
          <button type="button" onClick={handleLogout}>logout</button>
          <Togglable buttonLabel='new blog' ref={createBlogRef}>
            <BlogForm createBlog={handleCreateBlog}/>
          </Togglable>
          { blogList() }
        </>
      )}
    </div>
  )
}

export default App