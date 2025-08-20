type Product = {
  id: string
  title: string
  description: string | {}
  price: number
  thumbnail: string
  status?: 'listed' | 'unlisted' | 'sold'
  category: string
  created_at: Date
  updated_at: Date
  user: User
  images: ProductImage | ProductImage[]
}

type ProductImage = {
  url: string
  caption?: string
  product_id: string
  created_at: Date
  updated_at: Date
}
