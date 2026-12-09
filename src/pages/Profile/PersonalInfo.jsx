import { useState } from 'react'
import { Alert, Box, Button, MenuItem, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import TuneIcon from '@mui/icons-material/Tune'
import FingerprintIcon from '@mui/icons-material/Fingerprint'
import { profileSchema } from '../../validations/authSchema'
import { currencies } from './profileData'
import useT from '../../i18n/useT'

const panel = { bgcolor: 'background.paper', borderRadius: 2, p: { xs: 2.5, md: 3 } }
const label = { letterSpacing: 1, textTransform: 'uppercase' }

function InfoCard({ eyebrow, title, text, icon, rowLabel, rowBadge }) {
  return (
    <Box sx={{ ...panel, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="caption" color="text.secondary" sx={label}>{eyebrow}</Typography>
        {icon}
      </Box>
      <Typography variant="h6" fontWeight="bold">{title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>{text}</Typography>
      <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, px: 1.5, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption">{rowLabel}</Typography>
        <Box sx={{ bgcolor: 'text.primary', color: 'background.default', px: 1.2, py: 0.2, borderRadius: 5, fontSize: 11, fontWeight: 700 }}>
          {rowBadge}
        </Box>
      </Box>
    </Box>
  )
}

export default function PersonalInfo({ user }) {
  const t = useT()
  const [saved, setSaved] = useState(false)

  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      dob: user.dob,
      currency: user.currency,
    },
  })

  const onSubmit = async (values) => {
    console.log('profile values:', values)
    setSaved(true)
  }

  const err = (name) => ({ error: !!errors[name], helperText: errors[name] && t(errors[name].message) })

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={panel}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="caption" color="text.secondary" sx={label}>{t('specification')}</Typography>
          <BadgeOutlinedIcon color="action" />
        </Box>
        <Typography variant="h5" fontWeight="bold" sx={{ mt: 0.5 }}>{t('personalInfo')}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>{t('personalInfoDesc')}</Typography>

        {saved && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSaved(false)}>{t('profileUpdated')}</Alert>}

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField label={t('firstName')} {...register('firstName')} {...err('firstName')} />
            <TextField label={t('lastName')} {...register('lastName')} {...err('lastName')} />
            <TextField label={t('email')} type="email" {...register('email')} {...err('email')} />
            <TextField label={t('phone')} {...register('phone')} {...err('phone')} />
            <TextField label={t('dob')} type="date" InputLabelProps={{ shrink: true }} {...register('dob')} {...err('dob')} />
            <Controller
              name="currency"
              control={control}
              render={({ field }) => (
                <TextField select label={t('defaultCurrency')} {...field}>
                  {currencies.map((c) => (
                    <MenuItem key={c} value={c}>{t(`currency${c}`)}</MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Box>

          <Box
            sx={{
              bgcolor: 'action.hover',
              borderRadius: 1,
              p: 2,
              mt: 3,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'stretch', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <LockOutlinedIcon fontSize="small" />
              <Typography variant="body2">{t('tlsNote')}</Typography>
            </Box>
            <Button type="submit" variant="contained" disabled={isSubmitting} sx={{ px: 4 }}>
              {t('updateProfile')}
            </Button>
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        <InfoCard
          eyebrow={t('telemetry')}
          title={t('commTone')}
          text={t('commToneText')}
          icon={<TuneIcon color="action" fontSize="small" />}
          rowLabel={t('printJournal')}
          rowBadge={t('active')}
        />
        <InfoCard
          eyebrow={t('registry')}
          title={t('passkeyAuth')}
          text={t('passkeyText')}
          icon={<FingerprintIcon color="action" fontSize="small" />}
          rowLabel={t('biometrics')}
          rowBadge={t('enabled')}
        />
      </Box>
    </Box>
  )
}