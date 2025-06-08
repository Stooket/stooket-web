import { useEffect } from 'react'
import { toast } from 'sonner'

interface FormSuccessProps {
  message?: string
}

export const FormSuccess = ({ message }: FormSuccessProps) => {
  useEffect(() => {
    if (message) {
      toast.success(message)
    }
  }, [message])

  return null
}
