import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button, Stack, Typography, Box } from '@mui/material'
import loginService from '../services/login'
import blogService from '../services/blogs'

const LoginForm = ({ setUser, notify }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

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
      navigate('/')
    }
    catch (error) {
      console.error('wrong credentials', error)
      notify('wrong username or password', 'error')
    }
  }

  return (
    <Box component="form" onSubmit={handleLogin} sx={{ maxWidth: 400, my: 2 }}>
      <Typography component="h2" variant="h5" gutterBottom>
        Log in to application
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="username"
          value={username}
          onChange={handleUsername}
          variant="standard"
        />
        <TextField
          label="password"
          type="password"
          value={password}
          onChange={handlePassword}
          variant="standard"
        />

        <Button type="submit" variant="contained" sx={{ alignSelf: 'flex-start' }}>
          login
        </Button>
      </Stack>
    </Box>
  )
}

export default LoginForm