
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function RutaAdmin() {
  const { estaAutenticado, esAdmin } = useAuth()

  if (!estaAutenticado) {
    return <Navigate to="/login" replace />
  }

  if (!esAdmin) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default RutaAdmin
