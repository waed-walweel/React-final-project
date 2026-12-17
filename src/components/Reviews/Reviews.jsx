import { Box, Divider, Rating, Typography } from '@mui/material'
import { useLanguageStore } from '../../store/useLanguageStore'
import useT from '../../i18n/useT'
import ReviewForm from './ReviewForm'

export default function Reviews({ reviews = [], productId }) {
  const t = useT()
  const language = useLanguageStore((state) => state.language)
  const locale = language === 'ar' ? 'ar' : 'en-US'

  return (
    <Box sx={{ mt: 4 }}>
      <Divider sx={{ mb: 4 }} />

      <Typography variant="h5" gutterBottom>
        {t('reviews')} ({reviews.length})
      </Typography>

      <ReviewForm productId={productId} />

      {reviews.length === 0 && <Typography color="text.secondary">{t('noReviews')}</Typography>}

      {reviews.map((review, index) => (
        <Box key={index} sx={{ mb: 3 }}>
          <Typography fontWeight="bold">{review.userName}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Rating value={review.rating ?? 0} readOnly size="small" />
            {review.createdAt && (
              <Typography variant="caption" color="text.secondary">
                {new Date(review.createdAt).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })}
              </Typography>
            )}
          </Box>
          <Typography color="text.secondary">{review.comment}</Typography>
        </Box>
      ))}
    </Box>
  )
}