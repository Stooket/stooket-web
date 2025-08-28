import { getProducts } from '@/services/product'
import { ProductCard } from './product-card'
import { Session } from '@/services/session'

interface ProductListProps {
  limit?: number
  page?: number
  instituteId?: number
  status?: 'listed' | 'unlisted' | 'sold'
  category?: string
  session?: Session
}

export async function ProductList({
  limit,
  page,
  instituteId,
  status,
  category,
  session,
}: ProductListProps) {
  const products: Product[] = await getProducts({
    limit,
    page,
    status,
    category,
    institute: instituteId,
  })

  if (session) {
    const filteredProducts = products.filter((i) => {
      return i.user.id !== session.user.id
    })
  }

  return (
    <div className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-4">
      {products
        .filter((i) => {
          return i.user.id !== session?.user.id
        })
        .map((product) => {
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
