import AppRouter from './router/AppRouter'
import { ReservationsProvider } from './context/ReservationsContext'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <ReservationsProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ReservationsProvider>
  )
}

export default App
