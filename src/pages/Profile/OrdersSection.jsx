import { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import { useLanguageStore } from '../../store/useLanguageStore'
import useT from '../../i18n/useT'

const pad = (n) => String(n).padStart(2, '0')
const caption = { letterSpacing: 1, textTransform: 'uppercase' }

function StatusBadge({ status }) {
  const t = useT()
  const labels = { delivered: 'delivered', transit: 'inTransit', pending: 'pending' }
  const filled = status === 'delivered'

  return (
    <Box
      sx={{
        bgcolor: filled ? 'text.primary' : 'action.selected',
        color: filled ? 'background.default' : 'text.primary',
        px: 1.5, py: 0.4, borderRadius: 5, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
      }}
    >
      ● {t(labels[status])}
    </Box>
  )
}

function OrderCard({ order, locale }) {
  const t = useT()
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(order.total)
  const date = order.date
    ? new Date(order.date).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: '2-digit' })
    : '—'

  return (
    <Box sx={{ bgcolor: 'background.paper', borderRadius: 2, overflow: 'hidden', mb: 3 }}>
      <Box sx={{ bgcolor: 'action.hover', p: { xs: 2, md: 3 }, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, md: 4 } }}>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={caption}>{t('orderReference')}</Typography>
            <Typography fontWeight="bold" sx={{ fontSize: 20 }}>#{order.id}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={caption}>{t('placedOn')}</Typography>
            <Typography fontWeight="600">{date}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={caption}>{t('totalValue')}</Typography>
            <Typography fontWeight="600">{money}</Typography>
          </Box>
        </Box>
        <StatusBadge status={order.status} />
      </Box>

      {order.items.length > 0 && (
        <Box sx={{ p: { xs: 2, md: 3 }, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {order.items.map((item) => (
            <Box key={item.id} sx={{ bgcolor: 'action.hover', borderRadius: 1, p: 1, pe: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 56, height: 56, bgcolor: 'action.selected', borderRadius: 1, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {item.image ? (
                  <Box component="img" src={item.image} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Inventory2OutlinedIcon color="action" />
                )}
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold">{item.name}</Typography>
                <Typography variant="caption" color="text.secondary">{t('qty')}: {pad(item.qty)}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

export default function OrdersSection({ orders = [], isLoading, isError }) {
  const t = useT()
  const language = useLanguageStore((state) => state.language)
  const locale = language === 'ar' ? 'ar' : 'en-US'
  const [filter, setFilter] = useState('all')

  const filters = [
    { key: 'all', label: 'all' },
    { key: 'transit', label: 'inTransit' },
    { key: 'delivered', label: 'delivered' },
  ]
  const visible = orders.filter((o) => filter === 'all' || o.status === filter)

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="caption" color="text.secondary" sx={caption}>{t('historyDispatch')}</Typography>
          <Typography variant="h5" fontWeight="bold">{t('recentOrders')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Typography variant="caption" color="text.secondary" sx={{ me: 1 }}>{t('filter')}:</Typography>
          {filters.map((f) => (
            <Button
              key={f.key}
              size="small"
              onClick={() => setFilter(f.key)}
              variant={filter === f.key ? 'contained' : 'text'}
              color={filter === f.key ? 'primary' : 'inherit'}
              sx={{ minWidth: 0, px: 1.5 }}
            >
              {t(f.label)}
            </Button>
          ))}
        </Box>
      </Box>

      {isLoading && <Box sx={{ textAlign: 'center', py: 4 }}><CircularProgress color="inherit" /></Box>}
      {isError && <Alert severity="error">{t('loadFailed')}</Alert>}
      {!isLoading && !isError && orders.length === 0 && <Typography color="text.secondary">{t('noOrdersYet')}</Typography>}
      {!isLoading && orders.length > 0 && visible.length === 0 && <Typography color="text.secondary">{t('noOrdersFilter')}</Typography>}

      {visible.map((order) => (
        <OrderCard key={order.id} order={order} locale={locale} />
      ))}
    </Box>
  )
}