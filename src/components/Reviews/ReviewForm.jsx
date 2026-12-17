import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Box, Button, Rating, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { reviewSchema } from '../../validations/authSchema'
import useAuthStore from '../../store/useAuthStore'
import useAddReview from '../../hook/useAddReview'
import useT from '../../i18n/useT'
import useMyOrders, { getPurchasedIds } from '../../hook/useMyOrders'

export default function ReviewForm({ productId }) {
    const t = useT()
    const token = useAuthStore((state) => state.token)
    const { mutate, isPending } = useAddReview()
    const orders = useMyOrders()
    const [success, setSuccess] = useState(false)
    const [serverError, setServerError] = useState(null)

    const { register, handleSubmit, control, reset, formState: { errors } } = useForm({
        resolver: yupResolver(reviewSchema),
        defaultValues: { rating: 0, comment: '' },
    })

    if (!token) {
        return (
            <Box sx={{ bgcolor: 'action.hover', borderRadius: 2, p: 2.5, mb: 4 }}>
                <Typography component={Link} to="/login" sx={{ color: 'text.primary', fontWeight: 600 }}>
                    {t('loginToReview')}
                </Typography>
            </Box>
        ) 
        
    } 
      if (orders.isLoading) return null

    const ordersLoaded = !orders.isError
    const purchased = getPurchasedIds(orders.data).has(Number(productId))

    if (ordersLoaded && !purchased) {
        return (
            <Alert severity="info" sx={{ mb: 4 }}>
                {t('buyToReview')}
            </Alert>
        )
    }
  

    const onSubmit = (values) => {
        setSuccess(false)
        setServerError(null)
        mutate(
            { productId, rating: values.rating, comment: values.comment },
            {
                onSuccess: () => {
                    setSuccess(true)
                    reset()
                },
                onError: (error) => {
                    setServerError(error.response?.data?.message || t('reviewFailed'))
                },
            },
        )
    }

    return (
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ bgcolor: 'action.hover', borderRadius: 2, p: { xs: 2, md: 3 }, mb: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>{t('writeReview')}</Typography>

            {success && <Alert severity="success" sx={{ mb: 2 }}>{t('reviewThanks')}</Alert>}
            {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}

            <Typography variant="body2" color="text.secondary">{t('yourRating')}</Typography>
            <Controller
                name="rating"
                control={control}
                render={({ field }) => (
                    <Rating
                        value={Number(field.value)}
                        onChange={(_, value) => field.onChange(value ?? 0)}
                        size="large"
                    />
                )}
            />
            {errors.rating && (
                <Typography variant="caption" color="error" sx={{ display: 'block' }}>{t(errors.rating.message)}</Typography>
            )}

            <TextField
                label={t('yourComment')}
                multiline
                minRows={3}
                fullWidth
                margin="normal"
                {...register('comment')}
                error={!!errors.comment}
                helperText={errors.comment && t(errors.comment.message)}
            />

            <Button type="submit" variant="contained" disabled={isPending}>
                {isPending ? t('submitting') : t('submitReview')}
            </Button>
        </Box>
    )
}