import { 
  Shield, 
  Scan, 
  Fingerprint, 
  Clock, 
  Globe, 
  Eye, 
  CreditCard,
  Lock,
  CheckCircle,
  ArrowRight,
  Zap,
  Server,
  Bell,
  Menu,
  X
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Features() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const features = [
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'AES-256 encryption, SOC 2 Type II certified infrastructure with 99.99% uptime SLA. Your data is protected by the same standards used by major financial institutions.',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      benefits: ['End-to-end encryption', 'Multi-factor authentication', 'Security audits', 'Compliance ready']
    },
    {
      icon: Scan,
      title: 'AI Document Analysis',
      description: 'Machine learning-powered document verification with 99.4% accuracy and advanced fraud detection capabilities.',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      benefits: ['OCR technology', 'Document authenticity', 'Tamper detection', 'Format validation']
    },
    {
      icon: Fingerprint,
      title: 'Biometric Verification',
      description: 'Advanced facial recognition and liveness detection for foolproof identity confirmation.',
      color: 'bg-emerald-500',
      lightColor: 'bg-emerald-50',
      benefits: ['Facial recognition', 'Liveness detection', 'Anti-spoofing', 'Real-time matching']
    },
    {
      icon: Clock,
      title: 'Instant Verification',
      description: 'Real-time identity verification completed in under 30 seconds on average.',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      benefits: ['30-second average', '24/7 availability', 'Batch processing', 'API integration']
    },
    {
      icon: Globe,
      title: 'Global Compliance',
      description: 'GDPR, KYC, AML, and PCI-DSS compliant. Supporting 150+ countries and 30+ languages.',
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-50',
      benefits: ['GDPR compliant', 'KYC/AML ready', '150+ countries', '30+ languages']
    },
    {
      icon: Eye,
      title: 'Audit Trail',
      description: 'Complete activity logging with immutable blockchain-backed audit records.',
      color: 'bg-violet-500',
      lightColor: 'bg-violet-50',
      benefits: ['Blockchain records', 'Activity logs', 'Report generation', 'Compliance reports']
    },
    {
      icon: CreditCard,
      title: 'Fraud Prevention',
      description: 'Advanced risk scoring and real-time fraud detection with automated alerts.',
      color: 'bg-rose-500',
      lightColor: 'bg-rose-50',
      benefits: ['Risk scoring', 'Real-time alerts', 'Pattern detection', 'Blacklist checks']
    },
    {
      icon: Server,
      title: 'Enterprise API',
      description: 'RESTful API with comprehensive documentation, SDKs, and webhook support.',
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50',
      benefits: ['REST API', 'Webhooks', 'SDKs available', '99.9% uptime']
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Automated alerts and notifications for verification status and security events.',
      color: 'bg-amber-500',
      lightColor: 'bg-amber-50',
      benefits: ['Email alerts', 'SMS notifications', 'Slack integration', 'Custom triggers']
    }
  ]

  const integrations = [
    { name: 'Salesforce', category: 'CRM' },
    { name: 'HubSpot', category: 'CRM' },
    { name: 'Slack', category: 'Communication' },
    { name: 'Zapier', category: 'Automation' },
    { name: 'Stripe', category: 'Payments' },
    { name: 'AWS', category: 'Cloud' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SecureID
              </span>
            </Link>

            <div className="hidden lg:flex items-center justify-center flex-1 px-8">
              <div className="flex items-center space-x-8">
                <Link to="/features" className="text-indigo-600 font-medium">Features</Link>
                <Link to="/pricing" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Pricing</Link>
                <Link to="/about" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">About</Link>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
              <Link to="/login" className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors">Sign In</Link>
              <Link to="/register" className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all">Get Started</Link>
            </div>

            <button className="lg:hidden p-2 text-gray-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <Link to="/features" className="block py-2 text-indigo-600 font-medium">Features</Link>
              <Link to="/pricing" className="block py-2 text-gray-600 font-medium">Pricing</Link>
              <Link to="/about" className="block py-2 text-gray-600 font-medium">About</Link>
              <hr className="border-gray-100" />
              <Link to="/register" className="block py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl text-center">Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
            <Zap className="w-4 h-4 mr-2" />
            Powerful Features
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Everything You Need for{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Secure Verification
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
            Comprehensive identity verification powered by cutting-edge AI and machine learning technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all">
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/api" className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-indigo-300 transition-all">
              View API Docs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="group p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-xl">
                <div className={`w-14 h-14 ${feature.lightColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 ${feature.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Seamless Integrations</h2>
            <p className="text-gray-600">Connect with your favorite tools and platforms</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {integrations.map((integration, idx) => (
              <div key={idx} className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                  {integration.name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{integration.name}</p>
                  <p className="text-xs text-gray-500">{integration.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-indigo-100 mb-8">Join thousands of businesses using SecureID for identity verification.</p>
          <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:shadow-xl transition-all">
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
