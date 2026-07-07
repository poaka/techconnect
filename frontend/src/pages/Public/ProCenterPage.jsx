import { Link } from 'react-router-dom'
import { Briefcase, TrendingUp, ShieldCheck, Users, Award, Clock } from 'lucide-react'

export default function ProCenterPage() {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Grow Your Business',
      description: 'Reach thousands of potential clients looking for your services'
    },
    {
      icon: ShieldCheck,
      title: 'Verified Profile',
      description: 'Get verified to build trust and attract more clients'
    },
    {
      icon: Users,
      title: 'Build Your Reputation',
      description: 'Collect reviews and ratings to showcase your expertise'
    },
    {
      icon: Award,
      title: 'Flexible Schedule',
      description: 'Set your own availability and work when it suits you'
    },
    {
      icon: Clock,
      title: 'Quick Payments',
      description: 'Get paid securely and on time for every completed job'
    },
    {
      icon: Briefcase,
      title: 'Job Management',
      description: 'Easy-to-use tools to manage requests and track your work'
    }
  ]

  const steps = [
    { step: 1, title: 'Create Your Profile', description: 'Sign up and complete your professional profile' },
    { step: 2, title: 'Get Verified', description: 'Submit your documents for verification' },
    { step: 3, title: 'Start Receiving Requests', description: 'Clients will find and book your services' },
    { step: 4, title: 'Complete Jobs', description: 'Deliver excellent service and get paid' }
  ]

  return (
    <>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Briefcase className="mx-auto mb-4" size={64} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Join Our Professional Network</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Connect with clients across Cameroon and grow your technical business
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Become a Pro
              </Link>
              <Link to="/search" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Join TechConnect?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                    <benefit.icon className="text-primary-600" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {steps.map((item) => (
                  <div key={item.step} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div className="flex-1 bg-white rounded-lg p-4 shadow-sm">
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Service Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'Plumbing',
                'Electrical',
                'Carpentry',
                'AC Repair',
                'Painting',
                'Cleaning',
                'IT Support',
                'Masonry'
              ].map((category, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition-colors cursor-pointer">
                  <p className="font-medium text-gray-900">{category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Earning?</h2>
            <p className="text-xl text-primary-100 mb-8">
              Join hundreds of technicians already growing their business on TechConnect Cameroon
            </p>
            <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              Create Your Pro Account
            </Link>
          </div>
        </section>
    </>
  )
}
