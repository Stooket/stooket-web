export type UserType = {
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
    institute_id: number
    created_at: Date
    updated_at: Date
  }
}
