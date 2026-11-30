import { useState } from 'react'
import { Container, Card, Form, Button, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { iniciarSesionAPI } from '../service/api.js'

function Login({ iniciarSesion }) {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  const manejarIngreso = async (evento) => {
    evento.preventDefault()
    setError('')
    setCargando(true)

    try {
      const respuesta = await iniciarSesionAPI(correo.trim().toLowerCase(), clave)
      localStorage.setItem('gasToken', respuesta.token)

      const roles = {
        ADMIN: 'admin',
        VENDEDOR: 'vendedor',
        CLIENTE: 'cliente',
        REPARTIDOR: 'repartidor'
      }

      const usuario = {
        id: respuesta.usuarioId,
        run: respuesta.run,
        nombre: respuesta.nombre,
        correo: respuesta.correo,
        rol: roles[respuesta.rol] || respuesta.rol.toLowerCase()
      }

      iniciarSesion(usuario)

      if (usuario.rol === 'admin') {
        navigate('/admin/productos')
      } else if (usuario.rol === 'repartidor') {
        navigate('/repartidor')
      } else if (usuario.rol === 'vendedor') {
        navigate('/productos')
      } else {
        navigate('/')
      }
    } catch (errorIngreso) {
      setError(errorIngreso.message || 'Correo o contraseña incorrectos.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <Container className="py-5">
      <Card className="mx-auto shadow-sm" style={{ maxWidth: '480px' }}>
        <Card.Body className="p-4">
          <div className="text-center mb-4">
            <img
              src="/img/logovolcan.jpg"
              alt="Gas El Volcán"
              style={{ width: '100px' }}
            />
            <h1 className="h3 mt-3">Iniciar sesión</h1>
            <p>Ingresa para continuar.</p>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={manejarIngreso}>
            <Form.Group className="mb-3">
              <Form.Label>Correo electrónico</Form.Label>
              <Form.Control
                type="email"
                name="correo"
                value={correo}
                onChange={(evento) => {
                  setCorreo(evento.target.value)
                  setError('')
                }}
                maxLength={100}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                name="clave"
                value={clave}
                onChange={(evento) => {
                  setClave(evento.target.value)
                  setError('')
                }}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              variant="success"
              className="w-100"
              disabled={cargando}
            >
              {cargando ? 'Ingresando…' : 'Ingresar'}
            </Button>
          </Form>

          <p className="text-center mt-3 mb-0">
            ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
          </p>
        </Card.Body>
      </Card>
    </Container>
  )
}

export default Login