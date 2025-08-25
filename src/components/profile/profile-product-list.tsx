import { cn } from '@/lib/utils'
import { ProductCard } from '../product/product-card'

interface ProfileProductListProps {
  products: Product[]
  className?: string
}

export function ProfileProductList({
  products,
  className,
}: ProfileProductListProps) {
  if (!products.length) {
    return (
      <div className="mt-24 flex w-full flex-col items-center">
        <p className="mb-3 text-center text-5xl">🤔</p>
        <p className="text-center text-2xl font-semibold">
          No product found...
        </p>
      </div>
    )
  }

  return (
    <div
      className={cn('mt-4 grid grid-cols-2 gap-1 lg:grid-cols-3', className)}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id!}
          status={product.status!}
          isProfile={false}
          title={product.title!}
          price={product.price}
          avatar={product.user.profile.image || '/profile.jpg'}
          thumbnailUrl={product.thumbnail!}
          username={product.user.username}
        />
      ))}
    </div>
  )
}
