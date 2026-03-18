import { CheckCircle, Clock, AlertCircle, FileText, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function VerificationStatus() {
  const { user } = useAuthStore()

  const verificationSteps = [
    {
      id: 1,
      title: 'Account Created',
      description: 'Your business account has been successfully created',
      status: 'completed',
      date: 'Jan 10, 2024',
      icon: CheckCircle
    },
    {
      id: 2,
      title: 'Email Verification',
      description: 'Email address verified successfully',
      status: 'completed',
      date: 'Jan 10, 2024',
      icon: CheckCircle
    },
    {
      id: 3,
      title: 'Business Registration',
      description: 'Business registration document submitted and verified',
      status: 'completed',
      date: 'Jan 15, 2024',
      icon: CheckCircle
    },
    {
      id: 4,
      title: 'Tax Documents',
      description: 'Tax ID certificate under review by our verification team',
      status: 'in_progress',
      date: 'In Progress',
      icon: Clock
    },
    {
      id: 5,
      title: 'Director Identity',
      description: 'Director ID verification pending submission',
      status: 'pending',
      date: 'Pending',
      icon: AlertCircle
    },
    {
      id: 6,
      title: 'Final Approval',
      description: 'Complete verification and receive verified badge',
      status: 'pending',
      date: 'Pending',
      icon: AlertCircle
    }
  ]

  const getStatusStyles = (status: string) => {
    switch (status) {
      case 'completed':
        return {
          bg: 'bg-green-50',
          border: 'border-green-200',
          icon: 'text-green-600',
          text: 'text-green-800'
        }
      case 'in_progress':
        return {
          bg: 'bg-yellow-50',
          border: 'border-yellow-200',
          icon: 'text-yellow-600',
          text: 'text-yellow-800'
        }
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          icon: 'text-gray-400',
          text: 'text-gray-600'
        }
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Verification Status</h1>
        <p className="text-gray-600">Track your verification progress</p>
      </div>

      {/* Status Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Overall Progress</h2>
            <p className="text-gray-600 mt-1">3 of 6 steps completed</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary-600">50%</div>
            <p className="text-sm text-gray-500">Complete</p>
          </div>
        </div>
        <div className="mt-4 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-primary-600 w-1/2 rounded-full" />
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Verification Timeline</h2>
        <div className="space-y-4">
          {verificationSteps.map((step) => {
            const styles = getStatusStyles(step.status)
            return (
              <div key={step.id} className={`flex items-start space-x-4 p-4 rounded-lg border ${styles.bg} ${styles.border}`}>
                <div className={`p-2 rounded-full bg-white ${styles.icon}`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold ${styles.text}`}>{step.title}</h3>
                    <span className="text-sm text-gray-500">{step.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Action Card */}
      {!user?.isVerified && (
        <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-primary-100 rounded-lg">
              <FileText className="h-6 w-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-primary-900">Complete Your Verification</h3>
              <p className="text-sm text-primary-700 mt-1">
                Upload the remaining documents to get fully verified and unlock all features.
              </p>
              <Link 
                to="/verify" 
                className="inline-flex items-center mt-3 text-primary-600 font-medium hover:text-primary-700"
              >
                Upload Documents
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Help Section */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
        <p className="text-sm text-gray-600 mb-4">
          If you have questions about the verification process, our support team is here to help.
        </p>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            Contact Support
          </button>
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
            View FAQ
          </button>
        </div>
      </div>
    </div>
  )
}
