import { useEffect, useState } from 'react'
import type { Product } from './types'
import type { ProductsResponse } from './types'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'

const API_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data: ProductsResponse = await response.json()
        setProducts(
          data.products.map(({ id, title, category, price }) => ({ id, title, category, price })),
        )
      } catch {
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadProducts()
  }, [])

  const visibleProducts =
    query === ''
      ? products
      : products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-bold">Каталог товаров</h1>
        <SearchForm onSearch={setQuery} />
        {isLoading && <RequestState status="loading" />}
        {!isLoading && hasError && <RequestState status="error" />}
        {!isLoading && !hasError && <ProductList products={visibleProducts} emptyText="Ничего не найдено" />}
      </main>
    </div>
  )
}
