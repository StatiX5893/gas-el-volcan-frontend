import { useCallback, useEffect, useState } from 'react'
import * as datos from '../data/pedidos.js'
import { validarDireccion } from '../utils/direccionDespacho.js'

export function usePedidos(usuario) {
  const [pedidos, setPedidos] = useState([])
  const [ultimoPedido, setUltimoPedido] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('ultimoPedidoGas'))
    } catch {
      return null
    }
  })

  const recargar = useCallback(() => {
    if (!usuario) {
      setPedidos([])
      return Promise.resolve()
    }
    return datos.listarPedidos()
      .then(setPedidos)
      .catch((error) => console.error('Error al cargar pedidos:', error))
  }, [usuario])

  useEffect(() => { recargar() }, [recargar])

  const ejecutar = async (accion, mensaje) => {
    try {
      await accion()
      await recargar()
      return { correcto: true, mensaje }
    } catch (error) {
      return { correcto: false, mensaje: error.message }
    }
  }

  const numeroDe = (id) => pedidos.find((pedido) => pedido.id === id)?.numero

  return {
    pedidos,
    ultimoPedido,
    finalizarCompra: async (carrito, simularFallo, metodoPago, direccion) => {
      const domicilio = validarDireccion(direccion)
      if (simularFallo || carrito.length === 0 || !domicilio.correcto) return false
      try {
        const pedido = await datos.crearPedido(carrito, metodoPago, domicilio.direccion)
        sessionStorage.setItem('ultimoPedidoGas', JSON.stringify(pedido))
        setUltimoPedido(pedido)
        recargar()
        return true
      } catch (error) {
        console.error('No se pudo crear el pedido:', error)
        return false
      }
    },
    asignarRepartidor: (id, run) =>
      ejecutar(() => datos.asignarRepartidor(numeroDe(id), run), 'Asignación actualizada correctamente.'),
    actualizarEstadoPedido: (id, estado) =>
      ejecutar(() => datos.cambiarEstado(numeroDe(id), estado), 'Estado del pedido actualizado correctamente.')
  }
}
