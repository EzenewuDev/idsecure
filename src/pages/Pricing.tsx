import { 
  Shield, 
  Check, 
  X,
  ArrowRight,
  HelpCircle,
  Zap,
  Menu,
  Building2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Pricing() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 49,
      yearlyPrice: 39,
      features: [
        '1,000 verifications/month',
        'Basic document checks',
        'Email support',
        'Standard API access',
        'Basic analytics',
        '1 team member'
      ],
      notIncluded: [
        'Biometric verification',
        'Priority support',
        'Custom integrations',
        'Advanced analytics'
      ],
      cta: 'Start Free Trial',
      popular: false
    },
    {
      name: 'Professional',
      description: 'For growing businesses with higher volume',
      monthlyPrice: 149,
      yearlyPrice: 119,
      features: [
        '10,000 verifications/month',
        'Advanced document checks',
        'Biometric verification',
        'Priority email support',
        'Full API access',
        'Advanced analytics',
        '5 team members',
        'Custom webhooks'
      ],
      notIncluded: [
        'Dedicated account manager',
        'Custom SLA',
        'White-label solution'
      ],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for large organizations',
      monthlyPrice: null,
      yearlyPrice: null,
      features: [
        'Unlimited verifications',
        'All verification types',
        'Biometric + liveness',
        '24/7 phone support',
        'Dedicated account manager',
        'Custom SLA',
        'Unlimited team members',
        'White-label solution',
        'Custom integrations',
        'On-premise deployment option'
      ],
      notIncluded: [],
      cta: 'Contact Sales',
      popular: false
    }
  ]

  const faqs = [
    {
      question: 'What counts as a verification?',
      answer: 'A verification is counted each time a user completes the identity verification process, including document upload and validation.'
    },
    {
      question: 'Can I change plans at any time?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes, all plans come with a 14-day free trial with full access to features. No credit card required.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.'
    }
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
                <Link to="/features" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Features</Link>
                <Link to="/pricing" className="text-indigo-600 font-medium">Pricing</Link>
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
              <Link to="/features" className="block py-2 text-gray-600 font-medium">Features</Link>
              <Link to="/pricing" className="block py-2 text-indigo-600 font-medium">Pricing</Link>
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
            Simple Pricing
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Plan
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            Start free, then scale as you grow. All plans include a 14-day free trial.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>Monthly</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-7 bg-indigo-600 rounded-full transition-colors"
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${billingCycle === 'yearly' ? 'translate-x-8' : 'translate-x-1'}`} />
            </button>
            <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'}`}>
              Yearly
              <span className="ml-1.5 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">Save 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`relative rounded-2xl p-8 ${plan.popular ? 'bg-gray-900 text-white shadow-2xl scale-105' : 'bg-white border border-gray-200'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-600'}`}>{plan.description}</p>
                </div>

                <div className="mb-6">
                  {plan.monthlyPrice ? (
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-bold">${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}</span>
                      <span className={`text-sm ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>/month</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-bold">Custom</div>
                  )}
                  {plan.monthlyPrice && billingCycle === 'yearly' && (
                    <p className="text-sm text-green-600 mt-1">Billed annually (${(plan.yearlyPrice || 0) * 12}/year)</p>
                  )}
                </div>

                <Link 
                  to={plan.monthlyPrice ? "/register" : "/contact"}
                  className={`block w-full py-3 px-4 rounded-xl font-semibold text-center transition-all mb-8 ${
                    plan.popular 
                      ? 'bg-white text-gray-900 hover:bg-gray-100' 
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg'
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-4">
                  <p className="font-semibold text-sm">Features included:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-green-400' : 'text-green-500'}`} />
                        <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {plan.notIncluded.length > 0 && (
                    <>
                      <p className={`font-semibold text-sm mt-6 ${plan.popular ? 'text-gray-500' : 'text-gray-400'}`}>Not included:</p>
                      <ul className="space-y-3">
                        {plan.notIncluded.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <X className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-gray-600' : 'text-gray-400'}`} />
                            <span className={`text-sm ${plan.popular ? 'text-gray-500' : 'text-gray-400'}`}>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about our pricing</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-indigo-600" />
                  {faq.question}
                </h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Need a custom solution?</h2>
          <p className="text-indigo-100 mb-8">Contact our sales team for enterprise pricing and custom integrations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:shadow-xl transition-all">
              Contact Sales
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
