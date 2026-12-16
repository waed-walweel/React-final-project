import { useEffect, useState } from 'react'
import { Box, Button, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import useT from '../../i18n/useT'

const getLink = (banner) => {
  if (banner.linkType === 'Category') return `/products?category=${banner.linkValue}`
  if (banner.linkType === 'Product') return `/products/${banner.linkValue}` 
  return '/products'
}

export default function BannerSlider({ banners = [] }) {
  const t = useT()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (banners.length < 2) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % banners.length), 5000)
    return () => clearInterval(id)
  }, [banners.length])

  if (banners.length === 0) return null

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 4 } }}>
      <Box sx={{ position: 'relative', borderRadius: 3, overflow: 'hidden', aspectRatio: { xs: '4 / 3', sm: '16 / 7' }, bgcolor: 'action.hover' }}>
        {banners.map((banner, i) => (
          <Box
            key={banner.id}
            sx={{
              position: 'absolute', inset: 0, opacity: i === index ? 1 : 0,
              transition: 'opacity 0.6s ease', pointerEvents: i === index ? 'auto' : 'none',
            }}
          >
            <Box component="img" src={banner.image} alt={banner.title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75), rgba(0,0,0,0.05) 65%)' }} />

            <Box sx={{ position: 'absolute', insetInline: { xs: 20, md: 48 }, bottom: { xs: 36, md: 56 }, color: '#fff', maxWidth: 520 }}>
              <Typography sx={{ fontSize: { xs: 22, md: 40 }, fontWeight: 800, lineHeight: 1.15 }}>{banner.title}</Typography>
              <Typography sx={{ mt: 0.5, mb: 2, opacity: 0.9, fontSize: { xs: 13, md: 17 } }}>{banner.subtitle}</Typography>
              <Button
                component={Link}
                to={getLink(banner)}
                variant="contained"
                sx={{ bgcolor: '#fff', color: '#000', '&:hover': { bgcolor: '#e6e6e6' } }}
              >
                {t('learnMore')}
              </Button>
            </Box>
          </Box>
        ))}

        <Box sx={{ position: 'absolute', bottom: 12, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 1 }}>
          {banners.map((banner, i) => (
            <Box
              key={banner.id}
              onClick={() => setIndex(i)}
              sx={{
                width: i === index ? 22 : 8, height: 8, borderRadius: 4, cursor: 'pointer',
                bgcolor: i === index ? '#fff' : 'rgba(255,255,255,0.5)', transition: 'all 0.3s',
              }}
            />
          ))}
        </Box>
      </Box>
    </Container>
  )
}