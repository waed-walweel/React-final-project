import { Avatar, Box, Container, Typography } from '@mui/material'
import useT from '../../i18n/useT'

const pad = (n) => String(n).padStart(2, '0')

export default function ProfileHeader({ user, stats }) {
  const t = useT()
  const name = user?.fullName || user?.userName || ''
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()

  const items = [
    { label: 'statOrders', value: stats.orders, sub: 'lifetime' },
    { label: 'statActive', value: stats.active, sub: 'inTransitShort' },
    { label: 'delivered', value: stats.delivered, sub: 'savedPieces' },
  ]

  return (
    <Box sx={{ bgcolor: 'action.hover', py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'stretch', md: 'center' }, gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 } }}>
            <Avatar
              variant="rounded"
              sx={{ width: { xs: 72, md: 112 }, height: { xs: 72, md: 112 }, bgcolor: 'text.primary', color: 'background.default', fontSize: { xs: 26, md: 38 }, fontWeight: 700 }}
            >
              {initials}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Typography component="h1" sx={{ fontSize: { xs: 28, md: 44 }, fontWeight: 800, lineHeight: 1.1 }}>
                {name}
              </Typography>
              {user?.email && (
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>{user.email}</Typography>
              )}
            </Box>
          </Box>

          <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 2.5, display: 'flex', justifyContent: { xs: 'space-between', md: 'flex-start' }, gap: { xs: 2, sm: 5 } }}>
            {items.map((s) => (
              <Box key={s.label}>
                <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, textTransform: 'uppercase' }}>{t(s.label)}</Typography>
                <Typography sx={{ fontSize: 26, fontWeight: 700, lineHeight: 1.2 }}>{pad(s.value)}</Typography>
                <Typography variant="body2" color="text.secondary">{t(s.sub)}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}