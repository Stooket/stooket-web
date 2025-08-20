import { HomeHeaderAds } from '@/components/ads/home-header-ads'
import { Footer } from '@/components/footer'
import { LoaderAnimation } from '@/components/loader-animation'
import MaxWidthWrapper from '@/components/max-width-wrapper'
import { CategoryList } from '@/components/product/category-list'
import { ProductList } from '@/components/product/product-list'
import { homeHeadersAds } from '@/lib/home-header-ads'
import { Suspense } from 'react'

export default async function Home() {
  const ads = homeHeadersAds

  return (
    <MaxWidthWrapper className="mt-20 mb-8 space-y-10">
      <section>
        <HomeHeaderAds ads={ads} />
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
    </MaxWidthWrapper>
  )
}
