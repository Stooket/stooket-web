import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '../ui/breadcrumb'
import { ProductCarousel } from './product-carousel'
import Link from 'next/link'
import { Session } from '@/services/session'
import { ProductBuyerActionCard } from './product-buyer-action-card'
import { ProductSellerActionCard } from './product-seller-action-card'

interface ProductPublicPageProps {
  product: Product
  session: Session | null
}

export async function ProductPublicPage({
  product,
  session,
}: ProductPublicPageProps) {
  const currentDate = new Date()
  const createdAt = new Date(product.created_at)
  const difference_inTime = currentDate.getTime() - createdAt.getTime()
  const difference_inDay = Math.round(difference_inTime / (1000 * 3600 * 24))
  return (
    <div>
      <Breadcrumb className="mt-20">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={`/category/${product.category}`}>
              {product.category}
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={'/product/' + product.id}>
              {product.title}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <ProductCarousel productImages={product.images as ProductImage[]} />
      <div className="mt-4 flex flex-wrap gap-8 lg:flex-nowrap">
        <section className="mb-40 w-fit flex-auto space-y-4 md:mb-8">
          <div className="text-2xl font-semibold">{product.title}</div>
          <div className="text-2xl">RM{product.price?.toFixed(2)}</div>
          {product.description ? (
            <>
              <div className="pt-16 text-xl font-semibold">Description</div>
              <p>{product.description.toString()}</p>
            </>
          ) : null}
          <div className="pt-16 text-xl font-semibold">Details</div>
          <div className="grid grid-cols-2 gap-y-16">
            <div className="space-y-1">
              <p className="text-sm">Category</p>
              <p>
                <Link
                  href={`/category/${product.category}`}
                  className="text-blue-400 underline"
                  scroll={true}
                >
                  {product.category}
                </Link>
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm">Uploaded</p>
              <p>
                {`${difference_inDay} days ago by`}{' '}
                <Link
                  href={`/${product.user.username}`}
                  className="text-blue-400 underline"
                  scroll={true}
                >
                  {product.user.username}
                </Link>
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm">Available at</p>
              <p>{product.user.profile.institute?.name}</p>
            </div>
          </div>
        </section>
        <section className="fixed inset-x-0 bottom-0 w-full flex-none shadow-2xl md:static md:shadow-none lg:static lg:w-auto">
          {session?.user?.id !== product.user.id ? (
            <ProductBuyerActionCard session={session!} product={product} />
          ) : (
            <ProductSellerActionCard product={product} />
          )}
        </section>
      </div>
    </div>
  )
}
