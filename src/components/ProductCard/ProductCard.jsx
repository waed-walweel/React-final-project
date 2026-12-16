import { useState } from 'react'
import { Box, Button, CardActionArea, Chip, IconButton, Rating, Typography } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import useAuthStore from '../../store/useAuthStore'
import useGuestCartStore from '../../store/useGuestCartStore'
import useAddToCart from '../../hook/useAddToCart'
import useT from '../../i18n/useT'

export default function ProductCard({ product }) {
  const t = useT()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const addGuestItem = useGuestCartStore((state) => state.addItem)
  const { mutate: addToCart, isPending } = useAddToCart()
  const [liked, setLiked] = useState(false)

  const hasDiscount = product.discount > 0
  const finalPrice = product.finalPrice ?? product.price

  const handleAdd = () => {
    if (!token) {
      addGuestItem({ ...product, price: finalPrice })
      navigate('/cart')
      return
    }
    addToCart(product.id, { onSuccess: () => navigate('/cart') })
  }

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, overflow: 'hidden', border: 1, borderColor: 'divider', height: '100%' }}>
      <Box sx={{ position: 'relative' }}>
        <CardActionArea component={Link} to={`/products/${product.id}`}>
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            loading="lazy"
            sx={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block', bgcolor: 'action.hover' }}
          />
        </CardActionArea>

        {hasDiscount && (
          <Chip
            label={`-${Math.round(product.discount)}%`}
            size="small"
            sx={{ position: 'absolute', top: 10, insetInlineStart: 10, bgcolor: 'text.primary', color: 'background.default', fontWeight: 700 }}
          />
        )}

        <IconButton
          size="small"
          onClick={() => setLiked(!liked)}
          sx={{ position: 'absolute', top: 10, insetInlineEnd: 10, bgcolor: 'background.paper', '&:hover': { bgcolor: 'background.paper' } }}
        >
          {liked ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
        </IconButton>
      </Box>

      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Rating value={product.rate ?? 0} readOnly size="small" precision={0.5} />
          {product.reviewsCount > 0 && (
            <Typography variant="caption" color="text.secondary">({product.reviewsCount})</Typography>
          )}
        </Box>

        <Typography fontWeight="bold" noWrap sx={{ fontSize: 16, mt: 0.5 }}>{product.name}</Typography>

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, my: 1.2 }}>
          <Typography sx={{ fontSize: 20, fontWeight: 700 }}>${finalPrice}</Typography>
          {hasDiscount && (
            <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
              ${product.price}
            </Typography>
          )}
        </Box>

        <Button fullWidth color="inherit" onClick={handleAdd} disabled={isPending} startIcon={<AddShoppingCartIcon />} sx={{ bgcolor: 'action.hover' }}>
          {isPending ? t('hAdding') : t('hAddToCart')}
        </Button>
      </Box>
    </Box>
  )
}