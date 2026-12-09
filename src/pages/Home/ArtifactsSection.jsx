import { useRef, useState } from 'react'
import { Box, Button, CardActionArea, CircularProgress, Container, IconButton, Rating, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { Link, useNavigate } from 'react-router-dom'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import useAuthStore from '../../store/useAuthStore'
import useGuestCartStore from '../../store/useGuestCartStore'
import useAddToCart from '../../hook/useAddToCart'
import useT from '../../i18n/useT'

function ProductCard({ product }) {
  const t = useT()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const addGuestItem = useGuestCartStore((state) => state.addItem)
  const { mutate: addToCart, isPending } = useAddToCart()
  const [liked, setLiked] = useState(false)

  const handleAdd = () => {
    if (!token) {
      addGuestItem(product)
      navigate('/cart')
      return
    }
    addToCart(product.id, { onSuccess: () => navigate('/cart') })
  }

  return (
    <Box sx={{ flex: '0 0 auto', width: { xs: '72%', sm: '44%', md: 'calc(25% - 15px)' }, scrollSnapAlign: 'start', bgcolor: 'background.paper', borderRadius: 2, overflow: 'hidden', border: 1, borderColor: 'divider' }}>
      <Box sx={{ position: 'relative' }}>
        <CardActionArea component={Link} to={`/products/${product.id}`}>
          <Box component="img" src={product.image} alt={product.name}
            sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block', bgcolor: 'action.hover' }} />
        </CardActionArea>
        <IconButton
          size="small"
          onClick={() => setLiked(!liked)}
          sx={{ position: 'absolute', top: 10, insetInlineEnd: 10, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}
        >
          {liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </Box>

      <Box sx={{ p: 2 }}>
        <Rating value={product.rate ?? 0} readOnly size="small" />
        <Typography fontWeight="bold" noWrap sx={{ fontSize: 17, mt: 0.5 }}>{product.name}</Typography>
        <Typography sx={{ fontSize: 22, fontWeight: 700, my: 1.5 }}>${product.price}</Typography>
        <Button
          fullWidth
          color="inherit"
          onClick={handleAdd}
          disabled={isPending}
          startIcon={<AddShoppingCartIcon />}
          sx={{ bgcolor: 'action.hover' }}
        >
          {isPending ? t('hAdding') : t('hAddToCart')}
        </Button>
      </Box>
    </Box>
  )
}

export default function ArtifactsSection({ query }) {
  const t = useT()
  const rtl = useTheme().direction === 'rtl'
  const scroller = useRef(null)
  const products = query.data?.data ?? []

  const scrollBy = (direction) => {
    const el = scroller.current
    if (!el) return
    const sign = rtl ? -1 : 1
    el.scrollBy({ left: direction * sign * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Box sx={{ width: 6, height: 6, bgcolor: 'text.primary' }} /> {t('hCurated')}
          </Typography>
          <Typography sx={{ fontSize: { xs: 28, md: 36 }, fontWeight: 800 }}>{t('hArtifacts')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton onClick={() => scrollBy(-1)} sx={{ bgcolor: 'action.hover', borderRadius: 1 }}>
            <ChevronLeftIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />
          </IconButton>
          <IconButton onClick={() => scrollBy(1)} sx={{ bgcolor: 'action.hover', borderRadius: 1 }}>
            <ChevronRightIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />
          </IconButton>
        </Box>
      </Box>

      {query.isLoading && <Box sx={{ textAlign: 'center' }}><CircularProgress color="inherit" /></Box>}
      {query.isError && <Typography color="error">{t('loadFailed')}</Typography>}

      <Box
        ref={scroller}
        sx={{ display: 'flex', gap: 2.5, overflowX: 'auto', scrollSnapType: 'x mandatory', pb: 1, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Box>
    </Container>
  )
}