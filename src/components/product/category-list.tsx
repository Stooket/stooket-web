import { cn } from '@/lib/utils'
import { productCategories } from '@/lib/product-categories'
import { CategoryCard } from './category-card'

export function CategoryList({ className }: { className?: string }) {
  return (
    <div className={cn('mt-4 flex gap-4 overflow-auto', className)}>
      {productCategories.map((category) => (
        <CategoryCard
          key={category.id}
          icon={category.icon}
          title={category.title}
        />
      ))}
    </div>
  )
}
