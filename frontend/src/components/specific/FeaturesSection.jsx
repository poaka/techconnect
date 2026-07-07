import { Search, Calendar, ShieldCheck } from 'lucide-react'

export default function FeaturesSection() {
  const features = [
    {
      icon: Search,
      title: 'Find Your Pro',
      description: 'Search through our extensive directory of verified technicians with ratings and reviews from real customers.'
    },
    {
      icon: Calendar,
      title: 'Book Instantly',
      description: 'Schedule appointments with just a few clicks. Get real-time availability and instant confirmation.'
    },
    {
      icon: ShieldCheck,
      title: 'Job Done Right',
      description: 'All technicians are verified and insured. Your satisfaction is guaranteed with our quality assurance.'
    }
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple. Secure. Reliable.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We make it easy to find and book trusted professionals for any technical service you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <feature.icon className="text-primary-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
