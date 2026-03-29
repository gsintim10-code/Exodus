import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
          <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm font-black">L</span>
          Luminary
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-gray-900 transition-colors">Products</Link>
          <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Docs</a>
        </nav>

        <div className="flex items-center gap-3">
          <a href="#" className="hidden md:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Sign in
          </a>
          <a
            href="#"
            className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Get started free
          </a>
        </div>
      </div>
    </header>
  )
}
