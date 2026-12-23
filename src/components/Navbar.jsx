import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AppBar, Badge, Box, Button, Container, Divider, Drawer, IconButton, InputBase,
  List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import TranslateIcon from '@mui/icons-material/Translate'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import useAuthStore from '../store/useAuthStore'
import useThemeStore from '../store/useThemeStore'
import useGuestCartStore from '../store/useGuestCartStore'
import { useLanguageStore } from '../store/useLanguageStore'
import useGetItemCart from '../hook/useGetItemCart'
import useT from '../i18n/useT'

function SearchBox({ sx }) {
  const t = useT()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = search.trim()
    if (value) navigate(`/products?search=${encodeURIComponent(value)}`)
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'text.primary', borderRadius: 5, px: 2, ...sx }}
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
  )
}

export default function Navbar() {
  const t = useT()
  const navigate = useNavigate()
  const rtl = useTheme().direction === 'rtl'
  const [open, setOpen] = useState(false)

  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const mode = useThemeStore((state) => state.mode)
  const toggleMode = useThemeStore((state) => state.toggleMode)
  const language = useLanguageStore((state) => state.language)
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage)
  const guestItems = useGuestCartStore((state) => state.items)
  const cart = useGetItemCart()

  const cartCount = token
    ? (cart.data?.items ?? []).reduce((sum, item) => sum + item.count, 0)
    : guestItems.reduce((sum, item) => sum + item.count, 0)

  const desktopLinks = [
    { key: 'home', to: '/' },
    { key: 'categories', to: '/categories' },
    { key: 'products', to: '/products' },
    { key: 'cart', to: '/cart' },
    ...(token ? [{ key: 'profile', to: '/profile' }] : []),
  ]

  // السلة بالشريط على الموبايل، فما بتتكرر بالدرج
  const drawerLinks = desktopLinks.filter((link) => link.key !== 'cart')

  const closeDrawer = () => setOpen(false)

  const handleLogout = () => {
    logout()
    closeDrawer()
    navigate('/login')
  }

  const themeIcon = mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{ bgcolor: 'background.paper', color: 'text.primary', borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', gap: 2, minHeight: { xs: 56, md: 64 } }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            fontWeight="bold"
            sx={{ color: 'inherit', textDecoration: 'none', letterSpacing: 2 }}
          >
            MONO
          </Typography>

          {/* كمبيوتر: السيرتش بالنص */}
          <SearchBox sx={{ display: { xs: 'none', md: 'flex' }, flexGrow: 1, maxWidth: 360 }} />

          {/* كمبيوتر: الروابط والأزرار */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {desktopLinks.map((link) => (
              <Button key={link.to} component={Link} to={link.to} color="inherit">
                {t(link.key)}
              </Button>
            ))}

            <IconButton onClick={toggleMode} color="inherit">{themeIcon}</IconButton>

            <Button onClick={toggleLanguage} color="inherit" startIcon={<TranslateIcon />}>
              {language === 'en' ? 'العربية' : 'English'}
            </Button>

            {token ? (
              <Button variant="contained" onClick={handleLogout}>{t('logout')}</Button>
            ) : (
              <Button variant="contained" component={Link} to="/login">{t('login')}</Button>
            )}
          </Box>

          {/* موبايل: السلة وزر المنيو */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
            <IconButton component={Link} to="/cart" color="inherit" aria-label={t('cart')}>
              <Badge badgeContent={cartCount} color="primary" max={99}>
                <ShoppingCartOutlinedIcon />
              </Badge>
            </IconButton>

            <IconButton color="inherit" onClick={() => setOpen(true)} aria-label="menu">
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* درج المنيو (موبايل بس) */}
      <Drawer
        anchor={rtl ? 'left' : 'right'}
        open={open}
        onClose={closeDrawer}
        sx={{ display: { md: 'none' } }}
      >
        <Box sx={{ width: 280, p: 2, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ letterSpacing: 2 }}>MONO</Typography>
            <IconButton onClick={closeDrawer} aria-label="close"><CloseIcon /></IconButton>
          </Box>

          <List disablePadding>
            {drawerLinks.map((link) => (
              <ListItemButton key={link.to} component={Link} to={link.to} onClick={closeDrawer} sx={{ borderRadius: 1 }}>
                <ListItemText primary={t(link.key)} />
              </ListItemButton>
            ))}
          </List>

          <Divider sx={{ my: 1.5 }} />

          <List disablePadding>
            <ListItemButton onClick={toggleMode} sx={{ borderRadius: 1 }}>
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>{themeIcon}</ListItemIcon>
              <ListItemText primary={mode === 'dark' ? t('lightMode') : t('darkMode')} />
            </ListItemButton>

            <ListItemButton onClick={toggleLanguage} sx={{ borderRadius: 1 }}>
              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}><TranslateIcon /></ListItemIcon>
              <ListItemText primary={language === 'en' ? 'العربية' : 'English'} />
            </ListItemButton>
          </List>

          <Box sx={{ mt: 'auto', pt: 2 }}>
            {token ? (
              <Button fullWidth variant="contained" onClick={handleLogout}>{t('logout')}</Button>
            ) : (
              <Button fullWidth variant="contained" component={Link} to="/login" onClick={closeDrawer}>
                {t('login')}
              </Button>
            )}
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  )
}
