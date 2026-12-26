import Blog from './Blog'

const BlogList = ({ blogs, user, handleLike, handleRemoveBlog }) => {
  return (
    <div>
      <h1>Blogs</h1>
      {blogs
        .toSorted((a, b) => b.likes - a.likes)
        .map(blog =>
          <Blog
            key={blog.id}
            blog={blog}
            handleLike={handleLike}
            handleRemoveBlog={handleRemoveBlog}
            canRemove={Boolean(user && blog.user?.username === user.username)}
          />
        )
      }
    </div>
  )
}

export default BlogList