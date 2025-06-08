import { Loader2 } from 'lucide-react'

export function LoaderAnimation() {
  return (
    <>
      <div className="flex h-full w-full items-center justify-center p-40">
        <Loader2 className="animate-spin" />
      </div>
    </>
  )
}
