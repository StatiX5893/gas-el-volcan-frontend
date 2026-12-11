import { apiRequest } from '../service/api.js'

const CLAVE = 'carritoGas'
const CLAVE_DUENO = 'carritoGasDueno'

export const precioFinal = (producto) =>
  Math.round(Number(producto.precio) * (1 - Number(producto.descuento ?? 0) / 100))

// Funciones puras: reciben un carrito y devuelven uno nuevo
export function agregarItem(carrito, producto) {
  const precio = precioFinal(producto)
  if (carrito.some((item) => item.id === producto.id)) {
    return carrito.map((item) =>
      item.id === producto.id ? { ...item, precio, cantidad: item.cantidad + 1 } : item
    )
  }
  return [...carrito, { ...producto, precio, cantidad: 1 }]
}

export const cambiarCantidadItem = (carrito, id, cambio) =>
  carrito
    .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + cambio } : item))
    .filter((item) => item.cantidad > 0)

export const quitarItem = (carrito, indice) => carrito.filter((_, i) => i !== indice)

export const totalCarrito = (carrito) =>
  carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

// Une el carrito de invitado con el guardado en la cuenta
export function unirCarritos(remoto, local) {
  const unidos = new Map(remoto.map((item) => [item.id, item]))
  for (const item of local) {
    const previo = unidos.get(item.id)
    unidos.set(item.id, previo
      ? { ...previo, cantidad: Math.max(previo.cantidad, item.cantidad) }
      : item)
  }
  return [...unidos.values()]
}

// Persistencia local (invitados)
export function leerCarritoLocal() {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE) || '[]')
    return Array.isArray(datos)
      ? datos.filter((item) => item?.id && typeof item.precio === 'number' && item.cantidad > 0)
      : []
  } catch {
    return []
  }
}

export function guardarCarritoLocal(carrito, dueno = null) {
  localStorage.setItem(CLAVE, JSON.stringify(carrito))
  if (dueno) localStorage.setItem(CLAVE_DUENO, String(dueno))
  else localStorage.removeItem(CLAVE_DUENO)
}

export const duenoCarritoLocal = () => localStorage.getItem(CLAVE_DUENO)

// Persistencia remota (usuarios con sesión)
export const obtenerCarrito = (peticion = apiRequest) => peticion('/carrito')

export const guardarCarrito = (carrito, peticion = apiRequest) =>
  peticion('/carrito', {
    method: 'PUT',
    body: { items: carrito.map(({ id, cantidad }) => ({ productoId: id, cantidad })) }
  })
