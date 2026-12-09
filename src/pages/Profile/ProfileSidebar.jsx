import { Box, List, ListItemButton, ListItemIcon, ListItemText, Tab, Tabs, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import LogoutIcon from '@mui/icons-material/Logout'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import useT from '../../i18n/useT'

export const tabs = [
 { key: 'info', label: 'personalInfo', icon: PersonOutlinedIcon },
  { key: 'orders', label: 'myOrders', icon: ShoppingBagOutlinedIcon, badge: 2 },
  { key: 'addresses', label: 'addresses', icon: LocationOnOutlinedIcon },
  { key: 'payment', label: 'paymentMethods', icon: CreditCardOutlinedIcon },
  { key: 'security', label: 'securityPassword', icon: LockOutlinedIcon },
]

export default function ProfileSidebar({ tab, onChange, onSignOut }) {
  const t = useT()
  const theme = useTheme()
  const rtl = theme.direction === 'rtl'

  return (
    <>
      <Box sx={{ display: { xs: 'block', md: 'none' }, bgcolor: 'background.paper', borderRadius: 2 }}>
        <Tabs value={tab} onChange={(_, v) => onChange(v)} variant="scrollable" scrollButtons="auto" textColor="inherit"
          TabIndicatorProps={{ sx: { bgcolor: 'text.primary' } }}>
          {tabs.map((item) => (
            <Tab key={item.key} value={item.key} label={t(item.label)} />
          ))}
        </Tabs>
      </Box>

  
      <Box sx={{ display: { xs: 'none', md: 'block' }, bgcolor: 'background.paper', borderRadius: 2, p: 1 }}>
        <Typography variant="caption" color="text.secondary" sx={{ letterSpacing: 1, display: 'block', px: 2, py: 1.5 }}>
          {t('directory')}
        </Typography>

        <List disablePadding>
          {tabs.map((item) => {
            const Icon = item.icon
            const selected = tab === item.key
            return (
              <ListItemButton
                key={item.key}
                selected={selected}
                onClick={() => onChange(item.key)}
                sx={{
                  borderRadius: 1,
                  '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'text.primary', color: 'background.default' },
                }}
              >
                <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}><Icon fontSize="small" /></ListItemIcon>
                <ListItemText primary={t(item.label)} primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }} />
                {selected && <ChevronRightIcon fontSize="small" sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />}
                {!selected && item.badge && (
                  <Box sx={{ bgcolor: 'action.selected', borderRadius: 5, px: 1, fontSize: 12, fontWeight: 700 }}>
                    {item.badge}
                  </Box>
                )}
              </ListItemButton>
            )
          })}
        </List>

        <Box sx={{ borderTop: 1, borderColor: 'divider', mt: 1, pt: 1 }}>
          <ListItemButton onClick={onSignOut} sx={{ borderRadius: 1, color: 'error.main' }}>
            <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}><LogoutIcon fontSize="small" /></ListItemIcon>
            <ListItemText primary={t('signOut')} primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }} />
          </ListItemButton>
        </Box>

        <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, p: 2, mt: 2 }}>
          <Typography variant="caption" fontWeight="bold" sx={{ letterSpacing: 1 }}>{t('encryptedVault')}</Typography>
          <Typography variant="body2" color="text.secondary">{t('vaultText')}</Typography>
        </Box>
      </Box>
    </>
  )
}