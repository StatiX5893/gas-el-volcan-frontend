import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import BarraSuperior from './components/BarraSuperior.jsx'
import Footer from './components/Footer.jsx'
import ProductList from './components/ProductList.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import Inicio from './pages/Inicio.jsx'
import DetalleProducto from './pages/DetalleProducto.jsx'
import ShoppingCart from './pages/ShoppingCart.jsx'
import CompraExitosa from './pages/CompraExitosa.jsx'
import CompraFallida from './pages/CompraFallida.jsx'
import Categorias from './pages/Categorias.jsx'
import Ofertas from './pages/Ofertas.jsx'
import Blog from './pages/Blog.jsx'
import ArticuloBlog from './pages/ArticuloBlog.jsx'
import Nosotros from './pages/Nosotros.jsx'
import Contacto from './pages/Contacto.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import MisPedidos from './pages/MisPedidos.jsx'
import AdminProductos from './pages/AdminProductos.jsx'
import AdminUsuarios from './pages/AdminUsuarios.jsx'
import AdminPedidos from './pages/AdminPedidos.jsx'
import PanelRepartidor from './pages/PanelRepartidor.jsx'
import { useSesion } from './context/SesionContext.jsx'
import { useCarrito } from './context/CarritoContext.jsx'
import { useProductos } from './hooks/useProductos.js'
import { usePedidos } from './hooks/usePedidos.js'
import { useUsuarios } from './hooks/useUsuarios.js'
import './estilos.css'

function App() {
  const { usuario, cargando, cerrarSesion } = useSesion()
  const { carrito, agregarAlCarrito, cambiarCantidad, eliminarDelCarrito, vaciarCarrito } = useCarrito()
  const { productos, recargar, crearProducto, actualizarProducto, eliminarProducto } = useProductos()
  const { pedidos, ultimoPedido, finalizarCompra, asignarRepartidor, actualizarEstadoPedido } = usePedidos(usuario)
  const { usuarios, crearUsuario, editarUsuario, eliminarUsuario } = useUsuarios(usuario?.rol === 'admin')

  if (cargando) return <p className="text-center py-5">Cargando sesión…</p>

  const comprar = async (...datosCompra) => {
    const correcto = await finalizarCompra(carrito, ...datosCompra)
    if (correcto) {
      vaciarCarrito()
      recargar() // actualiza el stock
    }
    return correcto
  }

  const protegida = (roles, pagina) => (
    <RutaProtegida usuario={usuario} roles={roles}>{pagina}</RutaProtegida>
  )
  const catalogo = { productos, agregarAlCarrito }

  return (
    <>
      <BarraSuperior />
      <Header carrito={carrito} usuario={usuario} cerrarSesion={cerrarSesion} />

      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Inicio {...catalogo} />} />
          <Route path="/productos" element={<ProductList {...catalogo} />} />
          <Route path="/productos/:id" element={<DetalleProducto {...catalogo} />} />
          <Route path="/categorias" element={<Categorias productos={productos} />} />
          <Route path="/ofertas" element={<Ofertas {...catalogo} />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:articulo" element={<ArticuloBlog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/carrito" element={
            <ShoppingCart
              key={usuario?.id ?? 'invitado'}
              carrito={carrito}
              usuario={usuario}
              eliminarDelCarrito={eliminarDelCarrito}
              cambiarCantidad={cambiarCantidad}
              finalizarCompra={comprar}
            />
          } />
          <Route path="/compra-exitosa" element={
            <CompraExitosa pedido={pedidos.find((p) => p.id === ultimoPedido?.id) || ultimoPedido} />
          } />
          <Route path="/compra-fallida" element={<CompraFallida />} />
          <Route path="/mis-pedidos" element={
            protegida(['cliente'], <MisPedidos pedidos={pedidos} usuario={usuario} />)
          } />
          <Route path="/repartidor" element={
            protegida(['repartidor'],
              <PanelRepartidor pedidos={pedidos} usuario={usuario} actualizarEstadoPedido={actualizarEstadoPedido} />)
          } />
          <Route path="/admin/productos" element={
            protegida(['admin'],
              <AdminProductos
                productos={productos}
                crearProducto={crearProducto}
                actualizarProducto={actualizarProducto}
                eliminarProducto={eliminarProducto}
              />)
          } />
          <Route path="/admin/usuarios" element={
            protegida(['admin'],
              <AdminUsuarios
                usuarios={usuarios}
                crearUsuario={crearUsuario}
                editarUsuario={editarUsuario}
                eliminarUsuario={eliminarUsuario}
              />)
          } />
          <Route path="/admin/pedidos" element={
            protegida(['admin', 'vendedor'],
              <AdminPedidos
                pedidos={pedidos}
                usuarios={usuarios}
                asignarRepartidor={asignarRepartidor}
                soloLectura={usuario?.rol === 'vendedor'}
              />)
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
