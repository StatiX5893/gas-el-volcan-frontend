import { crearProducto, actualizarProducto, eliminarProducto } from './productos.js'
import { listarUsuarios, crearUsuario } from './usuarios.js'
import { crearPedido } from './pedidos.js'
import { tokenExpirado } from './sesion.js'

const tokenCon = (exp) => `x.${btoa(JSON.stringify({ exp }))}.y`

describe('Datos - CRUD y sesión', () => {
  let peticion

  beforeEach(() => {
    peticion = jasmine.createSpy('peticion').and.resolveTo([])
  })

  it('usa el método HTTP correcto en el CRUD de productos', () => {
    crearProducto({ nombre: 'A' }, peticion)
    actualizarProducto(5, { nombre: 'B' }, peticion)
    eliminarProducto(5, peticion)
    expect(peticion.calls.allArgs().map(([ruta, op]) => `${op.method} ${ruta}`))
      .toEqual(['POST /productos', 'PUT /productos/5', 'DELETE /productos/5'])
  })

  it('traduce los roles entre la vista y la API', async () => {
    peticion.and.resolveTo([{ id: 1, rol: 'VENDEDOR' }])
    expect((await listarUsuarios(peticion))[0].rol).toBe('vendedor')
    crearUsuario({ rol: 'cliente' }, peticion)
    expect(peticion.calls.mostRecent().args[1].body.rol).toBe('CLIENTE')
  })

  it('no envía precios al crear un pedido', () => {
    crearPedido([{ id: 3, cantidad: 2, precio: 1 }], 'efectivo', {}, peticion)
    expect(peticion.calls.mostRecent().args[1].body.items).toEqual([{ productoId: 3, cantidad: 2 }])
  })

  it('detecta un token vencido, vigente o mal formado', () => {
    expect(tokenExpirado(tokenCon(100), 200000)).toBeTrue()
    expect(tokenExpirado(tokenCon(300), 200000)).toBeFalse()
    expect(tokenExpirado('basura')).toBeTrue()
  })
})
