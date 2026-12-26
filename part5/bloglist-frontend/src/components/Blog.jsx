import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Link,
} from '@mui/material'

const Blog = ({ blog, handleLike, handleRemoveBlog, user }) => {
  if (!blog) {
    return null
  }

  const canRemove = Boolean(user && blog.user?.username === user.username)

  return (
    <Card sx={{ mt: 2 }}>
      <CardContent>
        <Stack spacing={1.5}>
          <Typography component="h2" variant="h5">
            {blog.title}
          </Typography>

          <Typography variant="subtitle1" color="text.secondary">
            by {blog.author}
          </Typography>

          <Link href={blog.url} target="_blank" rel="noopener noreferrer">
            {blog.url}
          </Link>

          <Typography variant="body2" color="text.secondary">
            Added by {blog.user?.name}
          </Typography>

          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Typography variant="body1">
              likes {blog.likes}
            </Typography>
            {user && (
              <Button
                variant="outlined"
                onClick={() => handleLike(blog)}
              >
                like
              </Button>
            )}
            {canRemove && (
              <Button
                variant="outlined"
                color="error"
                onClick={() => handleRemoveBlog(blog)}
              >
                remove
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default Blog