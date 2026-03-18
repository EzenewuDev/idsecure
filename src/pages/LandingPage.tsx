import { 
  Shield, 
  CheckCircle, 
  ArrowRight, 
  Lock, 
  Zap,
  Globe,
  Award,
  Clock,
  Fingerprint,
  Eye,
  CreditCard,
  Scan,
  BadgeCheck,
  ChevronRight,
  Play,
  Building2,
  Target,
  Star,
  Menu,
  X
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'AES-256 encryption with SOC 2 Type II certification and 99.99% uptime SLA.',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50'
    },
    {
      icon: Scan,
      title: 'AI Document Analysis',
      description: 'Machine learning verification with 99.4% accuracy and advanced fraud detection.',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50'
    },
    {
      icon: Fingerprint,
      title: 'Biometric Verification',
      description: 'Facial recognition with liveness detection for foolproof identity confirmation.',
      color: 'bg-emerald-500',
      lightColor: 'bg-emerald-50'
    },
    {
      icon: Clock,
      title: 'Instant Verification',
      description: 'Real-time processing completed in under 30 seconds on average.',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50'
    },
    {
      icon: Globe,
      title: 'Global Compliance',
      description: 'GDPR, KYC, AML compliant. Supporting 150+ countries and 30+ languages.',
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-50'
    },
    {
      icon: Eye,
      title: 'Audit Trail',
      description: 'Complete activity logging with immutable blockchain-backed audit records.',
      color: 'bg-violet-500',
      lightColor: 'bg-violet-50'
    },
    {
      icon: CreditCard,
      title: 'Fraud Prevention',
      description: 'Advanced risk scoring with real-time fraud detection and automated alerts.',
      color: 'bg-rose-500',
      lightColor: 'bg-rose-50'
    }
  ]

  const steps = [
    { 
      number: '01',
      title: 'Create Account', 
      description: 'Sign up in minutes with your business email',
      icon: Shield
    },
    { 
      number: '02',
      title: 'Upload Documents', 
      description: 'Securely upload your verification documents',
      icon: Scan
    },
    { 
      number: '03',
      title: 'AI Verification', 
      description: 'Our AI analyzes and verifies your documents',
      icon: CheckCircle
    },
    { 
      number: '04',
      title: 'Get Verified', 
      description: 'Receive your verified digital identity badge',
      icon: BadgeCheck
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechStart Inc.',
      content: 'SecureID reduced our onboarding time by 80%. The AI verification is incredibly accurate and fast.',
      rating: 5,
      initials: 'SC'
    },
    {
      name: 'Michael Ross',
      role: 'CTO, FinFlow Solutions',
      content: 'The best identity verification platform we have used. Enterprise-grade security at SME prices.',
      rating: 5,
      initials: 'MR'
    },
    {
      name: 'Emily Watson',
      role: 'COO, GlobalTrade Co.',
      content: 'Customer support is exceptional. They helped us achieve full compliance in just 48 hours.',
      rating: 5,
      initials: 'EW'
    }
  ]

  const stats = [
    { value: '50K+', label: 'Verified Businesses', icon: Building2 },
    { value: '99.9%', label: 'Accuracy Rate', icon: Target },
    { value: '<30s', label: 'Avg. Verification', icon: Zap },
    { value: '150+', label: 'Countries', icon: Globe }
  ]

  const partners = ['Google', 'Microsoft', 'Amazon', 'Meta', 'Apple', 'Netflix']

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 flex-shrink-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SecureID
              </span>
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden lg:flex items-center justify-center flex-1 px-8">
              <div className="flex items-center space-x-8">
                <Link to="/features" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                  Features
                </Link>
                <Link to="/pricing" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                  Pricing
                </Link>
                <Link to="/about" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">
                  About
                </Link>
              </div>
            </div>

            {/* Desktop CTA - Right */}
            <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
              <Link 
                to="/login" 
                className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors"
              >
                Sign In
              </Link>
              <Link 
                to="/register" 
                className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <Link to="/features" className="block py-2 text-gray-600 font-medium">Features</Link>
              <Link to="/pricing" className="block py-2 text-gray-600 font-medium">Pricing</Link>
              <Link to="/about" className="block py-2 text-gray-600 font-medium">About</Link>
              <hr className="border-gray-100" />
              <Link to="/login" className="block py-2 text-gray-600 font-medium">Sign In</Link>
              <Link 
                to="/register" 
                className="block py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 lg:pt-40 pb-20 lg:pb-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50" />
        <div className="absolute top-20 right-0 w-1/2 h-1/2 bg-gradient-to-l from-purple-100/50 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-r from-indigo-100/50 to-transparent rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-sm font-medium text-indigo-700 mb-6">
                <BadgeCheck className="w-4 h-4 mr-2" />
                Trusted by 10,000+ businesses worldwide
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Secure Digital Identity for{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Modern SMEs
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Enterprise-grade identity verification powered by AI. Streamline KYC, 
                prevent fraud, and build trust with your customers.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <Link 
                  to="/register" 
                  className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <button className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all">
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-2">
                  {['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
                  ].map((src, i) => (
                    <img 
                      key={i}
                      src={src}
                      alt={`User ${i + 1}`}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-semibold text-gray-900">4.9/5</span>
                  <span className="text-sm text-gray-500">from 2,000+ reviews</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop" 
                  alt="SecureID Dashboard"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-xl p-4 hidden sm:block animate-pulse">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Identity Verified</p>
                    <p className="text-xs text-gray-500">Just now</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-xl p-4 hidden sm:block">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-semibold">256-bit SSL</span>
                </div>
                <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 w-full rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-wider mb-8">
            Trusted by industry leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner) => (
              <span key={partner} className="text-xl md:text-2xl font-bold text-gray-300 hover:text-gray-400 transition-colors">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need for{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Secure Verification
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive identity verification powered by cutting-edge AI and machine learning.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx}
                className="group p-6 lg:p-8 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-indigo-200 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className={`w-14 h-14 ${feature.lightColor} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.color.replace('bg-', 'text-')}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-white/10 rounded-full text-sm font-semibold mb-4">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Get Verified in Minutes
            </h2>
            <p className="text-lg text-gray-400">
              Simple, fast, and secure verification process
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="text-6xl font-black text-white/5 absolute -top-4 -left-2">
                  {step.number}
                </div>
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/25">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2">
                    <ChevronRight className="w-8 h-8 text-gray-600" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <stat.icon className="w-8 h-8 mx-auto mb-4 opacity-80" />
                <p className="text-4xl lg:text-5xl font-black mb-2">{stat.value}</p>
                <p className="text-indigo-100">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-semibold mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Loved by Businesses
            </h2>
            <p className="text-lg text-gray-600">
              See what our customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-semibold mb-4">
                Enterprise Security
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Your Data is Protected by{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Military-Grade Encryption
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                We employ the same security standards used by banks and government agencies worldwide.
              </p>
              
              <div className="space-y-4">
                {[
                  { icon: Lock, text: 'End-to-end AES-256 encryption' },
                  { icon: Shield, text: 'SOC 2 Type II certified' },
                  { icon: Eye, text: 'GDPR and CCPA compliant' },
                  { icon: Award, text: 'ISO 27001 certified' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span className="font-medium text-gray-900">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=500&fit=crop" 
                  alt="Security Dashboard"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Verified Secure</p>
                    <p className="text-sm text-gray-500">Last audit: Today</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about SecureID
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'How does the verification process work?',
                answer: 'Our AI-powered system analyzes documents in real-time, checking for authenticity, tampering, and validity. The entire process typically takes under 30 seconds, with results delivered instantly via API or dashboard.'
              },
              {
                question: 'What types of documents can you verify?',
                answer: 'We support passports, national IDs, driver\'s licenses, business licenses, tax documents, and more. Our system handles 3,000+ document types from 150+ countries.'
              },
              {
                question: 'Is my data secure with SecureID?',
                answer: 'Absolutely. We use AES-256 encryption, are SOC 2 Type II certified, GDPR compliant, and never store raw identity data. Your security is our top priority.'
              },
              {
                question: 'Can I integrate SecureID with my existing systems?',
                answer: 'Yes! We offer RESTful APIs, webhooks, and SDKs for popular platforms. Integration typically takes just a few hours with our comprehensive documentation.'
              },
              {
                question: 'What support options are available?',
                answer: 'All plans include email support. Professional plans get priority support, and Enterprise customers receive 24/7 phone support with a dedicated account manager.'
              },
              {
                question: 'Is there a free trial available?',
                answer: 'Yes, all plans include a 14-day free trial with full access to features. No credit card required to start.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-indigo-200 transition-all">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <Link to="/contact" className="inline-flex items-center text-indigo-600 font-semibold hover:text-indigo-700">
              Contact our support team
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-indigo-600 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', 
            backgroundSize: '40px 40px' 
          }} />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Verification Process?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join 50,000+ businesses already using SecureID. 
            Start your free trial today - no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              Start Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link 
              to="/contact" 
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            <div className="col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="ml-2 text-xl font-bold text-white">SecureID</span>
              </div>
              <p className="text-sm mb-6 max-w-xs">
                Enterprise-grade digital identity verification for modern businesses. Secure, fast, and compliant.
              </p>
              <div className="flex space-x-3">
                {['T', 'L', 'G'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors">
                    <span className="text-sm font-bold">{social}</span>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link to="/api" className="hover:text-white transition-colors">API Docs</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms</Link></li>
                <li><Link to="/security" className="hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 SecureID. All rights reserved.</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
