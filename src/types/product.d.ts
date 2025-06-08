type Product = {
  id: string
  title: string
  description: string | {}
  price: number
  thumbnailUrl: string
  status?: 'listed' | 'unlisted' | 'sold'
}
