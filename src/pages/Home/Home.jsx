import useCategories from '../../hook/useCategories'
import useProducts from '../../hook/useProducts'
import HeroSection from './HeroSection'
import DisciplinesSection from './DisciplinesSection'
import ArtifactsSection from './ArtifactsSection'
import SaleBanner from './SaleBanner'
import FeaturesSection from './FeaturesSection'

export default function Home() {
  const categories = useCategories({ limit: 5 })
  const products = useProducts({ limit: 8 })
  const featured = products.data?.data?.[0]

  return (
    <main>
      <HeroSection featured={featured} />
      <DisciplinesSection query={categories} />
      <ArtifactsSection query={products} />
      <SaleBanner />
      <FeaturesSection />
    </main>
  )
}