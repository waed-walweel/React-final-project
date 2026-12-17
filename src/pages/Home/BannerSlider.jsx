import { useEffect, useState } from 'react'
import { Box, Button, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import useT from '../../i18n/useT'

const getLink = (banner) => {
  if (banner.linkType === 'Category') return `/products?category=${banner.linkValue}`
  if (banner.linkType === 'Product') return `/products/${banner.linkValue}`
  return '/products'
}

export default function BannerSlider({ banners = [], sections = [] }) {
  const t = useT()
  const [index, setIndex] = useState(0)

  const text = (key, fallback) => {
    const value = t(key)
    return value === key ? fallback : value
  }

  
  const productImage = (banner) => {
    if (banner.linkType !== 'Category') return null
    const section = sections.find((s) => String(s.categoryId) === String(banner.linkValue))
    return section?.products?.[0]?.image ?? null
  }

  useEffect(() => {
    if (banners.length < 2) return undefined
    const id = setInterval(() => setIndex((i) => (i + 1) % banners.length), 5000)
    return () => clearInterval(id)
  }, [banners.length])

  if (banners.length === 0) return null

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 2, md: 4 } }}>
      <Box
        sx={{
          position: 'relative',
          height: { xs: 400, sm: 340, md: 380 },
          borderRadius: 3,
          overflow: 'hidden',
          bgcolor: 'action.hover',
        }}
      >
        {banners.map((banner, i) => {
          const image = productImage(banner)

          return (
            <Box
              key={banner.id}
              sx={{
                position: 'absolute',
                inset: 0,
                opacity: i === index ? 1 : 0,
                transition: 'opacity 0.6s ease',
                pointerEvents: i === index ? 'auto' : 'none',
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: image ? '1.2fr 1fr' : '1fr' },
                alignItems: 'center',
                gap: { xs: 1, md: 4 },
                px: { xs: 3, md: 7 },
                py: { xs: 3, md: 4 },
              }}
            >
              <Box sx={{ order: { xs: 2, md: 1 } }}>
                <Typography sx={{ fontSize: { xs: 24, md: 42 }, fontWeight: 800, lineHeight: 1.15 }}>
                  {text(`banner${banner.id}Title`, banner.title)}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1, mb: 3, fontSize: { xs: 14, md: 18 } }}>
                  {text(`banner${banner.id}Subtitle`, banner.subtitle)}
                </Typography>
                <Button component={Link} to={getLink(banner)} variant="contained" size="large" sx={{ px: 4 }}>
                  {t('learnMore')}
                </Button>
              </Box>

              {image && (
                <Box sx={{ order: { xs: 1, md: 2 }, height: { xs: 150, md: '100%' }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Box
                    component="img"
                    src={image}
                    alt=""
                    sx={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                  />
                </Box>
              )}
            </Box>
          )
        })}

        <Box sx={{ position: 'absolute', bottom: 12, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 1 }}>
          {banners.map((banner, i) => (
            <Box
              key={banner.id}
              onClick={() => setIndex(i)}
              sx={{
                width: i === index ? 22 : 8,
                height: 8,
                borderRadius: 4,
                cursor: 'pointer',
                bgcolor: 'text.primary',
                opacity: i === index ? 1 : 0.3,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </Box>
      </Box>
    </Container>
  )
}