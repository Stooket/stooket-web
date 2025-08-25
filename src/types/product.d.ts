type Product = {
  id: string
  title: string
  description: string | object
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

type Order = {
  id: string
  seller: User
  buyer: User
  buyer_phone_number: string
  message: string
  location: string
  total_price: number
  status: 'to-confirm' | 'in-progress' | 'completed' | 'cancelled'
  completed_at: Date
  cancellation_info: CancellationInfo
  product: Product
  created_at: Date
  updated_at: Date
}

type CancellationInfo = {
  cancelled_by: 'buyer' | 'seller' | 'system'
  reason: string
  cancelled_at: Date
}
