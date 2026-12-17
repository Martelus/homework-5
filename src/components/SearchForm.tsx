import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query.length === 0) {
      setError('Введите название товара')
      return
    }

    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit} noValidate>
      <label htmlFor="search" className="text-sm font-medium text-slate-700">
        Поиск по названию
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="search"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Например, phone"
          aria-invalid={error !== ''}
          aria-describedby={error !== '' ? 'search-error' : undefined}
          className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
        >
          Найти
        </button>
      </div>
      {error !== '' && (
        <p id="search-error" className="text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
