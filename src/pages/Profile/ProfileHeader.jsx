import { Avatar, Box, Container, Typography } from '@mui/material'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import useT from '../../i18n/useT'

const pad = (n) => String(n).padStart(2, '0')

export default function ProfileHeader({ user }) {
  const t = useT()
  const initials = `${user.firstName[0] ?? ''}${user.lastName[0] ?? ''}`.toUpperCase()

  const stats = [
    { label: 'statOrders', value: user.stats.orders, sub: 'lifetime' },
    { label: 'statActive', value: user.stats.active, sub: 'inTransitShort' },
    { label: 'statArchived', value: user.stats.archived, sub: 'savedPieces' },
  ]

  return (
    <Box sx={{ bgcolor: 'action.hover', py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', md: 'center' },
            gap: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 } }}>
            <Avatar
              variant="rounded"
              sx={{
                width: { xs: 72, md: 112 },
                height: { xs: 72, md: 112 },
                bgcolor: 'text.primary',
                color: 'background.default',
                fontSize: { xs: 26, md: 38 },
                fontWeight: 700,
              }}
            >
              {initials}
            </Avatar>

            <Box sx={{ minWidth: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 0.5 }}>
                <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1 }}>
                  {`${t('archiveId')} // ${user.archiveId}`}
                </Typography>
                <Box
                  sx={{
                    bgcolor: 'text.primary',
                    color: 'background.default',
                    px: 1.2,
                    py: 0.2,
                    borderRadius: 5,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {t('memberSince')} {user.memberSince}
                </Box>
              </Box>

              <Typography component="h1" sx={{ fontSize: { xs: 28, md: 44 }, fontWeight: 800, lineHeight: 1.1 }}>
                {user.firstName} {user.lastName}
              </Typography>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, mt: 0.5, color: 'text.secondary' }}>
                <VerifiedOutlinedIcon fontSize="small" />
                <Typography variant="body2">
                  {t('identityVerified')} • {t('priorityTier')}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              bgcolor: 'background.paper',
              borderRadius: 2,
              p: 2.5,
              display: 'flex',
              justifyContent: { xs: 'space-between', md: 'flex-start' },
              gap: { xs: 2, sm: 5 },
            }}
          >
            {stats.map((s) => (
              <Box key={s.label}>
                <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, textTransform: 'uppercase' }}>
                  {t(s.label)}
                </Typography>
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