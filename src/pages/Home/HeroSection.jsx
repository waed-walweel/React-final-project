import { Box, Button, Container, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { Link } from 'react-router-dom'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CenterFocusStrongOutlinedIcon from '@mui/icons-material/CenterFocusStrongOutlined'
import useT from '../../i18n/useT'

const stats = [
  { value: '500+', label: 'hStat1' },
  { value: '100%', label: 'hStat2' },
  { value: '24h', label: 'hStat3' },
]

export default function HeroSection({ featured }) {
  const t = useT()
  const rtl = useTheme().direction === 'rtl'

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 5, md: 10 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
        <Box>
          <Box
            sx={{
              display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'action.hover',
              px: 1.5, py: 0.5, borderRadius: 5, mb: 3, fontSize: 11, fontWeight: 700, letterSpacing: 1,
            }}
          >
            <Box sx={{ width: 6, height: 6, bgcolor: 'text.primary', borderRadius: '50%' }} />
            {t('hEdition')}
          </Box>

          <Typography component="h1" sx={{ fontSize: { xs: 40, sm: 52, md: 64 }, fontWeight: 800, lineHeight: 1.05 }}>
            {t('hTitle1')}
            <br />
            {t('hTitle2')}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 3, maxWidth: 520, fontSize: { xs: 15, md: 17 } }}>
            {t('hText')}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, mt: 4 }}>
            <Button component={Link} to="/products" variant="contained" size="large"
              endIcon={<ArrowForwardIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />} sx={{ px: 3 }}>
              {t('hShopNow')}
            </Button>
            <Button component={Link} to="/categories" color="inherit" size="large">
              {t('hExplore')}
            </Button>
          </Box>

          <Box sx={{ bgcolor: 'action.hover', borderRadius: 2, p: 3, mt: 5, display: 'flex', justifyContent: 'space-between', gap: 2, maxWidth: 440 }}>
            {stats.map((s) => (
              <Box key={s.label}>
                <Typography sx={{ fontSize: { xs: 20, md: 24 }, fontWeight: 700 }}>{s.value}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, textTransform: 'uppercase' }}>
                  {t(s.label)}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', aspectRatio: { xs: '4 / 3', md: '1 / 1.1' }, bgcolor: 'action.hover', boxShadow: 6 }}>
          {featured?.image && (
            <Box
              component="img"
              src={featured.image}
              alt={featured.name}
              sx={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' }}
            />
          )}
          <Box
            sx={{
              position: 'absolute', insetInline: 16, bottom: 16, bgcolor: 'background.paper',
              borderRadius: 1.5, p: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, display: 'block' }}>
                {t('hFeatured')}
              </Typography>
              <Typography variant="body2" fontWeight="bold" noWrap>{featured?.name ?? 'MONO Object System 01'}</Typography>
            </Box>
            <CenterFocusStrongOutlinedIcon />
          </Box>
        </Box>
      </Box>
    </Container>
  )
}