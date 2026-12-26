import { Link } from 'react-router-dom'

const BlogList = ({ blogs }) => {
  return (
    <div>
      <h1>Blogs</h1>
      <ul>
        {blogs
          .toSorted((a, b) => b.likes - a.likes)
          .map(blog =>
            <li key={blog.id}>
              <Link to={`/blogs/${blog.id}`}>
                {blog.title} {blog.author}
              </Link>
            </li>
          )
        }
      </ul>
    </div>
  )
}

export default BlogList