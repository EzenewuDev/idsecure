import { useState, useEffect } from 'react'
import { Shield, Fingerprint, Sparkles } from 'lucide-react'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + Math.random() * 12
      })
    }, 120)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/30 rounded-full mix-blend-screen filter blur-3xl animate-blob" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-indigo-600/30 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
      </div>

      <div className="relative text-center z-10 px-4">
        {/* Premium Logo Animation */}
        <div className="relative mb-12 mx-auto w-32 h-32">
          {/* Spinning Outer Rings */}
          <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
            <div className="absolute inset-0 border-2 border-purple-400/20 rounded-2xl" />
          </div>
          <div className="absolute -inset-3 animate-[spin_15s_linear_infinite_reverse]">
            <div className="absolute inset-0 border border-dashed border-pink-400/20 rounded-3xl" />
          </div>
          
          {/* Pulsing Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/50 via-pink-500/50 to-indigo-500/50 rounded-2xl blur-xl animate-pulse" />
          
          {/* Main Logo */}
          <div className="relative w-full h-full bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/30 border border-white/10">
            <div className="relative">
              <Shield className="w-16 h-16 text-white drop-shadow-lg" strokeWidth={1.5} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Fingerprint className="w-7 h-7 text-white/90" />
              </div>
            </div>
          </div>
          
          {/* Orbiting Particle */}
          <div className="absolute inset-0 animate-[spin_4s_linear_infinite]">
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          </div>
        </div>

        {/* Brand Name with Glow */}
        <div className="relative mb-4">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200 tracking-tight drop-shadow-2xl">
            SecureID
          </h1>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl opacity-30 -z-10" />
        </div>
        
        {/* Tagline */}
        <p className="text-purple-200/70 text-sm mb-10 font-medium tracking-widest uppercase flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          Enterprise Identity Verification
          <Sparkles className="w-4 h-4 text-yellow-400" />
        </p>

        {/* Premium Progress Bar */}
        <div className="w-72 h-2 bg-white/5 rounded-full mx-auto mb-6 overflow-hidden backdrop-blur-sm border border-white/10">
          <div 
            className="h-full bg-gradient-to-r from-purple-400 via-pink-400 via-indigo-400 to-purple-400 rounded-full transition-all duration-300 ease-out shadow-[0_0_20px_rgba(168,85,247,0.5)]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        
        {/* Dynamic Status Text */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]" />
          <p className="text-white/70 text-sm font-medium">
            {progress < 25 ? 'Initializing secure protocols...' : 
             progress < 50 ? 'Loading authentication modules...' : 
             progress < 75 ? 'Verifying encryption standards...' : 
             progress < 90 ? 'Connecting to secure servers...' :
             'Launching dashboard...'}
          </p>
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-[10px] text-white/50 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1.5 font-medium">
            🔒 256-bit SSL
          </span>
          <span className="text-[10px] text-white/50 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1.5 font-medium">
            ✅ GDPR Ready
          </span>
          <span className="text-[10px] text-white/50 border border-white/10 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1.5 font-medium">
            🛡️ SOC 2 Type II
          </span>
        </div>
      </div>
    </div>
  )
}
