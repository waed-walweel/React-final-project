import { Alert, Box, Button, CircularProgress, Container, Rating, Typography } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { useTheme } from '@mui/material/styles'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useProductDetails from '../../hook/useProductDetails'
import useAddToCart from '../../hook/useAddToCart'
import useAuthStore from '../../store/useAuthStore'
import useGuestCartStore from '../../store/useGuestCartStore'
import Reviews from '../../components/Reviews/Reviews'
import useT from '../../i18n/useT'

export default function ProductDetails() {
  const t = useT()
  const theme = useTheme()
  const { id } = useParams()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const addGuestItem = useGuestCartStore((state) => state.addItem)
  const { data: product, isLoading, isError } = useProductDetails(id)
  const { mutate: addToCart, isPending, isError: addError } = useAddToCart()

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
  if (!product) {
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="warning">{t('notFound')}</Alert>
      </Container>
    )
  }

  const reviews = product.reviews ?? []

  const handleAddToCart = () => {
    if (!token) {
      addGuestItem(product)
      navigate('/cart')
      return
    }
    addToCart(product.id, { onSuccess: () => navigate('/cart') })
  }

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Button
        component={Link}
        to="/products"
        color="inherit"
        startIcon={<ArrowBackIcon sx={{ transform: theme.direction === 'rtl' ? 'scaleX(-1)' : 'none' }} />}
        sx={{ mb: 3 }}
      >
        {t('backToProducts')}
      </Button>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 6 }}>
        <Box
          component="img"
          src={product.image}
          alt={product.name}
          sx={{ width: '100%', maxHeight: 450, objectFit: 'contain', border: 1, borderColor: 'divider', borderRadius: 3, p: 2 }}
        />

        <Box>
          <Typography variant="h4" gutterBottom>{product.name}</Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Rating value={product.rate ?? 0} readOnly />
            <Typography variant="body2" color="text.secondary">
              ({reviews.length} {t('reviewsCount')})
            </Typography>
          </Box>

          <Typography variant="h5" sx={{ mb: 1 }}>${product.price}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {t('inStock')}: {product.quantity}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4, whiteSpace: 'pre-line' }}>
            {product.description}
          </Typography>

          <Button variant="contained" size="large" onClick={handleAddToCart} disabled={isPending} sx={{ px: 5 }}>
            {isPending ? t('adding') : t('addToCart')}
          </Button>

          {addError && <Alert severity="error" sx={{ mt: 2 }}>{t('addFailed')}</Alert>}
        </Box>
      </Box>

      <Reviews reviews={reviews} productId={product.id} />
    </Container>
  )
}
  
    
 
