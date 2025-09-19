import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 text-center">
      <h2 className="space-y-2 text-3xl font-semibold md:text-4xl">
        <div>401</div>
        <div>Unauthorized</div>
      </h2>
      <p>You are not authorized to access this page</p>
      <Link href="/" className="underline">
        Return Home
      </Link>
    </div>
  )
}
