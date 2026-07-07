import { ShieldCheck, Users, Award, Target, Heart } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Trust & Safety',
      description: 'We verify every technician to ensure your safety and satisfaction'
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Building a network of trusted professionals across Cameroon'
    },
    {
      icon: Award,
      title: 'Quality Service',
      description: 'Connecting you with skilled technicians who deliver excellence'
    },
    {
      icon: Target,
      title: 'Reliability',
      description: 'Consistent, dependable service you can count on'
    }
  ]

  const stats = [
    { number: '500+', label: 'Verified Technicians' },
    { number: '10,000+', label: 'Happy Clients' },
    { number: '50,000+', label: 'Jobs Completed' },
    { number: '4.8/5', label: 'Average Rating' }
  ]

  return (
    <>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About TechConnect Cameroon</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              We're on a mission to connect Cameroonians with reliable, verified technical professionals
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                TechConnect Cameroon was born from a simple observation: finding reliable technical professionals in Cameroon shouldn't be difficult. Too often, people struggle to find trustworthy plumbers, electricians, carpenters, and other skilled workers.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We set out to solve this problem by creating a platform that verifies technicians, showcases their skills through reviews, and makes it easy for clients to find and book services. Our goal is to build a community where quality service is the norm, not the exception.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we're proud to serve communities across Cameroon, connecting thousands of clients with hundreds of verified professionals. Every day, we're working to make technical services more accessible, reliable, and trustworthy for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                    <value.icon className="text-primary-600" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { name: 'Jean-Paul M.', role: 'Founder & CEO' },
                { name: 'Marie L.', role: 'Head of Operations' },
                { name: 'Emmanuel K.', role: 'Lead Developer' }
              ].map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-500">
                      {member.name?.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Heart className="mx-auto mb-4" size={48} />
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-primary-100 mb-8">
              Whether you're a client looking for reliable service or a technician ready to grow your business, we'd love to have you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Get Started
              </Link>
              <Link to="/search" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
                Browse Technicians
              </Link>
            </div>
          </div>
        </section>
    </>
  )
}
