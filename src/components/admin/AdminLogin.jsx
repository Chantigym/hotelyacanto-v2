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
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-pine-900 px-6 text-stone-50">
      <span className="pointer-events-none absolute left-6 top-6 h-10 w-10 border-l border-t border-brass-300/50 md:left-10 md:top-10" />
      <span className="pointer-events-none absolute bottom-6 right-6 h-10 w-10 border-b border-r border-brass-300/50 md:bottom-10 md:right-10" />

      <Container className="flex max-w-md animate-fade-up flex-col items-center gap-8 py-16 text-center opacity-0">
        <div className="flex h-14 w-14 items-center justify-center border border-brass-400/60">
          <Lock size={22} strokeWidth={1.5} className="text-brass-400" />
        </div>
        <div>
          <h1 className="font-display text-3xl">{hotelInfo.name}</h1>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-stone-300">Panel de administración</p>
        </div>
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4">
          <div className="group relative">
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Contraseña"
              className="w-full border border-stone-50/25 bg-transparent px-4 py-3 text-center text-sm text-stone-50 placeholder:text-stone-300 transition-colors duration-300 focus:border-stone-50/25 focus:outline-none"
            />
            <span className="pointer-events-none absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-brass-400 transition-all duration-300 ease-out group-focus-within:w-full" />
          </div>
          {error && <p className="animate-fade-up text-sm text-ember-400 opacity-0">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Ingresar
          </Button>
        </form>
        <a
          href="/"
          className="text-xs uppercase tracking-[0.3em] text-stone-400 transition-colors duration-300 hover:text-brass-300"
        >
          Volver al sitio
        </a>
      </Container>
    </div>
  )
}

export default AdminLogin
