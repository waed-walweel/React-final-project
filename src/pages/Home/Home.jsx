import { Alert, Box, CircularProgress, Container } from '@mui/material'
import useHome from '../../hook/useHome'
import useT from '../../i18n/useT'
import BannerSlider from './BannerSlider'
import CategoriesRow from './CategoriesRow'
import ProductsRow from '../../components/ProductsRow/ProductsRow'
import SaleBanner from './SaleBanner'
import FeaturesSection from './FeaturesSection'

export default function Home() {
  const t = useT()
  const { data, isLoading, isError } = useHome()

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
        <CircularProgress color="inherit" />
      </Box>
    )
  }
  if (isError || !data) {
    return (
      <Container sx={{ py: 6 }}>
        <Alert severity="error">{t('loadFailed')}</Alert>
      </Container>
    )
  }

  return (
    <main>
      <BannerSlider banners={data.banners} sections={data.categorySections} />
      <CategoriesRow categories={data.categories} />

      <ProductsRow title={t('dealsTitle')} products={data.deals} viewAllTo="/products" />
      <ProductsRow title={t('newArrivalsTitle')} products={data.newArrivals} viewAllTo="/products" />
      <ProductsRow title={t('bestSellersTitle')} products={data.bestSellers} viewAllTo="/products" />
      <ProductsRow title={t('topRatedTitle')} products={data.topRated} viewAllTo="/products" />

      <SaleBanner />

      {data.categorySections?.map((section) => (
        <ProductsRow
          key={section.categoryId}
          title={section.categoryName}
          products={section.products}
          viewAllTo={`/products?category=${section.categoryId}`}
        />
      ))}

      <FeaturesSection />
    </main>
  )
} 


