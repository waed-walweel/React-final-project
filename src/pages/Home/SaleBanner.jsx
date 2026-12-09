import { useState } from 'react'
import { Box, Button, Container, IconButton, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { Link } from 'react-router-dom'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CheckIcon from '@mui/icons-material/Check'
import NorthEastIcon from '@mui/icons-material/NorthEast'
import useT from '../../i18n/useT'

const CODE = 'MONO40'

export default function SaleBanner() {
  const t = useT()
  const rtl = useTheme().direction === 'rtl'
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      /* ignore */
    }
  }

  return (
    <Box sx={{ bgcolor: '#0a0a0a', py: { xs: 4, md: 8 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: '#161616', color: '#fff', borderRadius: 3, p: { xs: 3, md: 8 },
            display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' }, gap: 5, alignItems: 'center',
          }}
        >
          <Box>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.8, bgcolor: '#2a2a2a', px: 1.5, py: 0.5, borderRadius: 1, mb: 3, fontSize: 11, letterSpacing: 1 }}>
              <LocalOfferOutlinedIcon sx={{ fontSize: 14 }} /> {t('hArchiveProtocol')}
            </Box>

            <Typography sx={{ fontSize: { xs: 30, sm: 40, md: 52 }, fontWeight: 800, lineHeight: 1.1 }}>
              {t('hSaleTitle1')}
              <br />
              {t('hSaleTitle2')}
            </Typography>

            <Typography sx={{ mt: 3, color: '#a0a0a0', maxWidth: 520 }}>{t('hSaleText')}</Typography>
          </Box>

          <Box>
            <Box sx={{ bgcolor: '#1f1f1f', border: 1, borderColor: '#2f2f2f', borderRadius: 1.5, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="caption" sx={{ color: '#a0a0a0', letterSpacing: 1, display: 'block' }}>{t('hApplyToken')}</Typography>
                <Typography sx={{ fontFamily: 'monospace', fontSize: 22, fontWeight: 700, letterSpacing: 3 }}>{CODE}</Typography>
              </Box>
              <IconButton onClick={copy} sx={{ color: '#fff', bgcolor: '#2a2a2a', borderRadius: 1 }} title={copied ? t('hCopied') : ''}>
                {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
              </IconButton>
            </Box>

            <Button
              component={Link}
              to="/products"
              fullWidth
              size="large"
              endIcon={<NorthEastIcon sx={{ transform: rtl ? 'scaleX(-1)' : 'none' }} />}
              sx={{ mt: 2, bgcolor: '#fff', color: '#000', fontWeight: 700, '&:hover': { bgcolor: '#e6e6e6' } }}
            >
              {t('hExploreSale')}
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}