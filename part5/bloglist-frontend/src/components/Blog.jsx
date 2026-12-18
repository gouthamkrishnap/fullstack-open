import { useState } from 'react'

const Blog = ({ blog, handleLike }) => {
  const [view, setView] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const toggleView = () => {
    setView(!view)
  }

  const showDetails = () => {
    return (
      <>
        <p>{blog.url}</p>
        <div>
          likes {blog.likes}
          <button onClick={() => handleLike(blog)}>like</button>
        </div>
        <p>{blog.user?.name}</p>
      </>
    )
  }

  const handleView = () => {
    if (!view) {
      return (
        <button onClick={toggleView}>view</button>
      )
    }
    else {
      return (
        <>
          <button onClick={toggleView}>hide</button>
          {showDetails()}
        </>
      )
    }
  }

  return (
    <div style={blogStyle}>
      {blog.title} {blog.author}
      {handleView()}
    </div>  
  )
}

export default Blog