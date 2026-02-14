import { Link, Outlet } from 'react-router-dom'

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <nav className="mx-auto flex max-w-4xl items-center gap-4 p-4">
          <Link className="font-medium text-blue-600 hover:underline" to="/">
            Home
          </Link>
          <Link className="font-medium text-blue-600 hover:underline" to="/about">
            About
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl">
        <Outlet />
      </main>
    </div>
  )
}
