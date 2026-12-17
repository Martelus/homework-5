import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product } from './types'
import type { ProductsResponse } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'

const API_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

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

  function toggleFavorite(id: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id) ? currentIds.filter((currentId) => currentId !== id) : [...currentIds, id],
    )
  }

  const pageProps = {
    products,
    isLoading,
    hasError,
    favoriteIds,
    onToggleFavorite: toggleFavorite,
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoritesCount={favoriteIds.length} />
      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <Routes>
          <Route path="/" element={<CatalogPage {...pageProps} />} />
          <Route path="/favorites" element={<FavoritesPage {...pageProps} />} />
          <Route path="/products/:id" element={<ProductPage {...pageProps} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
