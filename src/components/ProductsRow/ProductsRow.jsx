import ScrollRow from '../ScrollRow/ScrollRow'
import ProductCard from '../ProductCard/ProductCard'

export default function ProductsRow({ title, products = [], viewAllTo }) {
  if (products.length === 0) return null

  return (
    <ScrollRow title={title} viewAllTo={viewAllTo} itemWidth={{ xs: '70%', sm: '38%', md: 'calc(25% - 12px)' }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ScrollRow>
  )
}