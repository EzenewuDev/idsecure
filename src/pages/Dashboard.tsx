import { 
  CheckCircle, 
  Clock, 
  FileText, 
  Shield, 
  AlertCircle,
  TrendingUp,
  Users,
  ArrowRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Dashboard() {
  const { user } = useAuthStore()

  const stats = [
    { 
      title: 'Verification Status', 
      value: user?.isVerified ? 'Verified' : 'Pending', 
      icon: Shield, 
      color: user?.isVerified ? 'text-green-600' : 'text-yellow-600',
      bgColor: user?.isVerified ? 'bg-green-50' : 'bg-yellow-50'
    },
    { 
      title: 'Documents', 
      value: '3/5', 
      icon: FileText, 
      color: 'text-primary-600',
      bgColor: 'bg-primary-50'
    },
    { 
      title: 'Trust Score', 
      value: '85%', 
      icon: TrendingUp, 
      color: 'text-secondary-600',
      bgColor: 'bg-secondary-50'
    },
    { 
      title: 'Team Members', 
      value: '2', 
      icon: Users, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    }
  ]

  const recentActivity = [
    { action: 'Document uploaded', doc: 'Business Registration', time: '2 hours ago', status: 'success' },
    { action: 'Verification started', doc: 'Tax ID Certificate', time: '1 day ago', status: 'pending' },
    { action: 'Identity updated', doc: 'Company Address', time: '3 days ago', status: 'success' }
  ]

  const nextSteps = user?.isVerified ? [] : [
    { step: 1, title: 'Upload Business Registration', desc: 'Required for verification', done: true },
    { step: 2, title: 'Submit Tax Documents', desc: 'Tax ID and certificates', done: true },
    { step: 3, title: 'Verify Director Identity', desc: 'Upload director documents', done: false },
    { step: 4, title: 'Complete KYC', desc: 'Final verification step', done: false }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}</p>
        </div>
        {!user?.isVerified && (
          <Link 
            to="/verify" 
            className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
          >
            Complete Verification
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Progress */}
        {!user?.isVerified && (
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Verification Progress</h2>
            <div className="space-y-4">
              {nextSteps.map((step) => (
                <div key={step.step} className="flex items-start space-x-4">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${step.done ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {step.done ? <CheckCircle className="h-5 w-5" /> : <span className="text-sm font-semibold">{step.step}</span>}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${step.done ? 'text-gray-900' : 'text-gray-700'}`}>{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.desc}</p>
                  </div>
                  {step.done && <CheckCircle className="h-5 w-5 text-green-500" />}
                </div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                Estimated verification time: 24-48 hours after all documents submitted
              </div>
            </div>
          </div>
        )}

        {user?.isVerified && (
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Identity Verified</h2>
                <p className="text-gray-600">Your business is fully verified and trusted</p>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start">
                <Shield className="h-5 w-5 text-green-600 mt-0.5 mr-3" />
                <div>
                  <p className="text-sm font-medium text-green-900">Verification Benefits</p>
                  <ul className="mt-2 text-sm text-green-700 space-y-1">
                    <li>Instant trust with partners and customers</li>
                    <li>Priority support access</li>
                    <li>Enhanced transaction limits</li>
                    <li>Verified badge on all interactions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start space-x-3">
                <div className={`p-2 rounded-full ${activity.status === 'success' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                  {activity.status === 'success' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Clock className="h-4 w-4 text-yellow-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.doc}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/audit-logs" className="mt-4 block text-center text-sm text-primary-600 hover:text-primary-700">
            View all activity
          </Link>
        </div>
      </div>

      {/* Alert Banner */}
      {!user?.isVerified && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start">
          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-yellow-900">Complete your verification</p>
            <p className="text-sm text-yellow-700 mt-1">
              Finish the verification process to unlock all features and build trust with your partners.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
