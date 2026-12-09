import { Box, Container, Typography } from '@mui/material'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import useT from '../../i18n/useT'

const features = [
  { icon: LocalShippingOutlinedIcon, title: 'hFeat1', text: 'hFeat1Text' },
  { icon: VerifiedUserOutlinedIcon, title: 'hFeat2', text: 'hFeat2Text' },
  { icon: SupportAgentIcon, title: 'hFeat3', text: 'hFeat3Text' },
]

export default function FeaturesSection() {
  const t = useT()

  return (
    <Box sx={{ bgcolor: 'action.hover', py: { xs: 5, md: 8 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {features.map(({ icon: Icon, title, text }) => (
            <Box key={title} sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 3, display: 'flex', gap: 2 }}>
              <Box sx={{ width: 48, height: 48, flexShrink: 0, bgcolor: 'text.primary', color: 'background.default', borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon />
              </Box>
              <Box>
                <Typography fontWeight="bold" sx={{ fontSize: 18 }}>{t(title)}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{t(text)}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            bgcolor: 'background.paper', borderRadius: 1.5, mt: 4, px: 2, py: 1.5,
            display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1.5,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LockOutlinedIcon fontSize="small" />
            <Typography variant="caption" color="text.secondary">{t('hSecurity')}</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>{t('hAudited')}</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>{t('hIso')}</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}