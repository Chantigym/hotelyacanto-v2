import { createContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

// Contraseña fija solo para esta demo — reemplazar por autenticación real antes de producción.
const ADMIN_PASSWORD = 'yacanto1917'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage('hotelyacanto_admin_session', false)

  const login = (password) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => setIsAuthenticated(false)

  return <AuthContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}
