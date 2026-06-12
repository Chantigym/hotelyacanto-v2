import AppRouter from './router/AppRouter'
import { ReservationsProvider } from './context/ReservationsContext'
import { AuthProvider } from './context/AuthContext'
import CustomCursor from './components/ui/CustomCursor'

function App() {
  return (
    <ReservationsProvider>
      <AuthProvider>
        <CustomCursor />
        <AppRouter />
      </AuthProvider>
    </ReservationsProvider>
  )
}

export default App
