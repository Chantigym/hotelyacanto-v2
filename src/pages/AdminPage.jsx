import { useAuth } from '../hooks/useAuth'
import AdminLogin from '../components/admin/AdminLogin'
import AdminDashboard from '../components/admin/AdminDashboard'

function AdminPage() {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? <AdminDashboard /> : <AdminLogin />
}

export default AdminPage
