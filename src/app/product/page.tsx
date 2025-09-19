import MaxWidthWrapper from '@/components/max-width-wrapper'
import { ProductList } from '@/components/product/product-list'
import { getProducts } from '@/services/product'
import { getSession } from '@/services/session'

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Product({ searchParams }: PageProps) {
  const products = await getProducts({})
  const session = await getSession()
  const page = (await searchParams).page as string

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
      <ProductList limit={28} page={parseInt(page)} session={session} />
    </MaxWidthWrapper>
  )
}
