import type { Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  emptyText: string
}

export default function ProductList({ products, emptyText }: ProductListProps) {
  if (products.length === 0) {
    return <p className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">{emptyText}</p>
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
