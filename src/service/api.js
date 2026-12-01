const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

export async function apiRequest(
  ruta,
  { method = 'GET', body, token = localStorage.getItem('gasToken') } = {}
) {
  const headers = {}

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    method,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  })

  const datos = await respuesta.json().catch(() => null)

  if (!respuesta.ok) {
    throw new Error(
      datos?.message || `Error ${respuesta.status} al llamar a la API`
    )
  }

  return datos
}

// Iniciar sesión
export function iniciarSesionAPI(correo, clave) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: { correo, clave },
    token: null
  })
}

// Registrar usuario
export function registrarUsuarioAPI(usuario) {
  return apiRequest('/auth/registro', {
    method: 'POST',
    body: usuario,
    token: null
  })
}

// Consultar productos sin autenticación
export function listarProductosAPI() {
  return apiRequest('/productos', {
    method: 'GET',
    token: null
  })
}