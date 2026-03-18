import { useState } from 'react'
import { 
  FileText, 
  Download, 
  Filter, 
  Search, 
  User,
  Shield,
  Lock
} from 'lucide-react'

interface AuditLog {
  id: string
  action: string
  user: string
  timestamp: string
  ip: string
  type: 'security' | 'document' | 'identity' | 'auth'
  status: 'success' | 'warning' | 'error'
}

export default function AuditLogs() {
  const [logs] = useState<AuditLog[]>([
    { id: '1', action: 'Document uploaded', user: 'john@techsol.com', timestamp: '2024-01-16 10:23:45', ip: '192.168.1.1', type: 'document', status: 'success' },
    { id: '2', action: 'Login attempt failed', user: 'unknown', timestamp: '2024-01-16 09:15:22', ip: '10.0.0.5', type: 'security', status: 'error' },
    { id: '3', action: '2FA enabled', user: 'jane@company.com', timestamp: '2024-01-16 08:45:10', ip: '192.168.1.2', type: 'security', status: 'success' },
    { id: '4', action: 'Identity updated', user: 'admin@secureid.com', timestamp: '2024-01-15 16:30:00', ip: '192.168.1.10', type: 'identity', status: 'success' },
    { id: '5', action: 'Password changed', user: 'john@techsol.com', timestamp: '2024-01-15 14:22:18', ip: '192.168.1.1', type: 'security', status: 'success' },
    { id: '6', action: 'Verification approved', user: 'admin@secureid.com', timestamp: '2024-01-15 11:00:05', ip: '192.168.1.10', type: 'identity', status: 'success' }
  ])
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'security': return Lock
      case 'document': return FileText
      case 'identity': return User
      case 'auth': return Shield
      default: return FileText
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800'
      case 'warning': return 'bg-yellow-100 text-yellow-800'
      case 'error': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredLogs = logs.filter(log => {
    const matchesFilter = filter === 'all' || log.type === filter
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         log.user.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
          <p className="text-gray-600">Track all activities and security events</p>
        </div>
        <button className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
          <Download className="h-4 w-4 mr-2" />
          Export Logs
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Types</option>
              <option value="security">Security</option>
              <option value="document">Document</option>
              <option value="identity">Identity</option>
              <option value="auth">Authentication</option>
            </select>
          </div>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Type</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Action</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Timestamp</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">IP Address</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredLogs.map((log) => {
                const TypeIcon = getTypeIcon(log.type)
                return (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="p-2 bg-primary-50 rounded-lg mr-3">
                          <TypeIcon className="h-4 w-4 text-primary-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-900 capitalize">{log.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">{log.action}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{log.user}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{log.timestamp}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{log.ip}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(log.status)}`}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">Showing {filteredLogs.length} of {logs.length} logs</p>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50" disabled>
            Previous
          </button>
          <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
