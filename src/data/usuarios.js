import { apiRequest } from '../service/api.js'

const aFormatoApi = (datos) => ({ ...datos, rol: datos.rol.toUpperCase() })
const aFormatoVista = (usuario) => ({ ...usuario, rol: usuario.rol.toLowerCase() })

export const listarUsuarios = async (peticion = apiRequest) =>
  (await peticion('/usuarios')).map(aFormatoVista)

export const crearUsuario = (datos, peticion = apiRequest) =>
  peticion('/usuarios', { method: 'POST', body: aFormatoApi(datos) })

export const actualizarUsuario = (id, datos, peticion = apiRequest) =>
  peticion(`/usuarios/${id}`, { method: 'PUT', body: aFormatoApi(datos) })

export const eliminarUsuario = (id, peticion = apiRequest) =>
  peticion(`/usuarios/${id}`, { method: 'DELETE' })
