import { redirect } from 'next/navigation'

export default function page() {
  return redirect('/order/in-progress')
}
