import { ShieldCheck, CheckCircle, AlertTriangle, Lock, Eye, FileCheck } from 'lucide-react'

export default function TrustPage() {
  const safetyMeasures = [
    {
      icon: CheckCircle,
      title: 'Technician Verification',
      description: 'Every technician undergoes a thorough verification process including ID verification, skills assessment, and background checks'
    },
    {
      icon: Lock,
      title: 'Secure Payments',
      description: 'Your payment information is protected with industry-standard encryption. We only release payment to technicians after job completion'
    },
    {
      icon: Eye,
      title: 'Review System',
      description: 'Our transparent review system ensures quality. Only clients who have completed a service can leave reviews'
    },
    {
      icon: FileCheck,
      title: 'Insurance Coverage',
      description: 'Verified technicians carry appropriate insurance to protect both clients and technicians during service delivery'
    }
  ]

  const guidelines = [
    'Always meet technicians in public places for initial consultations',
    'Verify the technician\'s identity before allowing them into your home',
    'Keep valuables secured during service visits',
    'Communicate through our platform for record-keeping',
    'Report any suspicious behavior immediately'
  ]

  return (
    <>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ShieldCheck className="mx-auto mb-4" size={64} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Trust & Safety</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Your safety is our top priority. Learn how we protect you and ensure quality service
            </p>
          </div>
        </section>

        {/* Safety Measures */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How We Keep You Safe</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {safetyMeasures.map((measure, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                        <measure.icon className="text-primary-600" size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{measure.title}</h3>
                      <p className="text-gray-600">{measure.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verification Process */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Technician Verification Process</h2>
            <div className="max-w-4xl mx-auto">
              <div className="space-y-6">
                {[
                  { step: 1, title: 'Application Submission', description: 'Technicians submit their profile, skills, and documentation' },
                  { step: 2, title: 'Identity Verification', description: 'We verify government-issued ID and contact information' },
                  { step: 3, title: 'Skills Assessment', description: 'Technicians demonstrate their skills through practical tests' },
                  { step: 4, title: 'Background Check', description: 'We conduct background checks for criminal history' },
                  { step: 5, title: 'Insurance Verification', description: 'We verify appropriate insurance coverage' },
                  { step: 6, title: 'Ongoing Monitoring', description: 'We continuously monitor performance and reviews' }
                ].map((item) => (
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

        {/* Safety Guidelines */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold text-yellow-900 mb-2">Important Safety Notice</h3>
                    <p className="text-yellow-800 text-sm">
                      While we take every precaution to ensure your safety, please remain vigilant and follow these guidelines when working with technicians.
                    </p>
                  </div>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mb-8">Safety Guidelines for Clients</h2>
              <ul className="space-y-4">
                {guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Report Issue */}
        contact section
        <section className="py-16 bg-primary-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Report a Safety Issue</h2>
            <p className="text-xl text-primary-100 mb-8">
              If you experience any safety concerns or suspicious behavior, please report it immediately. Our team is available 24/7 to assist you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="mailto:safety@techconnect.cm" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                Email Safety Team
              </a>
              <a href="tel:+237123456789" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10">
                Call Emergency Line
              </a>
            </div>
          </div>
        </section>
    </>
  )
}
