import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Alert, Box, Button, Card, CardActionArea, CardContent, CardMedia, Chip,
  CircularProgress, Container, Pagination, Rating, Typography,
} from '@mui/material'
import useProducts from '../../hook/useProducts'
import useCategories from '../../hook/useCategories'
import useT from '../../i18n/useT'

const LIMIT = 8

export default function Products() {
  const t = useT()
  const [page, setPage] = useState(1)
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryId = searchParams.get('category')
  const search = (searchParams.get('search') ?? '').toLowerCase()

  // ارجع للصفحة الأولى لما يتغير التصنيف
  useEffect(() => {
    setPage(1)
  }, [categoryId])

  const { data, isLoading, isError } = useProducts({ page, limit: LIMIT, categoryId })
  const categories = useCategories({ limit: 50 })
  const categoryName = categories.data?.data?.find((c) => String(c.id) === categoryId)?.name

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress color="inherit" />
      </Box>
    )
  }

  if (isError) {
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="error">{t('loadFailed')}</Alert>
      </Container>
    )
  }

  const products = (data?.data ?? []).filter((p) => p.name.toLowerCase().includes(search))
  const pagesCount = Math.ceil((data?.totalCount ?? 0) / LIMIT)

  const clearCategory = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('category')
    setSearchParams(next)
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Typography variant="h4" sx={{ textAlign: 'center' }} gutterBottom>
        {categoryName ?? t('products')}
      </Typography>

      {categoryId && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', gap: 1, mt: 1 }}>
          <Chip label={`${t('filteringBy')}: ${categoryName ?? categoryId}`} onDelete={clearCategory} />
          <Button component={Link} to="/products" size="small" color="inherit">
            {t('allCategories')}
          </Button>
        </Box>
      )}

      {products.length === 0 ? (
        <Typography sx={{ textAlign: 'center', mt: 6 }}>{t('noProducts')}</Typography>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: { xs: 2, md: 3 },
            mt: 4,
          }}
        >
          {products.map((product) => (
            <Card key={product.id} variant="outlined" sx={{ borderRadius: 3 }}>
              <CardActionArea component={Link} to={`/products/${product.id}`}>
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.name}
                  sx={{ height: 200, objectFit: 'contain', p: 1 }}
                />
                <CardContent>
                  <Rating value={product.rate ?? 0} readOnly size="small" />
                  <Typography variant="subtitle1" noWrap>
                    {product.name}
                  </Typography>
                  <Typography variant="h6" fontWeight="bold">
                    ${product.price}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      )}

      {pagesCount > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination count={pagesCount} page={page} onChange={(_, value) => setPage(value)} />
        </Box>
      )}
    </Container>
  )
}