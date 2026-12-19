import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Alert, Box, Button, CircularProgress, Container, Divider, FormControlLabel,
  Radio, RadioGroup, TextField, Typography,
} from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined'
import { checkoutSchema } from '../../validations/authSchema'
import useAuthStore from '../../store/useAuthStore'
import useGetItemCart from '../../hook/useGetItemCart'
import useCheckout from '../../hook/useCheckout'
import useT from '../../i18n/useT'

const panel = { bgcolor: 'background.paper', borderRadius: 2, p: { xs: 2.5, md: 3 } }

export default function Checkout() {
  const t = useT()
  const token = useAuthStore((state) => state.token)
  const { data, isLoading, isError } = useGetItemCart()
  const checkout = useCheckout()

  const [done, setDone] = useState(false)
  const [orderId, setOrderId] = useState(null)
  const [serverError, setServerError] = useState(null)

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    resolver: yupResolver(checkoutSchema),
    defaultValues: { fullName: '', phone: '', city: '', address: '', notes: '', paymentMethod: 'cash' },
  })

  if (!token) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography sx={{ mb: 2 }}>{t('pleaseLogin')}</Typography>
        <Button component={Link} to="/login" variant="contained">{t('login')}</Button>
      </Container>
    )
  }

  if (done) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <CheckCircleOutlinedIcon sx={{ fontSize: 72 }} />
        <Typography variant="h4" sx={{ mt: 2 }}>{t('orderPlaced')}</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>{t('orderPlacedText')}</Typography>

        {orderId && (
          <Box sx={{ bgcolor: 'action.hover', borderRadius: 2, py: 1.5, px: 3, display: 'inline-block', mt: 3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, display: 'block' }}>
              {t('orderNumber')}
            </Typography>
            <Typography sx={{ fontSize: 24, fontWeight: 800, fontFamily: 'monospace' }}>#{orderId}</Typography>
          </Box>
        )}

        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2, mt: 4 }}>
          <Button component={Link} to="/profile" variant="contained">{t('viewOrders')}</Button>
          <Button component={Link} to="/products" color="inherit">{t('continueShopping')}</Button>
        </Box>
      </Container>
    )
  }

  if (isLoading) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}><CircularProgress color="inherit" /></Box>
  }
  if (isError) {
    return <Container sx={{ py: 6 }}><Alert severity="error">{t('loadFailed')}</Alert></Container>
  }

  const items = data?.items ?? []
  const total = data?.cartTotal ?? 0

  if (items.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
        <Typography color="text.secondary" sx={{ mb: 3 }}>{t('emptyCartCheckout')}</Typography>
        <Button component={Link} to="/products" variant="contained">{t('goShopping')}</Button>
      </Container>
    )
  }

  const onSubmit = (values) => {
    setServerError(null)
    checkout.mutate(values, {
      onSuccess: ({ orderId, payUrl }) => {
        if (values.paymentMethod === 'visa' && payUrl) {
          window.location.href = payUrl
          return
        }
        setOrderId(orderId)
        setDone(true)
      },
      onError: (error) => {
        setServerError(error.response?.data?.message || t('checkoutFailed'))
      },
    })
  }

  const err = (name) => ({ error: !!errors[name], helperText: errors[name] && t(errors[name].message) })

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
      <Typography variant="h4" sx={{ mb: 4 }}>{t('checkout')}</Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.4fr 1fr' }, gap: 4, alignItems: 'start' }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box sx={panel}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>{t('shippingDetails')}</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
              <TextField label={t('coFullName')} {...register('fullName')} {...err('fullName')} />
              <TextField label={t('coPhone')} {...register('phone')} {...err('phone')} />
              <TextField label={t('coCity')} {...register('city')} {...err('city')} />
              <TextField label={t('coAddress')} {...register('address')} {...err('address')} />
              <TextField
                label={t('coNotes')}
                multiline
                minRows={2}
                sx={{ gridColumn: { sm: '1 / -1' } }}
                {...register('notes')}
              />
            </Box>
          </Box>

          <Box sx={panel}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>{t('paymentMethod')}</Typography>
            <Controller
              name="paymentMethod"
              control={control}
              render={({ field }) => (
                <RadioGroup {...field} sx={{ gap: 1.5 }}>
                  {[
                    { value: 'cash', title: 'payCash', text: 'payCashText' },
                    { value: 'visa', title: 'payVisa', text: 'payVisaText' },
                  ].map((option) => (
                    <Box
                      key={option.value}
                      sx={{
                        border: 1.5,
                        borderColor: field.value === option.value ? 'text.primary' : 'divider',
                        borderRadius: 1.5,
                        px: 1.5,
                        py: 0.5,
                      }}
                    >
                      <FormControlLabel
                        value={option.value}
                        control={<Radio color="default" />}
                        sx={{ width: '100%', m: 0, alignItems: 'flex-start' }}
                        label={
                          <Box sx={{ py: 0.8 }}>
                            <Typography fontWeight="bold">{t(option.title)}</Typography>
                            <Typography variant="body2" color="text.secondary">{t(option.text)}</Typography>
                          </Box>
                        }
                      />
                    </Box>
                  ))}
                </RadioGroup>
              )}
            />
          </Box>
        </Box>

        <Box sx={{ ...panel, position: { md: 'sticky' }, top: { md: 90 } }}>
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>{t('orderSummary')}</Typography>

          {items.map((item) => (
            <Box key={item.productId} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 1.5 }}>
              <Typography variant="body2" sx={{ minWidth: 0 }}>
                {item.productName}{' '}
                <Typography component="span" variant="body2" color="text.secondary">× {item.count}</Typography>
              </Typography>
              <Typography variant="body2" fontWeight="bold">${item.totalPrice ?? item.price * item.count}</Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography color="text.secondary">{t('subtotal')}</Typography>
            <Typography>${total}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography color="text.secondary">{t('shipping')}</Typography>
            <Typography>{t('free')}</Typography>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6">{t('total')}</Typography>
            <Typography variant="h6">${total}</Typography>
          </Box>

          {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}

          <Button type="submit" fullWidth size="large" variant="contained" disabled={checkout.isPending}>
            {checkout.isPending ? t('placingOrder') : t('placeOrder')}
          </Button>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8, mt: 2, color: 'text.secondary' }}>
            <LockOutlinedIcon fontSize="small" />
            <Typography variant="caption">{t('secureNote')}</Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  )
}