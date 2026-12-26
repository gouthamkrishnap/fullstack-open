import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate, useMatch } from 'react-router-dom'
import { Container } from '@mui/material'
import blogService from './services/blogs'
import Notification from './components/Notification'
import BlogForm from './components/BlogForm'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import LoginForm from './components/LoginForm'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [notification, setNotification] = useState(null)

  const navigate = useNavigate()

  const match = useMatch('/blogs/:id')
  const blog = match
    ? blogs.find(b => b.id === match.params.id)
    : null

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

  const handleLogout = () => {
    window.localStorage.removeItem('loggedInUser')
    blogService.setToken(null)
    setUser(null)
    navigate('/')
  }

  const handleCreateBlog = async (newBlog) => {
    try {
      const returnedBlog = await blogService.create(newBlog)
      setBlogs(blogs.concat(returnedBlog))
      notify(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`)
      navigate('/')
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
        navigate('/')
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

  const padding = { paddingRight: 5 }

  return (
    <Container>
      <div>
        <Link style={padding} to={'/'}>blogs</Link>
        { user ? (
          <>
            <Link style={padding} to={'/create'}>new blog</Link>
            <span style={padding}>{user.name} logged in</span>
            <button type="button" onClick={handleLogout}>logout</button>
          </>
        ) : (
          <Link style={padding} to={'/login'}>login</Link>
        )}
      </div>

      <Notification notification={notification} />

      <Routes>
        <Route path='/' element={
          <BlogList blogs={blogs}/>
        }/>
        <Route path='/login' element={
          <LoginForm setUser={setUser} notify={notify}/>
        }/>
        <Route path='/blogs/:id' element={
          <Blog
            blog={blog}
            handleLike={handleLike}
            handleRemoveBlog={handleRemoveBlog}
            user={user}
          />
        }/>
        <Route path='/create' element={
          <BlogForm createBlog={handleCreateBlog}/>
        }/>
      </Routes>
    </Container>
  )
}

export default App