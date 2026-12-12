import { useCallback, useEffect, useState } from 'react'
import * as datos from '../data/productos.js'

export function useProductos() {
  const [productos, setProductos] = useState([])

  const recargar = useCallback(() =>
    datos.listarProductos()
      .then(setProductos)
      .catch((error) => console.error('Error al cargar productos:', error)), [])

  useEffect(() => { recargar() }, [recargar])

  return {
    productos,
    recargar,
    crearProducto: async (producto) => { await datos.crearProducto(producto); await recargar() },
    actualizarProducto: async (id, producto) => { await datos.actualizarProducto(id, producto); await recargar() },
    eliminarProducto: async (id) => { await datos.eliminarProducto(id); await recargar() }
  }
}
