import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'

export const Route = createFileRoute('/products/$productId')({
  component: ProductDetail,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function ProductDetail() {
  const product = Route.useLoaderData()

  const others = products.filter((p) => p.id !== product.id).slice(0, 3)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Link to="/" className="text-sm text-indigo-600 hover:underline font-medium">
          ← Back to all products
        </Link>
      </div>

      {/* Hero section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex gap-2 mb-4">
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                {product.category}
              </span>
              {product.badge && (
                <span className="text-xs font-semibold bg-indigo-600 text-white px-3 py-1 rounded-full">
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 leading-tight">
              {product.name}
            </h1>
            <p className="text-lg text-indigo-600 font-medium mb-6">{product.tagline}</p>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">{product.description}</p>

            <div className="flex items-end gap-3 mb-8">
              <span className="text-4xl font-extrabold text-gray-900">${product.price}</span>
              <span className="text-gray-400 pb-1">{product.priceLabel}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="px-7 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors text-center"
              >
                Start free trial
              </a>
              <a
                href="#"
                className="px-7 py-3.5 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 transition-colors text-center"
              >
                View docs
              </a>
            </div>

            <p className="text-xs text-gray-400 mt-3">14-day free trial. No credit card required.</p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">What's included</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100"
              >
                <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414L8.414 15l-4.121-4.121a1 1 0 011.414-1.414L8.414 12.172l7.879-7.879a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other products */}
      {others.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Explore the full suite</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {others.map((p) => (
                <Link
                  key={p.id}
                  to="/products/$productId"
                  params={{ productId: p.id.toString() }}
                  className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-indigo-300 hover:shadow-md transition-all"
                >
                  <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                    {p.category}
                  </span>
                  <h3 className="font-bold text-gray-900 mt-3 mb-1">{p.name}</h3>
                  <p className="text-sm text-indigo-600 font-medium mb-2">{p.tagline}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{p.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-800">${p.price}<span className="text-xs text-gray-400 font-normal">{p.priceLabel}</span></span>
                    <span className="text-sm font-semibold text-indigo-600 group-hover:underline">Learn more →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
