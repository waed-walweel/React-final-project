import { Children, useRef } from 'react'
import { Box, Button, Container, IconButton, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { Link } from 'react-router-dom'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import useT from '../../i18n/useT'

export default function ScrollRow({ title, viewAllTo, itemWidth, children }) {
  const t = useT()
  const rtl = useTheme().direction === 'rtl'
  const scroller = useRef(null)

  const scrollBy = (direction) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: direction * (rtl ? -1 : 1) * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 3 }}>
        <Typography sx={{ fontSize: { xs: 22, md: 28 }, fontWeight: 800 }}>{title}</Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {viewAllTo && (
            <Button component={Link} to={viewAllTo} color="inherit" size="small">
              {t('viewAll')}
            </Button>
          )}
          <IconButton onClick={() => scrollBy(-1)} sx={{ bgcolor: 'action.hover', borderRadius: 1 }}>
            <ChevronLeftIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />
          </IconButton>
          <IconButton onClick={() => scrollBy(1)} sx={{ bgcolor: 'action.hover', borderRadius: 1 }}>
            <ChevronRightIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />
          </IconButton>
        </Box>
      </Box>

      <Box
        ref={scroller}
        sx={{
          display: 'flex', gap: 2, overflowX: 'auto', scrollSnapType: 'x mandatory', pb: 1,
          scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
        {Children.map(children, (child) => (
          <Box sx={{ flex: '0 0 auto', width: itemWidth, scrollSnapAlign: 'start' }}>{child}</Box>
        ))}
      </Box>
    </Container>
  )
}