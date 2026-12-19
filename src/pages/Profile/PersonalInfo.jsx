import { useState } from 'react'
import { Alert, Box, Button, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { profileSchema } from '../../validations/authSchema'
import { useUpdateProfile } from '../../hook/useProfile'
import useT from '../../i18n/useT'

export default function PersonalInfo({ user }) {
  const t = useT()
  const { mutate, isPending } = useUpdateProfile()
  const [saved, setSaved] = useState(false)
  const [serverError, setServerError] = useState(null)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(profileSchema),
    values: { fullName: user.fullName, userName: user.userName, phone: user.phone },
  })

  const onSubmit = (values) => {
    setSaved(false)
    setServerError(null)
    mutate(values, {
      onSuccess: () => setSaved(true),
      onError: (error) => setServerError(error.response?.data?.message || t('loadFailed')),
    })
  }

  const err = (name) => ({ error: !!errors[name], helperText: errors[name] && t(errors[name].message) })

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: { xs: 2.5, md: 3 } }}>
      <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>{t('specification')}</Typography>
      <Typography variant="h5" fontWeight="bold" sx={{ mt: 0.5, mb: 3 }}>{t('personalInfo')}</Typography>

      {saved && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSaved(false)}>{t('profileUpdated')}</Alert>}
      {serverError && <Alert severity="error" sx={{ mb: 2 }}>{serverError}</Alert>}

      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
          <TextField label={t('fullName')} {...register('fullName')} {...err('fullName')} />
          <TextField label={t('userName')} {...register('userName')} {...err('userName')} />
          <TextField label={t('email')} value={user.email} disabled />
          <TextField label={t('phone')} {...register('phone')} {...err('phone')} />
        </Box>

        <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, p: 2, mt: 3, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
            <LockOutlinedIcon fontSize="small" />
            <Typography variant="body2">{t('tlsNote')}</Typography>
          </Box>
          <Button type="submit" variant="contained" disabled={isPending} sx={{ px: 4 }}>{t('updateProfile')}</Button>
        </Box>
      </Box>
    </Box>
  )
}