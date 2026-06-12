import { useState } from 'react'
import { Lock } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'
import Container from '../ui/Container'
import { hotelInfo } from '../../data/hotelInfo'

function AdminLogin() {
  const { login } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (login(password)) {
      setError('')
    } else {
      setError('Contraseña incorrecta.')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-pine-900 px-6 text-stone-50">
      <Container className="flex max-w-md flex-col items-center gap-8 py-16 text-center">
        <Lock size={32} className="text-brass-400" />
        <div>
          <h1 className="font-display text-3xl">{hotelInfo.name}</h1>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-stone-300">Panel de administración</p>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Contraseña"
            className="w-full border border-stone-50/30 bg-transparent px-4 py-3 text-center text-sm text-stone-50 placeholder:text-stone-300 focus:border-brass-400 focus:outline-none"
          />
          {error && <p className="text-sm text-ember-400">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Ingresar
          </Button>
        </form>
        <a href="/" className="text-xs uppercase tracking-[0.3em] text-stone-400 hover:text-brass-300">
          Volver al sitio
        </a>
      </Container>
    </div>
  )
}

export default AdminLogin
