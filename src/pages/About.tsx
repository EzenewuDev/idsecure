import { 
  Shield, 
  Target,
  Users,
  Award,
  Globe,
  ArrowRight,
  Linkedin,
  Twitter,
  Menu,
  X,
  CheckCircle
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function About() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const stats = [
    { value: '50K+', label: 'Businesses Verified', icon: CheckCircle },
    { value: '10M+', label: 'Identities Processed', icon: Users },
    { value: '150+', label: 'Countries Served', icon: Globe },
    { value: '99.9%', label: 'Uptime', icon: Target }
  ]

  const values = [
    {
      title: 'Security First',
      description: 'We prioritize the security and privacy of our customers data above everything else.',
      icon: Shield
    },
    {
      title: 'Innovation',
      description: 'We continuously invest in AI and machine learning to stay ahead of fraudsters.',
      icon: Target
    },
    {
      title: 'Customer Success',
      description: 'Our dedicated team ensures every customer achieves their verification goals.',
      icon: Users
    },
    {
      title: 'Global Compliance',
      description: 'We maintain the highest standards of compliance across all jurisdictions.',
      icon: Award
    }
  ]

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former security lead at Google with 15+ years in cybersecurity.',
      initials: 'SC'
    },
    {
      name: 'Michael Ross',
      role: 'CTO & Co-Founder',
      bio: 'AI researcher with PhD from MIT, previously built fraud detection at Stripe.',
      initials: 'MR'
    },
    {
      name: 'Emily Watson',
      role: 'COO',
      bio: 'Operations expert who scaled support at Zendesk and Intercom.',
      initials: 'EW'
    },
    {
      name: 'David Kim',
      role: 'Head of Engineering',
      bio: 'Led infrastructure teams at AWS and built scalable systems serving billions.',
      initials: 'DK'
    }
  ]

  const milestones = [
    { year: '2020', event: 'SecureID founded in San Francisco' },
    { year: '2021', event: 'Launched first AI-powered verification engine' },
    { year: '2022', event: 'Expanded to 50+ countries, reached 10K customers' },
    { year: '2023', event: 'Achieved SOC 2 Type II certification' },
    { year: '2024', event: 'Launched biometric verification platform' },
    { year: '2025', event: 'Processing 1M+ verifications daily' }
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
                <Link to="/pricing" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Pricing</Link>
                <Link to="/about" className="text-indigo-600 font-medium">About</Link>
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
              <Link to="/pricing" className="block py-2 text-gray-600 font-medium">Pricing</Link>
              <Link to="/about" className="block py-2 text-indigo-600 font-medium">About</Link>
              <hr className="border-gray-100" />
              <Link to="/register" className="block py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl text-center">Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
              About Us
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Building Trust in{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Digital Identity
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              SecureID was founded with a mission to make identity verification accessible, 
              secure, and seamless for businesses of all sizes. We believe that trust is the 
              foundation of every successful business relationship.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-indigo-600" />
                <p className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                To create a world where businesses can onboard customers with confidence, 
                knowing that every identity is verified with the highest standards of security 
                and compliance.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We combine cutting-edge AI technology with human expertise to deliver 
                verification solutions that are both powerful and easy to use.
              </p>
              <div className="flex items-center gap-4">
                <Link to="/careers" className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all">
                  Join Our Team
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
                alt="Our Team"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="flex gap-4 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">Key milestones in our growth</p>
          </div>
          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-indigo-600 rounded-full" />
                  {idx < milestones.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="text-lg font-bold text-indigo-600">{milestone.year}</span>
                  <p className="text-gray-900 mt-1">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">Meet the experts behind SecureID</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {member.initials}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                <p className="text-indigo-600 font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to work with us?</h2>
          <p className="text-indigo-100 mb-8">Join our team or partner with us to build the future of identity verification.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/careers" className="inline-flex items-center justify-center px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:shadow-xl transition-all">
              View Open Positions
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
