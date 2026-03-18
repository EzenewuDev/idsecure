import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import IdentityManagement from './pages/IdentityManagement'
import DocumentVerification from './pages/DocumentVerification'
import VerificationStatus from './pages/VerificationStatus'
import SecuritySettings from './pages/SecuritySettings'
import AdminPanel from './pages/AdminPanel'
import AuditLogs from './pages/AuditLogs'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import About from './pages/About'

function App() {
  const { isAuthenticated, user } = useAuthStore()

  const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />
    }
    if (adminOnly && user?.role !== 'admin') {
      return <Navigate to="/dashboard" replace />
    }
    return <>{children}</>
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/identity" element={
            <ProtectedRoute>
              <IdentityManagement />
            </ProtectedRoute>
          } />
          <Route path="/verify" element={
            <ProtectedRoute>
              <DocumentVerification />
            </ProtectedRoute>
          } />
          <Route path="/status" element={
            <ProtectedRoute>
              <VerificationStatus />
            </ProtectedRoute>
          } />
          <Route path="/security" element={
            <ProtectedRoute>
              <SecuritySettings />
            </ProtectedRoute>
          } />
          <Route path="/audit-logs" element={
            <ProtectedRoute>
              <AuditLogs />
            </ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute adminOnly>
              <AdminPanel />
            </ProtectedRoute>
          } />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
