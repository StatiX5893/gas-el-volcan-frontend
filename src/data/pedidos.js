import { apiRequest } from '../service/api.js'

export const listarPedidos = (peticion = apiRequest) => peticion('/pedidos')

export const crearPedido = (carrito, metodoPago, direccion, peticion = apiRequest) =>
  peticion('/pedidos', {
    method: 'POST',
    body: {
      // Solo ids y cantidades: el precio y el total los calcula el servidor
      items: carrito.map(({ id, cantidad }) => ({ productoId: id, cantidad })),
      metodoPago,
      direccion
    }
  })

export const asignarRepartidor = (numero, repartidorRun, peticion = apiRequest) =>
  peticion(`/pedidos/${numero}/repartidor`, { method: 'PUT', body: { repartidorRun } })

export const cambiarEstado = (numero, estado, peticion = apiRequest) =>
  peticion(`/pedidos/${numero}/estado`, { method: 'PUT', body: { estado } })
