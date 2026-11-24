import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Alert, Box, Button, Container, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import axios from 'axios'
import { loginSchema } from '../../validations/authSchema'
import useAuthStore from '../../store/useAuthStore'

export default function Login() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [serverError, setServerError] = useState(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
  })

  const onSubmit = async (formData) => {
    setServerError(null)
    try {
      const response = await axios.post(
        'https://knowledgeshop.runasp.net/api/auth/Account/Login',
        formData,
      )
      login(response.data.accessToken)
      navigate('/')
    } catch (error) {
      const status = error.response?.status
      const data = error.response?.data
      console.log('STATUS:', status)
      console.log('DATA:', JSON.stringify(data, null, 2))

      const message =
        data?.message ||
        (Array.isArray(data?.errors) ? data.errors.join(', ') : null) ||
        'Login failed. Please try again.'

      setServerError(`${status ?? 'No response'}: ${message}`)
    }
  }

  return (
    <main>
      <Container maxWidth="sm">
        <Box sx={{ bgcolor: 'background.paper', p: 4, borderRadius: 2, boxShadow: 3, mt: 8 }}>
          <Typography variant="h4" component="h1" sx={{ textAlign: 'center' }} gutterBottom>
            Welcome To MONO
          </Typography>

          {serverError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {serverError}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isSubmitting}
              sx={{ mt: 2, backgroundColor: '#000000', '&:hover': { backgroundColor: '#1c2024' } }}
            >
              {isSubmitting ? 'Loading...' : 'Login'}
            </Button>
          </Box>

          <Typography variant="body2" sx={{ textAlign: 'center', mt: 2 }}>
            Forgot your password? <Link to="/forgot-password">Click here</Link>
          </Typography>
          <Typography variant="body2" sx={{ textAlign: 'center', mt: 1 }}>
            Don't have an account? <Link to="/register">Register</Link>
          </Typography>
        </Box>
      </Container>
    </main>
  )
}