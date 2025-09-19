import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <h2 className="space-y-2 text-3xl font-semibold md:text-4xl">
        <div>404</div>
        <div>Not Found</div>
      </h2>
      <p>Could not find requested resource</p>
      <Link href="/" className="underline">
        Return Home
      </Link>
    </div>
  )
}
