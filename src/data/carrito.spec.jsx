import { agregarItem, cambiarCantidadItem, quitarItem, totalCarrito, unirCarritos, guardarCarrito } from './carrito.js'

describe('Datos - carrito', () => {
  const cilindro = { id: 1, nombre: 'Cilindro 5 kg', precio: 10000, descuento: 10 }

  it('agrega con el descuento aplicado y acumula la cantidad', () => {
    const carrito = agregarItem(agregarItem([], cilindro), cilindro)
    expect(carrito.length).toBe(1)
    expect(carrito[0].cantidad).toBe(2)
    expect(totalCarrito(carrito)).toBe(18000)
  })

  it('quita el producto cuando la cantidad llega a cero', () => {
    expect(cambiarCantidadItem(agregarItem([], cilindro), 1, -1)).toEqual([])
    expect(quitarItem(agregarItem([], cilindro), 0)).toEqual([])
  })

  it('une carritos sin duplicar productos', () => {
    const unidos = unirCarritos([{ id: 1, cantidad: 3 }], [{ id: 1, cantidad: 1 }, { id: 2, cantidad: 1 }])
    expect(unidos).toEqual([{ id: 1, cantidad: 3 }, { id: 2, cantidad: 1 }])
  })

  it('envía a la API solo ids y cantidades', () => {
    const peticion = jasmine.createSpy('peticion')
    guardarCarrito([{ id: 1, cantidad: 2, precio: 1 }], peticion)
    expect(peticion).toHaveBeenCalledWith('/carrito', {
      method: 'PUT',
      body: { items: [{ productoId: 1, cantidad: 2 }] }
    })
  })
})
