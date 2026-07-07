import { Link } from 'react-router-dom'
import { HelpCircle, MessageSquare, Phone, Mail, BookOpen, Search, AlertCircle, ShieldCheck } from 'lucide-react'

export default function HelpPage() {
  const faqs = [
    {
      question: 'How do I find a technician?',
      answer: 'Use our search feature to browse technicians by category, location, and rating. You can also use filters to narrow down your search to find the perfect match for your needs.'
    },
    {
      question: 'How do I book a service?',
      answer: 'Once you find a technician you like, click "Book Now" on their profile. Fill in the service details, preferred date and time, and submit your request. The technician will respond to confirm.'
    },
    {
      question: 'How are technicians verified?',
      answer: 'All technicians undergo a thorough verification process including ID verification, skills assessment, background checks, and insurance verification to ensure your safety and quality service.'
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept various payment methods including mobile money (MTN, Orange), bank transfers, and cash. Payment is processed securely through our platform.'
    },
    {
      question: 'Can I cancel a booking?',
      answer: 'Yes, you can cancel a booking before the technician accepts it. After acceptance, cancellation policies may apply. Check the specific terms for your booking.'
    },
    {
      question: 'How do I leave a review?',
      answer: 'After a service is completed, you\'ll receive a notification to leave a review. You can rate the technician and share your experience to help others make informed decisions.'
    }
  ]

  const helpCategories = [
    {
      icon: BookOpen,
      title: 'Getting Started',
      topics: ['How to register', 'Creating your profile', 'Finding technicians', 'Booking services']
    },
    {
      icon: MessageSquare,
      title: 'Account & Settings',
      topics: ['Profile management', 'Password reset', 'Notification settings', 'Privacy settings']
    },
    {
      icon: AlertCircle,
      title: 'Booking & Payments',
      topics: ['How to book', 'Payment methods', 'Cancellation policy', 'Refunds']
    },
    {
      icon: ShieldCheck,
      title: 'Safety & Trust',
      topics: ['Technician verification', 'Safety guidelines', 'Reporting issues', 'Insurance coverage']
    }
  ]

  return (
    <>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <HelpCircle className="mx-auto mb-4" size={64} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">How Can We Help?</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Find answers to common questions or get in touch with our support team
            </p>
          </div>
        </section>

        {/* Search */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for help articles..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </section>

        {/* Help Categories */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Browse by Category</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {helpCategories.map((category, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                    <category.icon className="text-primary-600" size={24} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="text-sm text-gray-600 hover:text-primary-600">
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Still Need Help?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                  <MessageSquare className="text-primary-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm mb-4">Chat with our support team</p>
                <button className="btn-primary text-sm">Start Chat</button>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                  <Mail className="text-primary-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600 text-sm mb-4">support@techconnect.cm</p>
                <a href="mailto:support@techconnect.cm" className="btn-primary text-sm">Send Email</a>
              </div>
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4">
                  <Phone className="text-primary-600" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm mb-4">+237 123 456 789</p>
                <a href="tel:+237123456789" className="btn-primary text-sm">Call Now</a>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}
