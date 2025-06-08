import MaxWidthWrapper from '@/components/max-width-wrapper'
import Navbar from '@/components/navbar'
import { ProductCard } from '@/components/product/product-card'
import { getSession } from '@/services/session'

export default async function Home() {
  const session = await getSession()

  const product = {
    id: 'string',
    title: 'string',
    price: 'string',
    thumbnailUrl: '/vercel.svg',
    avatar: 'test',
    username: 'test123',
    isProfile: false,
    status: 'listed',
  }

  return (
    <>
      <MaxWidthWrapper>
        <main>
          <div className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-4">
            {Array.from({ length: 16 }, (_, i) => (
              <ProductCard
                key={i}
                avatar="/profile.jpg"
                id="abc"
                isProfile
                price={2}
                status="listed"
                title="Good Product"
                username="nadimhairi"
                thumbnailUrl="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80"
              />
            ))}
          </div>
        </main>
      </MaxWidthWrapper>
    </>
  )
}
