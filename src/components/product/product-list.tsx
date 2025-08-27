import { getProducts } from '@/services/product'
import { ProductCard } from './product-card'

interface ProductListProps {
  limit?: number
  page?: number
  instituteId?: number
  status?: 'listed' | 'unlisted' | 'sold'
  category?: string
}

export async function ProductList({
  limit,
  page,
  instituteId,
  status,
  category,
}: ProductListProps) {
  const products: Product[] = await getProducts({
    limit,
    page,
    status,
    category,
    institute: instituteId,
  })

  return (
    <div className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-4">
      {products.map((product) => {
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
