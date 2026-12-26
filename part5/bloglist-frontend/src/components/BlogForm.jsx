import { useState } from 'react'
import { TextField, Button, Stack, Typography, Box } from '@mui/material'

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const addBlog = (event) => {
    event.preventDefault()

    createBlog({ title, author, url })

    setTitle('')
    setAuthor('')
    setUrl('')
  }

  return (
    <Box component="form" onSubmit={addBlog} sx={{ maxWidth: 400, my: 2 }}>
      <Typography component="h2" variant="h5" gutterBottom>
        Create new
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="title"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
          size="small"
        />
        <TextField
          label="author"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
          size="small"
        />
        <TextField
          label="url"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
          size="small"
        />
        <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          create
        </Button>
      </Stack>
    </Box>
  )
}

export default BlogForm