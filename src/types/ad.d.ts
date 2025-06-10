type Ad = {
  id: number
  title: string
  description: string
  image: string
  category: AdCategory
  owner: User
  is_active: boolean
  starts_at: Date
  expires_at: Date
  created_at: Date
  updated_at: Date
}

type AdCategory = {
  id: number
  name: string
  description?: string
  created_at: Date
  updated_at: Date
}
