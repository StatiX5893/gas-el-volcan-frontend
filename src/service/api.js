import { leerSesion, guardarSesion, borrarSesion, crearSesion, tokenExpirado } from '../data/sesion.js'

const API_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) ||
  'http://localhost:8080/api/v1'

export const EVENTO_SESION_EXPIRADA = 'sesion-expirada'

let renovacionEnCurso = null

function expirarSesion() {
  borrarSesion()
  window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA))
}

async function enviar(ruta, { method, body, token }) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  return fetch(`${API_URL}${ruta}`, {
    method,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  })
}

async function leerRespuesta(respuesta) {
  const datos = await respuesta.json().catch(() => null)
  if (!respuesta.ok) {
    throw new Error(
      datos?.message || datos?.detail || `Error ${respuesta.status} al llamar a la API`
    )
  }
  return datos
}

// Solo una renovación a la vez: el refresh token se usa una única vez
export function renovarSesion() {
  renovacionEnCurso ??= (async () => {
    const sesion = leerSesion()
    if (!sesion?.refreshToken) return null

    const respuesta = await enviar('/auth/refresh', {
      method: 'POST',
      body: { refreshToken: sesion.refreshToken }
    })

    if (!respuesta.ok) {
      if (respuesta.status === 401) expirarSesion()
      return null
    }

    const nueva = crearSesion(await respuesta.json())
    guardarSesion(nueva)
    return nueva
  })().finally(() => {
    renovacionEnCurso = null
  })

  return renovacionEnCurso
}

export async function apiRequest(ruta, { method = 'GET', body, auth = true } = {}) {
  let sesion = auth ? leerSesion() : null

  if (sesion && tokenExpirado(sesion.token)) {
    sesion = await renovarSesion()
    if (!sesion) throw new Error('Tu sesión expiró. Inicia sesión nuevamente.')
  }

  let respuesta = await enviar(ruta, { method, body, token: sesion?.token })

  if (respuesta.status === 401 && sesion) {
    sesion = await renovarSesion()
    if (sesion) respuesta = await enviar(ruta, { method, body, token: sesion.token })
  }

  return leerRespuesta(respuesta)
}

export function iniciarSesionAPI(correo, clave) {
  return apiRequest('/auth/login', { method: 'POST', body: { correo, clave }, auth: false })
}

export function registrarUsuarioAPI(usuario) {
  return apiRequest('/auth/registro', { method: 'POST', body: usuario, auth: false })
}

export function cerrarSesionAPI(refreshToken) {
  return apiRequest('/auth/logout', { method: 'POST', body: { refreshToken }, auth: false })
}
