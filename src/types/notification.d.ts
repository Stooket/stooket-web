type StooketNotification = {
  id: string
  sender_type: 'user' | 'system'
  sender: string
  receiver: string
  context: string
  content: {
    title: string
    message: string
    link: string
    image: string
  }
}
