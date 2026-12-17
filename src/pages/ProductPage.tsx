import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductPage({ products, isLoading, hasError, favoriteIds, onToggleFavorite }: ProductPageProps) {
  const { id } = useParams()

  if (isLoading) {
    return <RequestState status="loading" />
  }

  if (hasError) {
    return <RequestState status="error" />
  }

  const product = products.find((item) => String(item.id) === id)

  if (product === undefined) {
    return (
      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <p className="text-slate-700">Товара с таким адресом нет в загруженном каталоге.</p>
        <Link to="/" className="font-medium text-blue-700 hover:underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <section className="flex min-w-0 flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="break-words text-2xl font-bold">{product.title}</h1>
      <p className="break-words text-slate-600">Категория: {product.category}</p>
      <p className="text-lg font-medium">Цена: {product.price}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          aria-pressed={isFavorite}
          className={
            isFavorite
              ? 'rounded-lg border border-red-300 bg-red-50 px-4 py-2 font-medium text-red-800 hover:bg-red-100'
              : 'rounded-lg border border-blue-300 bg-blue-50 px-4 py-2 font-medium text-blue-800 hover:bg-blue-100'
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
        <Link to="/" className="font-medium text-blue-700 hover:underline">
          Вернуться в каталог
        </Link>
      </div>
    </section>
  )
}
