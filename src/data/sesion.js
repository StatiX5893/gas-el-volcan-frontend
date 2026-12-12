const CLAVE = 'sesionGas'

const ROLES = {
  ADMIN: 'admin',
  VENDEDOR: 'vendedor',
  CLIENTE: 'cliente',
  REPARTIDOR: 'repartidor'
}

// Lee la fecha de expiración (exp) que viene dentro del JWT
export function tokenExpirado(token, ahora = Date.now()) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const { exp } = JSON.parse(atob(base64))
    return typeof exp !== 'number' || exp * 1000 <= ahora
  } catch {
    return true
  }
}

export function crearSesion(respuesta) {
  return {
    token: respuesta.token,
    refreshToken: respuesta.refreshToken,
    usuario: {
      id: respuesta.usuarioId,
      run: respuesta.run,
      nombre: respuesta.nombre,
      apellidoPaterno: respuesta.apellidoPaterno,
      correo: respuesta.correo,
      region: respuesta.region,
      comuna: respuesta.comuna,
      calle: respuesta.calle,
      numero: respuesta.numero,
      departamento: respuesta.departamento,
      referencia: respuesta.referencia,
      rol: ROLES[respuesta.rol]
    }
  }
}

export function leerSesion() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE))
  } catch {
    return null
  }
}

export function guardarSesion(sesion) {
  localStorage.setItem(CLAVE, JSON.stringify(sesion))
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE)
}
