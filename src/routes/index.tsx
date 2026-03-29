import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const stats = [
  { value: '40,000+', label: 'Teams worldwide' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '10x', label: 'Faster deployments' },
  { value: '< 5 min', label: 'Average setup time' },
]

const logos = ['Acme Corp', 'Globex', 'Initech', 'Umbrella Co', 'Soylent', 'Hooli']

const featureHighlights = [
  {
    icon: '⚡',
    title: 'Built for speed',
    description: 'Every millisecond counts. Our tools are optimized from the ground up to keep your team in flow.',
  },
  {
    icon: '🔒',
    title: 'Enterprise-grade security',
    description: 'SOC 2 Type II certified. SSO, SAML, audit logs, and fine-grained permissions out of the box.',
  },
  {
    icon: '🔗',
    title: 'Integrates everywhere',
    description: 'GitHub, GitLab, Slack, Jira, AWS, GCP — connect the tools you already use in a few clicks.',
  },
  {
    icon: '📈',
    title: 'Scales with you',
    description: 'From solo developer to 10,000-person engineering org. Usage-based plans grow as you do.',
  },
]

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white pt-20 pb-28 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            Now with AI-assisted code review
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            The complete platform for{' '}
            <span className="text-indigo-600">engineering excellence</span>
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            Luminary gives your team everything needed to build, ship, and operate software — a smart IDE, CI/CD pipelines, observability, and collaboration tools in one integrated suite.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#products"
              className="w-full sm:w-auto px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors text-center"
            >
              Explore products
            </a>
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-3.5 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-gray-400 transition-colors text-center"
            >
              View docs →
            </a>
          </div>
        </div>
      </section>

      {/* Social proof logos */}
      <section className="border-y border-gray-100 py-10 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-sm text-gray-400 font-medium uppercase tracking-widest mb-8">
            Trusted by engineering teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {logos.map((logo) => (
              <span key={logo} className="text-gray-300 font-bold text-xl tracking-tight">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-extrabold text-indigo-600 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Everything your team needs</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Four tightly integrated products that work together — or standalone. Pick what fits your workflow.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                to="/products/$productId"
                params={{ productId: product.id.toString() }}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-indigo-300 hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/9] overflow-hidden bg-gray-100 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="text-xs font-semibold bg-white/90 text-gray-700 px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                    {product.badge && (
                      <span className="text-xs font-semibold bg-indigo-600 text-white px-3 py-1 rounded-full">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-indigo-600 font-medium text-sm mb-3">{product.tagline}</p>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{product.shortDescription}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-gray-900">${product.price}</span>
                      <span className="text-sm text-gray-400 ml-1">{product.priceLabel}</span>
                    </div>
                    <span className="text-sm font-semibold text-indigo-600 group-hover:underline">
                      Learn more →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feature highlights */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Why teams choose Luminary</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              We obsess over the details so your team can focus on shipping great software.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureHighlights.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/40 transition-colors">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section id="pricing" className="py-24 px-6 bg-indigo-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">Start free. Scale when ready.</h2>
          <p className="text-indigo-200 text-lg mb-10 leading-relaxed">
            Every product includes a 14-day free trial with no credit card required. Upgrade only when your team is ready.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-indigo-50 transition-colors"
            >
              Start free trial
            </a>
            <a
              href="#"
              className="w-full sm:w-auto px-8 py-3.5 border border-indigo-400 text-white font-semibold rounded-xl hover:bg-indigo-500 transition-colors"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
