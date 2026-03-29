import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg text-gray-900 mb-4">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-sm font-black">L</span>
              Luminary
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Developer tools built for modern teams. Ship faster, collaborate better, and stay in control.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Products</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/products/$productId" params={{ productId: '1' }} className="hover:text-gray-900 transition-colors">Luminary Core</Link></li>
              <li><Link to="/products/$productId" params={{ productId: '2' }} className="hover:text-gray-900 transition-colors">Luminary Deploy</Link></li>
              <li><Link to="/products/$productId" params={{ productId: '3' }} className="hover:text-gray-900 transition-colors">Luminary Monitor</Link></li>
              <li><Link to="/products/$productId" params={{ productId: '4' }} className="hover:text-gray-900 transition-colors">Luminary Collaborate</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-900 transition-colors">About</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-gray-900 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-gray-900 transition-colors">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <span>© {new Date().getFullYear()} Luminary, Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-600 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
