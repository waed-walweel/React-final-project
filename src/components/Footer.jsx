import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Container, IconButton, InputBase, Link, Typography } from '@mui/material'
import LanguageIcon from '@mui/icons-material/Language'
import RssFeedIcon from '@mui/icons-material/RssFeed'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import useT from '../i18n/useT'

const columns = [
  { title: 'footerShop', links: [['allProducts', '/products'], ['categories', '/categories'], ['newReleases', '/products'], ['editorialArchive', '/products']] },
  { title: 'footerSupport', links: [['orderTracking', '/cart'], ['returnsCare', '/'], ['shippingInquiries', '/'], ['contactBureau', '/']] },
  { title: 'footerCompany', links: [['designEthos', '/'], ['ateliers', '/'], ['sustainability', '/'], ['careers', '/']] },
  { title: 'footerLegal', links: [['privacyPolicy', '/'], ['terms', '/'], ['cookieSettings', '/'], ['accessibility', '/']] },
]

export default function Footer() {
  const t = useT()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.trim()) setEmail('')
  }

  return (
    <Box component="footer" sx={{ bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider', mt: 8 }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.5fr repeat(4, 1fr)' }, gap: 4 }}>
          <Box>
            <Typography variant="h6" fontWeight="bold" sx={{ letterSpacing: 2, mb: 1 }}>MONO</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{t('footerDesc')}</Typography>

            <Box component="form" onSubmit={handleSubscribe} sx={{ display: 'flex' }}>
              <InputBase
                type="email"
                placeholder={t('enterEmail')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ flexGrow: 1, border: 1, borderColor: 'divider', px: 1.5, fontSize: 14 }}
              />
              <Button type="submit" variant="contained" sx={{ borderRadius: 0 }}>{t('subscribe')}</Button>
            </Box>
          </Box>

          {columns.map((col) => (
            <Box key={col.title}>
              <Typography variant="caption" fontWeight="bold" sx={{ letterSpacing: 1 }}>{t(col.title)}</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 2 }}>
                {col.links.map(([key, to]) => (
                  <Link key={key} component={RouterLink} to={to} underline="hover" color="text.secondary" variant="body2">
                    {t(key)}
                  </Link>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mt: 6 }}>
          <Typography variant="caption" color="text.secondary">{t('copyright')}</Typography>
          <Box>
            <IconButton size="small" color="inherit"><LanguageIcon fontSize="small" /></IconButton>
            <IconButton size="small" color="inherit"><RssFeedIcon fontSize="small" /></IconButton>
            <IconButton size="small" color="inherit"><EmailOutlinedIcon fontSize="small" /></IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

