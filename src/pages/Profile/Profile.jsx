import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Box, Button, Container, Typography } from '@mui/material'
import useAuthStore from '../../store/useAuthStore'
import useT from '../../i18n/useT'
import ProfileHeader from './ProfileHeader'
import ProfileSidebar from './ProfileSidebar'
import PersonalInfo from './PersonalInfo'
import OrdersSection from './OrdersSection'
import { orders, profileUser } from './profileData'

export default function Profile() {
  const t = useT()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const [tab, setTab] = useState('info')

  if (!token) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography sx={{ mb: 2 }}>{t('loginToViewProfile')}</Typography>
        <Button component={Link} to="/login" variant="contained">{t('login')}</Button>
      </Container>
    )
  }

  const handleSignOut = () => {
    logout()
    navigate('/login')
  }

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      <ProfileHeader user={profileUser} />

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '260px 1fr' },
            gap: { xs: 2, md: 4 },
            alignItems: 'start',
          }}
        >
          <ProfileSidebar tab={tab} onChange={setTab} onSignOut={handleSignOut} />

          <Box sx={{ minWidth: 0 }}>
            {tab === 'info' && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <PersonalInfo user={profileUser} />
                <OrdersSection orders={orders} />
              </Box>
            )}

            {tab === 'orders' && <OrdersSection orders={orders} />}

            {['addresses', 'payment', 'security'].includes(tab) && (
              <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, p: 4, textAlign: 'center' }}>
                <Typography color="text.secondary">{t('comingSoon')}</Typography>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}