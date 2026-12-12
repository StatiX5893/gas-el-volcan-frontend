import { apiRequest } from '../service/api.js'

// CRUD de productos. "peticion" se puede reemplazar en las pruebas.
export const listarProductos = (peticion = apiRequest) =>
  peticion('/productos', { auth: false })

export const crearProducto = (producto, peticion = apiRequest) =>
  peticion('/productos', { method: 'POST', body: producto })

export const actualizarProducto = (id, producto, peticion = apiRequest) =>
  peticion(`/productos/${id}`, { method: 'PUT', body: producto })

export const eliminarProducto = (id, peticion = apiRequest) =>
  peticion(`/productos/${id}`, { method: 'DELETE' })
