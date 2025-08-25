import { getProducts } from '@/services/product'
import { ProductCard } from './product-card'

interface ProductListProps {
  limit?: number
  page?: number
}

export async function ProductList({ limit, page }: ProductListProps) {
  const products = await getProducts(limit, page)

  const filteredProducts = products?.filter((product) => {
    return product.status == 'listed'
  })

  return (
    <div className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-4">
      {filteredProducts?.map((product) => {
        return (
          <ProductCard
            key={product.id}
            id={product.id}
            avatar={product.user.profile.image || '/profile.jpg'}
            title={product.title}
            price={product.price}
            status={product.status!}
            thumbnailUrl={product.thumbnail}
            username={product.user.username}
          />
        )
      })}
    </div>
  )
}
