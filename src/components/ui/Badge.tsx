import { STATUS_META, type ProductStatus } from '@/data/products'
import { cn } from '@/lib/cn'

export function StatusBadge({
  status,
  className,
}: {
  status: ProductStatus
  className?: string
}) {
  const meta = STATUS_META[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
        meta.badge,
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  )
}
