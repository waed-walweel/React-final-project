import { Box, CardActionArea, CircularProgress, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined'
import CheckroomIcon from '@mui/icons-material/Checkroom'
import HandymanOutlinedIcon from '@mui/icons-material/HandymanOutlined'
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'
import HeadphonesOutlinedIcon from '@mui/icons-material/HeadphonesOutlined'
import useT from '../../i18n/useT'

const icons = [SpaOutlinedIcon, CheckroomIcon, HandymanOutlinedIcon, FitnessCenterIcon, HeadphonesOutlinedIcon]
const pad = (n) => String(n).padStart(2, '0')

export default function DisciplinesSection({ query }) {
  const t = useT()
  const categories = query.data?.data ?? []

  return (
    <Box sx={{ bgcolor: 'action.hover', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'flex-end' }, gap: 2, mb: 5 }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>{t('hTaxonomy')}</Typography>
            <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800 }}>{t('hDisciplines')}</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 300 }}>{t('hDisciplinesText')}</Typography>
        </Box>

        {query.isLoading && <Box sx={{ textAlign: 'center' }}><CircularProgress color="inherit" /></Box>}
        {query.isError && <Typography color="error">{t('loadFailed')}</Typography>}

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(5, 1fr)' }, gap: 2 }}>
          {categories.slice(0, 5).map((category, index) => {
            const Icon = icons[index % icons.length]
            return (
              <Box key={category.id} sx={{ bgcolor: 'background.paper', borderRadius: 2, overflow: 'hidden' }}>
                <CardActionArea component={Link} to={`/products?category=${category.id}`} sx={{ p: 1.5 }}>
                  <Box sx={{ aspectRatio: '1 / 1', bgcolor: 'action.selected', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.5 }}>
                    <Icon sx={{ fontSize: 56 }} color="action" />
                  </Box>
                  <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>
                    {pad(index + 1)} /
                  </Typography>
                  <Typography fontWeight="bold" sx={{ fontSize: 18 }}>{category.name}</Typography>
                </CardActionArea>
              </Box>
            )
          })}
        </Box>
      </Container>
    </Box>
  )
}