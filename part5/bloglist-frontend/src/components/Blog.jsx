const Blog = ({ blog, handleLike, handleRemoveBlog, user }) => {
  if (!blog) {
    return null
  }

  const canRemove = Boolean(user && blog.user?.username === user.username)

  return (
    <div data-testid="blog">
      <h2>{blog.author}: {blog.title}</h2>
      <a href={blog.url}>{blog.url}</a>
      <div>
        <span>likes {blog.likes} </span>
        { user &&
          <button onClick={() => handleLike(blog)}>like</button>
        }
      </div>
      <p>Added by {blog.user?.name}</p>
      { canRemove &&
        <button onClick={() => handleRemoveBlog(blog)}>remove</button>
      }
    </div>
  )
}

export default Blog