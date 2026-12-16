import { Box, CardActionArea, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import ScrollRow from '../../components/ScrollRow/ScrollRow'
import useT from '../../i18n/useT'

export default function CategoriesRow({ categories = [] }) {
  const t = useT()
  if (categories.length === 0) return null

  return (
    <ScrollRow title={t('shopByCategory')} viewAllTo="/categories" itemWidth={{ xs: '42%', sm: '26%', md: 'calc(20% - 13px)' }}>
      {categories.map((category) => (
        <Box key={category.id} sx={{ bgcolor: 'background.paper', borderRadius: 2, border: 1, borderColor: 'divider', overflow: 'hidden', height: '100%' }}>
          <CardActionArea component={Link} to={`/products?category=${category.id}`} sx={{ p: 1.5 }}>
            <Box
              component="img"
              src={category.image}
              alt={category.name}
              loading="lazy"
              sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', borderRadius: 1.5, display: 'block', bgcolor: 'action.hover' }}
            />
            <Typography fontWeight="bold" noWrap sx={{ mt: 1.5 }}>{category.name}</Typography>
            <Typography variant="caption" color="text.secondary">
              {category.productsCount} {t('itemsCount')}
            </Typography>
          </CardActionArea>
        </Box>
      ))}
    </ScrollRow>
  )
}