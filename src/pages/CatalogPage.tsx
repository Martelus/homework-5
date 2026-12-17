import { useState } from 'react'
import type { Product } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'

interface CatalogPageProps {
  products: Product[]
  isLoading: boolean
  hasError: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, isLoading, hasError, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const visibleProducts =
    query === ''
      ? products
      : products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {isLoading && <RequestState status="loading" />}
      {!isLoading && hasError && <RequestState status="error" />}
      {!isLoading && !hasError && (
        <ProductList
          products={visibleProducts}
          emptyText="Ничего не найдено"
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
