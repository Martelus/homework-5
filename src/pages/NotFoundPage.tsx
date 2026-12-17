import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <p className="text-slate-700">Такой страницы нет. Проверьте адрес или перейдите в каталог.</p>
      <Link to="/" className="font-medium text-blue-700 hover:underline">
        Перейти в каталог
      </Link>
    </section>
  )
}
