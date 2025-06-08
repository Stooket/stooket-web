import Image from 'next/image'
import Link from 'next/link'

interface CategoryCardProps {
  icon: string
  title: string
}

export function CategoryCard(data: CategoryCardProps) {
  const re = /&/gi
  const categoryParams = data.title.replace(re, '%26')
  return (
    <Link href={`/category/${categoryParams}`}>
      <div className="hover:bg-primary-foreground flex flex-col items-center gap-1 rounded-sm p-2">
        <Image
          className="size-16 rounded-md"
          src={data.icon}
          width={100}
          height={100}
          alt={data.title}
        />
        <div className="h-12 w-20 text-center">
          <h2 className="font-medium text-wrap">{data.title}</h2>
        </div>
      </div>
    </Link>
  )
}
