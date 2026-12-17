import type { Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, isLoading, hasError, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Избранное</h1>
      {isLoading && <RequestState status="loading" />}
      {!isLoading && hasError && <RequestState status="error" />}
      {!isLoading && !hasError && (
        <ProductList
          products={favoriteProducts}
          emptyText="В избранном пока ничего нет"
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
