import { createContext, useContext, useEffect, useState } from 'react'
import { iniciarSesionAPI, cerrarSesionAPI, renovarSesion, EVENTO_SESION_EXPIRADA } from '../service/api.js'
import { leerSesion, guardarSesion, borrarSesion, crearSesion, tokenExpirado } from '../data/sesion.js'

const SesionContext = createContext(null)

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(() => leerSesion()?.usuario ?? null)
  const [cargando, setCargando] = useState(() => {
    const sesion = leerSesion()
    return Boolean(sesion) && tokenExpirado(sesion.token)
  })

  useEffect(() => {
    const alExpirar = () => setUsuario(null)
    window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar)

    // Al recargar con el token vencido se intenta renovar antes de mostrar rutas
    if (cargando) {
      renovarSesion()
        .then((sesion) => setUsuario(sesion?.usuario ?? null))
        .catch(() => setUsuario(null))
        .finally(() => setCargando(false))
    }

    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
  }, [cargando])

  const iniciarSesion = async (correo, clave) => {
    const sesion = crearSesion(await iniciarSesionAPI(correo, clave))
    guardarSesion(sesion)
    setUsuario(sesion.usuario)
    return sesion.usuario
  }

  const cerrarSesion = () => {
    const refreshToken = leerSesion()?.refreshToken
    borrarSesion()
    setUsuario(null)
    if (refreshToken) cerrarSesionAPI(refreshToken).catch(() => {})
  }

  return (
    <SesionContext.Provider value={{ usuario, cargando, iniciarSesion, cerrarSesion }}>
      {children}
    </SesionContext.Provider>
  )
}

export const useSesion = () => useContext(SesionContext)
