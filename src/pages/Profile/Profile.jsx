import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Box, Button, CircularProgress, Container, Typography } from '@mui/material'
import useAuthStore from '../../store/useAuthStore'
import useProfile from '../../hook/useProfile'
import useMyOrders from '../../hook/useMyOrders'
import useT from '../../i18n/useT'
import ProfileHeader from './ProfileHeader'
import ProfileSidebar from './ProfileSidebar'
import PersonalInfo from './PersonalInfo'
import OrdersSection from './OrdersSection'

export default function Profile() {
  const t = useT()
  const navigate = useNavigate()
  const token = useAuthStore((state) => state.token)
  const logout = useAuthStore((state) => state.logout)
  const [tab, setTab] = useState('info')

  const profile = useProfile()
  const orders = useMyOrders()
  const orderList = orders.data ?? []

  if (!token) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <Typography sx={{ mb: 2 }}>{t('loginToViewProfile')}</Typography>
        <Button component={Link} to="/login" variant="contained">{t('login')}</Button>
      </Container>
    )
  }

  const stats = {
    orders: orderList.length,
    active: orderList.filter((o) => o.status !== 'delivered').length,
    delivered: orderList.filter((o) => o.status === 'delivered').length,
  }

  const handleSignOut = () => {
    logout()
    navigate('/login')
  }

  return (
    <Box>
      <ProfileHeader user={profile.data} stats={stats} />

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '260px 1fr' }, gap: { xs: 2, md: 4 }, alignItems: 'start' }}>
          <ProfileSidebar tab={tab} onChange={setTab} onSignOut={handleSignOut} ordersCount={stats.active} />

          <Box sx={{ minWidth: 0 }}>
            {profile.isError && <Alert severity="error" sx={{ mb: 3 }}>{t('loadFailed')}</Alert>}

            {tab === 'info' && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {profile.isLoading ? <CircularProgress color="inherit" /> : profile.data && <PersonalInfo user={profile.data} />}
                <OrdersSection orders={orderList} isLoading={orders.isLoading} isError={orders.isError} />
              </Box>
            )}

            {tab === 'orders' && (
              <OrdersSection orders={orderList} isLoading={orders.isLoading} isError={orders.isError} />
            )}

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