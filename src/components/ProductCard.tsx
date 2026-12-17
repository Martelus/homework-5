import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full min-w-0 flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="break-words text-lg font-semibold text-slate-900">{product.title}</h2>
      <p className="break-words text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-auto text-base font-medium text-slate-900">Цена: {product.price}</p>
    </article>
  )
}
