import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, File, CheckCircle, AlertCircle, X, FileText } from 'lucide-react'

interface Document {
  id: string
  name: string
  type: string
  size: string
  status: 'uploaded' | 'processing' | 'verified' | 'rejected'
  uploadedAt: string
}

export default function DocumentVerification() {
  const [documents, setDocuments] = useState<Document[]>([
    { id: '1', name: 'Business_Registration.pdf', type: 'PDF', size: '2.4 MB', status: 'verified', uploadedAt: '2024-01-15' },
    { id: '2', name: 'Tax_ID_Certificate.pdf', type: 'PDF', size: '1.8 MB', status: 'processing', uploadedAt: '2024-01-16' }
  ])
  const [uploading, setUploading] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploading(true)
    // Simulate upload
    setTimeout(() => {
      const newDocs = acceptedFiles.map((file, idx) => ({
        id: Date.now().toString() + idx,
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE',
        size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
        status: 'uploaded' as const,
        uploadedAt: new Date().toISOString().split('T')[0]
      }))
      setDocuments(prev => [...newDocs, ...prev])
      setUploading(false)
    }, 1500)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.png', '.jpg', '.jpeg']
    }
  })

  const removeDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'text-green-600 bg-green-50'
      case 'processing': return 'text-yellow-600 bg-yellow-50'
      case 'rejected': return 'text-red-600 bg-red-50'
      default: return 'text-blue-600 bg-blue-50'
    }
  }

  const requiredDocs = [
    { name: 'Business Registration Certificate', status: 'completed', desc: 'Official company registration document' },
    { name: 'Tax Identification Document', status: 'pending', desc: 'Tax ID or VAT registration certificate' },
    { name: 'Proof of Address', status: 'pending', desc: 'Utility bill or bank statement (last 3 months)' },
    { name: 'Director ID Verification', status: 'pending', desc: 'Passport or government-issued ID' }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Document Verification</h1>
        <p className="text-gray-600">Upload and verify your business documents</p>
      </div>

      {/* Upload Area */}
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 hover:border-gray-400'}`}
      >
        <input {...getInputProps()} />
        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        {uploading ? (
          <p className="text-gray-600">Uploading...</p>
        ) : isDragActive ? (
          <p className="text-primary-600 font-medium">Drop the files here...</p>
        ) : (
          <>
            <p className="text-gray-700 font-medium mb-2">Drag & drop files here, or click to select</p>
            <p className="text-sm text-gray-500">Support PDF, PNG, JPG up to 10MB each</p>
          </>
        )}
      </div>

      {/* Required Documents Checklist */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Required Documents</h2>
        <div className="space-y-3">
          {requiredDocs.map((doc, idx) => (
            <div key={idx} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
              <div className={`mt-0.5 ${doc.status === 'completed' ? 'text-green-500' : 'text-gray-400'}`}>
                <CheckCircle className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className={`font-medium ${doc.status === 'completed' ? 'text-gray-900' : 'text-gray-700'}`}>{doc.name}</p>
                <p className="text-sm text-gray-500">{doc.desc}</p>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${doc.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                {doc.status === 'completed' ? 'Done' : 'Required'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Uploaded Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Uploaded Documents</h2>
        {documents.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <FileText className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No documents uploaded yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg">
                    <File className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{doc.name}</p>
                    <p className="text-sm text-gray-500">{doc.type} • {doc.size} • {doc.uploadedAt}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(doc.status)}`}>
                    {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                  </span>
                  <button 
                    onClick={() => removeDocument(doc.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Security Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start">
        <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-blue-900">Secure Document Handling</p>
          <p className="text-sm text-blue-700 mt-1">
            All documents are encrypted and stored securely. We comply with GDPR and data protection regulations.
            Documents are only used for verification purposes.
          </p>
        </div>
      </div>
    </div>
  )
}
