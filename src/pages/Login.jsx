
import { Button, TextField, Paper, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    localStorage.setItem('isAuth', 'true')
    navigate('/')
  }

  return (
    <Stack height="100vh" alignItems="center" justifyContent="center">
      <Paper sx={{ p: 4, width: 320 }}>
        <Stack spacing={2}>
          <Typography variant="h6">Login</Typography>
          <TextField label="Username" fullWidth />
          <TextField label="Password" type="password" fullWidth />
          <Button variant="contained" onClick={handleLogin}>
            Login
          </Button>
        </Stack>
      </Paper>
    </Stack>
  )
}
