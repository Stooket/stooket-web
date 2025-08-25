import MaxWidthWrapper from '@/components/max-width-wrapper'
import { ProductCard } from '@/components/product/product-card'
import { ProductList } from '@/components/product/product-list'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { getProducts } from '@/services/product'

type Props = {
  params: { username: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function Product({ params, searchParams }: Props) {
  const products = await getProducts()
  const page = searchParams['page'] as string

  return (
    <MaxWidthWrapper>
      {/* <Breadcrumb className="mt-20">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href={'#'}>
              {results.length !== 0
                ? `Search results for '${search}';`
                : 'All products'}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb> */}
      {products?.length !== 0 ? (
        <h3 className="my-2 text-2xl font-medium">
          {products?.length} search results for &apos;{}&apos;
        </h3>
      ) : null}
      <ProductList limit={28} page={parseInt(page)} />
    </MaxWidthWrapper>
  )
}
