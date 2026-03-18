import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  company: string
  role: 'user' | 'admin' | 'verifier'
  isVerified: boolean
  twoFactorEnabled: boolean
  avatar?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (data: RegisterData) => Promise<boolean>
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

interface RegisterData {
  email: string
  password: string
  name: string
  company: string
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Simulated login
        if (email && password) {
          const mockUser: User = {
            id: '1',
            email,
            name: 'John Smith',
            company: 'Tech Solutions Ltd',
            role: email.includes('admin') ? 'admin' : 'user',
            isVerified: false,
            twoFactorEnabled: false,
            avatar: `https://ui-avatars.com/api/?name=John+Smith&background=4F46E5&color=fff`
          }
          set({ user: mockUser, isAuthenticated: true })
          return true
        }
        return false
      },
      
      register: async (data: RegisterData) => {
        if (data.email && data.password) {
          const mockUser: User = {
            id: '1',
            email: data.email,
            name: data.name,
            company: data.company,
            role: 'user',
            isVerified: false,
            twoFactorEnabled: false,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=4F46E5&color=fff`
          }
          set({ user: mockUser, isAuthenticated: true })
          return true
        }
        return false
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
      
      updateUser: (userData: Partial<User>) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null
        }))
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
)
