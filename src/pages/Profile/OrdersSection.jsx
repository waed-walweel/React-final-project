import { useState } from 'react'
import { Box, Button, LinearProgress, Typography } from '@mui/material'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import { useLanguageStore } from '../../store/useLanguageStore'
import useT from '../../i18n/useT'

const pad = (n) => String(n).padStart(2, '0')
const caption = { letterSpacing: 1, textTransform: 'uppercase' }

function StatusBadge({ status }) {
  const t = useT()
  const delivered = status === 'delivered'
  return (
    <Box
      sx={{
        bgcolor: delivered ? 'text.primary' : 'action.selected',
        color: delivered ? 'background.default' : 'text.primary',
        px: 1.5, py: 0.4, borderRadius: 5, fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
      }}
    >
      ● {t(delivered ? 'delivered' : 'inTransit')}
    </Box>
  )
}

function OrderCard({ order, lang, locale }) {
  const t = useT()
  const date = (value, opts) => new Date(value).toLocaleDateString(locale, opts)
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD' }).format(order.total)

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
            <Typography fontWeight="600">{date(order.date, { year: 'numeric', month: 'long', day: '2-digit' })}</Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary" sx={caption}>{t('totalValue')}</Typography>
            <Typography fontWeight="600">{money}</Typography>
          </Box>
        </Box>
        <StatusBadge status={order.status} />
      </Box>

      
      <Box sx={{ p: { xs: 2, md: 3 }, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          {order.items.map((item) => (
            <Box key={item.id} sx={{ bgcolor: 'action.hover', borderRadius: 1, p: 1, pe: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 56, height: 56, bgcolor: 'action.selected', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Inventory2OutlinedIcon color="action" />
              </Box>
              <Box>
                <Typography variant="body2" fontWeight="bold">{item.name[lang]}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {t('qty')}: {pad(item.qty)} • {item.variant[lang]}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Button size="small" color="inherit" variant="outlined" startIcon={<ReceiptLongOutlinedIcon />}>
            {t('invoicePdf')}
          </Button>
          {order.status === 'transit' && (
            <Button size="small" variant="contained" startIcon={<LocalShippingOutlinedIcon />}>
              {t('trackPackage')}
            </Button>
          )}
          <Button size="small" color="inherit" variant="outlined" startIcon={<VisibilityOutlinedIcon />}>
            {t('viewOrderDetails')}
          </Button>
        </Box>
      </Box>

    
      {order.status === 'delivered' && order.note && (
        <Box sx={{ bgcolor: 'action.hover', px: { xs: 2, md: 3 }, py: 1, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
            <LocalShippingOutlinedIcon fontSize="small" />
            <Typography variant="caption">{order.note[lang]}</Typography>
          </Box>
          {order.signedAt && (
            <Typography variant="caption" color="text.secondary">
              {t('signed')} {new Date(order.signedAt).toLocaleString(locale, { dateStyle: 'medium', timeStyle: 'short' })}
            </Typography>
          )}
        </Box>
      )}

      {order.status === 'transit' && (
        <Box sx={{ bgcolor: 'action.hover', px: { xs: 2, md: 3 }, py: 1.5 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1, mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <FlightTakeoffIcon fontSize="small" />
              <Typography variant="caption">{order.route[lang]}</Typography>
            </Box>
            <Typography variant="caption" fontWeight="bold">
              {t('estDelivery')}: {date(order.eta, { year: 'numeric', month: 'short', day: '2-digit' })}
            </Typography>
          </Box>
          <LinearProgress variant="determinate" value={order.progress} color="inherit" sx={{ height: 6, borderRadius: 3 }} />
        </Box>
      )}
    </Box>
  )
}

export default function OrdersSection({ orders }) {
  const t = useT()
  const lang = useLanguageStore((state) => state.language)
  const locale = lang === 'ar' ? 'ar' : 'en-US'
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

      {visible.length === 0 && <Typography color="text.secondary">{t('noOrdersFilter')}</Typography>}
      {visible.map((order) => (
        <OrderCard key={order.id} order={order} lang={lang} locale={locale} />
      ))}
    </Box>
  )
}