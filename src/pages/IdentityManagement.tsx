import { useState } from 'react'
import { Building, MapPin, Phone, Globe, Edit2, Save, CheckCircle, FileText } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

export default function IdentityManagement() {
  const { user, updateUser } = useAuthStore()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    company: user?.company || '',
    email: user?.email || '',
    address: '123 Business Street, Tech City',
    phone: '+1 (555) 123-4567',
    website: 'www.techsolutions.com',
    registrationNumber: 'BR-2024-001234',
    taxId: 'TAX-987654321'
  })

  const handleSave = () => {
    updateUser({ name: formData.name, company: formData.company })
    setEditing(false)
  }

  const InfoField = ({ icon: Icon, label, value, field }: { icon: LucideIcon, label: string, value: string, field: string }) => (
    <div className="flex items-start space-x-3">
      <div className="p-2 bg-primary-50 rounded-lg">
        <Icon className="h-5 w-5 text-primary-600" />
      </div>
      <div className="flex-1">
        <p className="text-sm text-gray-500">{label}</p>
        {editing ? (
          <input
            type="text"
            value={formData[field as keyof typeof formData]}
            onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
            className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          />
        ) : (
          <p className="font-medium text-gray-900">{value}</p>
        )}
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Identity Management</h1>
        <button
          onClick={() => editing ? handleSave() : setEditing(true)}
          className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${editing ? 'bg-primary-600 text-white hover:bg-primary-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          {editing ? <Save className="h-4 w-4 mr-2" /> : <Edit2 className="h-4 w-4 mr-2" />}
          {editing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-20 w-20 rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 flex items-center justify-center text-white text-3xl font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user?.name}</h2>
            <p className="text-gray-600">{user?.company}</p>
            <div className="flex items-center mt-2">
              <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-sm text-green-600">Account Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Business Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Building className="h-5 w-5 mr-2" />
          Business Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoField icon={Building} label="Company Name" value={formData.company} field="company" />
          <InfoField icon={MapPin} label="Business Address" value={formData.address} field="address" />
          <InfoField icon={Phone} label="Contact Phone" value={formData.phone} field="phone" />
          <InfoField icon={Globe} label="Website" value={formData.website} field="website" />
        </div>
      </div>

      {/* Legal Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Legal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoField icon={FileText} label="Registration Number" value={formData.registrationNumber} field="registrationNumber" />
          <InfoField icon={FileText} label="Tax ID" value={formData.taxId} field="taxId" />
        </div>
      </div>

      {/* Verification Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Status</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
              <span className="font-medium text-green-900">Email Verified</span>
            </div>
            <span className="text-sm text-green-600">Completed</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-yellow-600 mr-3" />
              <span className="font-medium text-yellow-900">Business Registration</span>
            </div>
            <span className="text-sm text-yellow-600">Under Review</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center">
              <FileText className="h-5 w-5 text-gray-400 mr-3" />
              <span className="font-medium text-gray-700">Director Identity</span>
            </div>
            <span className="text-sm text-gray-500">Pending</span>
          </div>
        </div>
      </div>
    </div>
  )
}
