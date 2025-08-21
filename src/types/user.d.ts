type User = {
  id: string
  username: string
  email: string
  created_at: Date
  updated_at: Date
  profile: {
    user_id: string
    name: string
    image: string
    phone_number: string
    is_student: boolean
    institute: Institute | null
    created_at: Date
    updated_at: Date
  }
}
