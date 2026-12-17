import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3 sm:px-6" aria-label="Основная навигация">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'font-semibold text-blue-700 underline' : 'font-medium text-slate-700 hover:text-blue-700'
          }
        >
          Каталог
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? 'font-semibold text-blue-700 underline' : 'font-medium text-slate-700 hover:text-blue-700'
          }
        >
          Избранное ({favoritesCount})
        </NavLink>
      </nav>
    </header>
  )
}
