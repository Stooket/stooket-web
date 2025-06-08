import { HomeHeaderAds } from '@/components/ads/home-header-ads'
import { LoaderAnimation } from '@/components/loader-animation'
import MaxWidthWrapper from '@/components/max-width-wrapper'
import { CategoryList } from '@/components/product/category-list'
import { ProductList } from '@/components/product/product-list'
import { Suspense } from 'react'

export default async function Home() {
  return (
    <>
      <MaxWidthWrapper>
        <main className="space-y-10">
          <section>
            <HomeHeaderAds />
          </section>
          <section>
            <h2 className="text-2xl font-bold">Explore Stooket</h2>
            <CategoryList />
          </section>
          <section>
            <h2 className="text-2xl font-bold">Recommended For You</h2>
            <Suspense fallback={<LoaderAnimation />}>
              <ProductList limit={12} />
            </Suspense>
          </section>
        </main>
      </MaxWidthWrapper>
    </>
  )
}
