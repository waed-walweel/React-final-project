import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppBar, Box, Button, Container, IconButton, InputBase, Toolbar, Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import TranslateIcon from '@mui/icons-material/Translate'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import useAuthStore from '../store/useAuthStore'
import useThemeStore from '../store/useThemeStore'
import { useLanguageStore } from '../store/useLanguageStore'
import useT from '../i18n/useT'

const links = [
  { key: 'home', to: '/' },
  { key: 'categories', to: '/categories' },
  { key: 'products', to: '/products' },
  { key: 'cart', to: '/cart' },
] 



export default function Navbar() {
  const t = useT()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout) 
  const navLinks = token ? [...links, { key: 'profile', to: '/profile' }] : links
  const mode = useThemeStore((state) => state.mode)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const language = useLanguageStore((state) => state.language)
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)

  const handleSearch = (e) => {
    e.preventDefault()
    const value = search.trim()
    if (value) navigate(`/products?search=${encodeURIComponent(value)}`)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            fontWeight="bold"
            sx={{ color: 'inherit', textDecoration: 'none', letterSpacing: 2 }}
          >
            MONO
          </Typography>

          <Box
            component="form"
            onSubmit={handleSearch}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              flexGrow: 1,
              maxWidth: 360,
              border: 1,
              borderColor: 'text.primary',
              borderRadius: 5,
              px: 2,
            }}
          >
            <InputBase
              placeholder={t('searchPlaceholder')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ flexGrow: 1 }}
            />
            <IconButton type="submit" size="small" color="inherit">
              <SearchIcon />
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {navLinks.map((link) => (
              <Button key={link.to} component={Link} to={link.to} color="inherit">
                {t(link.key)}
              </Button>
            ))}

            <IconButton onClick={toggleMode} color="inherit">
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>

            <Button onClick={toggleLanguage} color="inherit" startIcon={<TranslateIcon />}>
              {language === 'en' ? 'العربية' : 'English'}
            </Button>

            {token ? (
              <Button variant="contained" onClick={handleLogout}>{t('logout')}</Button>
            ) : (
              <Button variant="contained" component={Link} to="/login">{t('login')}</Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
