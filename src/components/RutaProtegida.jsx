import { Navigate } from 'react-router-dom'

function RutaProtegida({ usuario, roles, children }) {
  return roles.includes(usuario?.rol) ? children : <Navigate to="/login" replace />
}

export default RutaProtegida
