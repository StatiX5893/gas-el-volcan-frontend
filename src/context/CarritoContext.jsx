import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { useSesion } from './SesionContext.jsx'
import * as datos from '../data/carrito.js'

const CarritoContext = createContext(null)

export function CarritoProvider({ children }) {
  const { usuario } = useSesion()
  const usuarioId = usuario?.id ?? null
  const [carrito, setCarrito] = useState(datos.leerCarritoLocal)
  const [sincronizadoCon, setSincronizadoCon] = useState(null)
  const cola = useRef(Promise.resolve())

  useEffect(() => {
    let cancelado = false

    if (!usuarioId) {
      // Si el carrito era de una cuenta, no debe quedar visible al salir
      if (datos.duenoCarritoLocal()) {
        datos.guardarCarritoLocal([])
        setCarrito([])
      }
      setSincronizadoCon(null)
      return
    }

    datos.obtenerCarrito()
      .then((remoto) => {
        if (cancelado) return
        const esInvitado = !datos.duenoCarritoLocal()
        setCarrito((local) => (esInvitado ? datos.unirCarritos(remoto, local) : remoto))
        setSincronizadoCon(usuarioId)
      })
      .catch((error) => console.error('No se pudo cargar el carrito:', error))

    return () => { cancelado = true }
  }, [usuarioId])

  useEffect(() => {
    const sincronizado = usuarioId && sincronizadoCon === usuarioId
    datos.guardarCarritoLocal(carrito, sincronizado ? usuarioId : datos.duenoCarritoLocal())

    if (sincronizado) {
      // En cola para que un guardado antiguo no pise a uno nuevo
      cola.current = cola.current
        .then(() => datos.guardarCarrito(carrito))
        .catch((error) => console.error('No se pudo guardar el carrito:', error))
    }
  }, [carrito, usuarioId, sincronizadoCon])

  const valor = {
    carrito,
    agregarAlCarrito: (producto) => setCarrito((actual) => datos.agregarItem(actual, producto)),
    cambiarCantidad: (id, cambio) => setCarrito((actual) => datos.cambiarCantidadItem(actual, id, cambio)),
    eliminarDelCarrito: (indice) => setCarrito((actual) => datos.quitarItem(actual, indice)),
    vaciarCarrito: () => setCarrito([])
  }

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}

export const useCarrito = () => useContext(CarritoContext)
