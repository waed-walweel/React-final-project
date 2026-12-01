import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import InputBase from '@mui/material/InputBase'
import SearchIcon from '@mui/icons-material/Search'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import useAuthStore from '../store/useAuthStore'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import useThemeStore from '../store/useThemeStore'
import { useLanguageStore } from '../store/useLanguageStore' 
import TranslateIcon from '@mui/icons-material/Translate'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Categories', to: '/categories' },
  { label: 'Products', to: '/products' },
  { label: 'Cart', to: '/cart' },
]

const blackButton = {
  bgcolor: 'text.primary',
  color: 'background.default',
  '&:hover': { bgcolor: 'text.secondary' },
}

export default function Navbar() {
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)

  const handleSearch = (e) => {
    e.preventDefault()
    const value = search.trim()
    if (value) {
      navigate(`/products?search=${encodeURIComponent(value)}`)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }
  const mode = useThemeStore((state) => state.mode)
  const toggleMode = useThemeStore((state) => state.toggleMode)

  const language = useLanguageStore((state) => state.language)
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            fontWeight="bold"
            sx={{ color: 'inherit', textDecoration: 'none', letterSpacing: 2 }}
          >
            MONO
          </Typography>
          <Button onClick={toggleLanguage} color="inherit" startIcon={<TranslateIcon />}>
            {language === 'en' ? 'العربية' : 'English'}
          </Button>

          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: 1,
              borderColor: 'text.primary',
              borderRadius: 5,
              px: 2,
            }}
          >
            <InputBase
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ flexGrow: 1 }}
            />
            <IconButton type="submit" size="small">
              <SearchIcon />
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', gap: 1 }}>
            {links.map((link) => (
              <Button key={link.to} component={Link} to={link.to} color="inherit">
                {link.label}
              </Button>
            ))}
            <IconButton onClick={toggleMode} color="inherit" aria-label="toggle dark mode">
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            {token ? (
              <Button variant="contained" onClick={handleLogout} sx={blackButton}>
                Logout
              </Button>
            ) : (
              <Button component={Link} to="/login" variant="contained" sx={blackButton}>
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

