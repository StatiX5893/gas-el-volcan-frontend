
import { useState } from 'react'
import { validarDireccion } from '../utils/direccionDespacho.js'
import {
  Container,
  Card,
  Form,
  Button,
  Alert,
  Table,
  Badge,
  Row,
  Col
} from 'react-bootstrap'

const comunasPorRegion = {
  'Ñuble': [
    'Chillán',
    'Chillán Viejo',
    'Bulnes',
    'Quillón',
    'El Carmen',
    'Pinto',
    'San Ignacio'
  ],
  'Biobío': [
    'Los Ángeles',
    'Concepción'
  ],
  'La Araucanía': [
    'Temuco'
  ]
}

const formularioInicial = {
  run: '',
  nombre: '',
  apellidoPaterno: '',
  apellidoMaterno: '',
  correo: '',
  clave: '',
  region: '',
  comuna: '',
  calle: '',
  numero: '',
  departamento: '',
  referencia: '',
  rol: 'cliente'
}

const normalizarRun = (run) => {
  return run.replace(/[.\s-]/g, '').toUpperCase()
}

const validarRun = (run) => {
  const limpio = normalizarRun(run)

  if (!/^\d{7,8}[\dK]$/.test(limpio)) {
    return false
  }

  const cuerpo = limpio.slice(0, -1)
  const digitoVerificador = limpio.slice(-1)

  let suma = 0
  let multiplicador = 2

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1
  }

  const resultado = 11 - (suma % 11)

  const digitoCalculado =
    resultado === 11
      ? '0'
      : resultado === 10
        ? 'K'
        : String(resultado)

  return digitoVerificador === digitoCalculado
}

const validarNombre = (texto) => {
  return /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/.test(
    texto.trim()
  )
}

const validarCorreo = (correo) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.trim())
}

function AdminUsuarios({
  usuarios = [],
  crearUsuario,
  editarUsuario,
  eliminarUsuario
}) {
  const [formulario, setFormulario] = useState(formularioInicial)
  const [usuarioEditando, setUsuarioEditando] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const editando = usuarioEditando !== null

  const actualizarCampo = (evento) => {
    const { name, value } = evento.target

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
      ...(name === 'region' ? { comuna: '' } : {})
    }))

    setMensaje('')
    setError('')
  }

  const limpiarFormulario = () => {
    setFormulario({ ...formularioInicial })
    setUsuarioEditando(null)
    setError('')
  }

  const guardarUsuario = async (evento) => {
    evento.preventDefault()

    setMensaje('')
    setError('')

    const run = normalizarRun(formulario.run)
    const nombre = formulario.nombre.trim()
    const apellidoPaterno = formulario.apellidoPaterno.trim()
    const apellidoMaterno = formulario.apellidoMaterno.trim()
    const correo = formulario.correo.trim().toLowerCase()

    if (!validarRun(run)) {
      setError('Debes ingresar un RUN chileno válido, con su dígito verificador.')
      return
    }

    if (!nombre || !validarNombre(nombre)) {
      setError('El nombre debe contener solamente letras.')
      return
    }

    if (!apellidoPaterno || !validarNombre(apellidoPaterno)) {
      setError('El apellido paterno debe contener solamente letras.')
      return
    }

    if (!apellidoMaterno || !validarNombre(apellidoMaterno)) {
      setError('El apellido materno debe contener solamente letras.')
      return
    }

    if (!validarCorreo(correo)) {
      setError('Debes ingresar un correo electrónico válido.')
      return
    }

    if (!editando && !formulario.clave) {
      setError('Debes ingresar una contraseña.')
      return
    }

    if (
      formulario.clave &&
      (formulario.clave.length < 4 || formulario.clave.length > 10)
    ) {
      setError('La contraseña debe tener entre 4 y 10 caracteres.')
      return
    }

    if (!comunasPorRegion[formulario.region]) {
      setError('Debes seleccionar una región válida.')
      return
    }

    if (!comunasPorRegion[formulario.region].includes(formulario.comuna)) {
      setError('Debes seleccionar una comuna correspondiente a la región.')
      return
    }

    if (!['cliente', 'repartidor', 'vendedor'].includes(formulario.rol)) {
      setError('Debes seleccionar un tipo de cuenta válido.')
      return
    }

    if (formulario.rol === 'cliente') {
      const domicilio = validarDireccion(formulario)
      if (!domicilio.correcto) {
        setError(domicilio.mensaje)
        return
      }
    }

    const datosValidados = {
      ...formulario,
      run,
      nombre,
      apellidoPaterno,
      apellidoMaterno,
      correo
    }

    const resultado = editando
      ? await editarUsuario(usuarioEditando, datosValidados)
      : await crearUsuario(datosValidados)

    if (!resultado?.correcto) {
      setError(resultado?.mensaje || 'No se pudo guardar el usuario.')
      return
    }

    limpiarFormulario()
    setMensaje(resultado.mensaje || 'Usuario guardado correctamente.')
  }

  const comenzarEdicion = (usuario) => {
    setUsuarioEditando(usuario.run)

    setFormulario({
      run: usuario.run || '',
      nombre: usuario.nombre || '',
      apellidoPaterno: usuario.apellidoPaterno || '',
      apellidoMaterno: usuario.apellidoMaterno || '',
      correo: usuario.correo || '',
      clave: '',
      region: usuario.region || '',
      comuna: usuario.comuna || '',
      calle: usuario.calle || '',
      numero: usuario.numero || '',
      departamento: usuario.departamento || '',
      referencia: usuario.referencia || '',
      rol: usuario.rol || 'cliente'
    })

    setMensaje('')
    setError('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const confirmarEliminacion = async (usuario) => {
    const confirmar = window.confirm(
      `¿Estás seguro de eliminar la cuenta de ${usuario.nombre}?`
    )

    if (!confirmar) {
      return
    }

    const resultado = await eliminarUsuario(usuario.run)

    if (!resultado?.correcto) {
      setError(resultado?.mensaje || 'No se pudo eliminar el usuario.')
      return
    }

    if (usuarioEditando === usuario.run) {
      limpiarFormulario()
    }

    setError('')
    setMensaje(resultado.mensaje || 'Usuario eliminado correctamente.')
  }

  return (
    <Container className="py-4">
      <h1 className="mb-2">Administración de usuarios</h1>

      <p className="text-muted mb-4">
        Gestiona las cuentas de clientes y repartidores de Gas El Volcán.
      </p>

      {mensaje && (
        <Alert variant="success">
          {mensaje}
        </Alert>
      )}

      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      <Card className="shadow-sm mb-4">
        <Card.Header className="fw-bold">
          {editando ? 'Editar usuario' : 'Crear usuario'}
        </Card.Header>

        <Card.Body>
          <Form onSubmit={guardarUsuario}>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>RUN</Form.Label>
                  <Form.Control
                    name="run"
                    value={formulario.run}
                    onChange={actualizarCampo}
                    placeholder="12.345.678-9"
                    maxLength={12}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    name="nombre"
                    value={formulario.nombre}
                    onChange={actualizarCampo}
                    maxLength={50}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Apellido paterno</Form.Label>
                  <Form.Control
                    name="apellidoPaterno"
                    value={formulario.apellidoPaterno}
                    onChange={actualizarCampo}
                    maxLength={50}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Apellido materno</Form.Label>
                  <Form.Control
                    name="apellidoMaterno"
                    value={formulario.apellidoMaterno}
                    onChange={actualizarCampo}
                    maxLength={50}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Correo electrónico</Form.Label>
                  <Form.Control
                    type="email"
                    name="correo"
                    value={formulario.correo}
                    onChange={actualizarCampo}
                    placeholder="usuario@empresa.cl"
                    maxLength={100}
                    required
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>
                    {editando
                      ? 'Nueva contraseña (opcional)'
                      : 'Contraseña'}
                  </Form.Label>

                  <Form.Control
                    type="password"
                    name="clave"
                    value={formulario.clave}
                    onChange={actualizarCampo}
                    minLength={4}
                    maxLength={10}
                    required={!editando}
                    autoComplete="new-password"
                  />

                  {editando && (
                    <Form.Text>
                      Déjala vacía para conservar la contraseña actual.
                    </Form.Text>
                  )}
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Región</Form.Label>
                  <Form.Select
                    name="region"
                    value={formulario.region}
                    onChange={actualizarCampo}
                    required
                  >
                    <option value="">Seleccionar región</option>

                    {Object.keys(comunasPorRegion).map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Comuna</Form.Label>
                  <Form.Select
                    name="comuna"
                    value={formulario.comuna}
                    onChange={actualizarCampo}
                    disabled={!formulario.region}
                    required
                  >
                    <option value="">Selecciona una comuna</option>

                    {(comunasPorRegion[formulario.region] || []).map(
                      (comuna) => (
                        <option key={comuna} value={comuna}>
                          {comuna}
                        </option>
                      )
                    )}
                  </Form.Select>
                </Form.Group>
              </Col>

              {formulario.rol === 'cliente' && (
                <Col xs={12}>
                  <h3 className="h6">Domicilio del cliente</h3>
                  <p className="text-muted small">Completa la dirección que se usará para sus pedidos.</p>
                  <Row className="g-3">
                    <Col md={8}>
                      <Form.Group>
                        <Form.Label>Calle o avenida</Form.Label>
                        <Form.Control name="calle" value={formulario.calle} onChange={actualizarCampo} maxLength={120} required />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label>Número de casa</Form.Label>
                        <Form.Control name="numero" value={formulario.numero} onChange={actualizarCampo} maxLength={15} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Departamento / interior (opcional)</Form.Label>
                        <Form.Control name="departamento" value={formulario.departamento} onChange={actualizarCampo} maxLength={40} />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label>Referencia para despacho (opcional)</Form.Label>
                        <Form.Control name="referencia" value={formulario.referencia} onChange={actualizarCampo} maxLength={120} />
                      </Form.Group>
                    </Col>
                  </Row>
                </Col>
              )}

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Tipo de cuenta</Form.Label>
                  <Form.Select
                    name="rol"
                    value={formulario.rol}
                    onChange={actualizarCampo}
                    required
                  >
                    <option value="cliente">Cliente</option>
                    <option value="repartidor">Repartidor</option>
                    <option value="vendedor">Vendedor</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <Button type="submit" variant="success">
                {editando ? 'Guardar cambios' : 'Crear cuenta'}
              </Button>

              {editando && (
                <Button
                  type="button"
                  variant="outline-secondary"
                  onClick={limpiarFormulario}
                >
                  Cancelar edición
                </Button>
              )}
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="shadow-sm">
        <Card.Header className="fw-bold">
          Cuentas registradas ({usuarios.length})
        </Card.Header>

        <Card.Body>
          {usuarios.length === 0 ? (
            <Alert variant="info" className="mb-0">
              Todavía no hay cuentas registradas.
            </Alert>
          ) : (
            <div className="table-responsive">
              <Table striped hover className="align-middle">
                <thead>
                  <tr>
                    <th>RUN</th>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                  </tr>
                </thead>

                <tbody>
                  {usuarios.map((usuario) => (
                    <tr key={usuario.run}>
                      <td>{usuario.run}</td>

                      <td>
                        {usuario.nombre} {usuario.apellidoPaterno}
                      </td>

                      <td>{usuario.correo}</td>

                      <td>
                        <Badge
                          bg={
                            usuario.rol === 'repartidor'
                              ? 'primary'
                              : 'success'
                          }
                        >
                          {{ admin: 'Administrador', vendedor: 'Vendedor', repartidor: 'Repartidor' }[usuario.rol] || 'Cliente'}
                        </Badge>
                      </td>

                      <td>
                        <div className="d-flex gap-2">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            disabled={usuario.rol === 'admin'}
                            onClick={() => comenzarEdicion(usuario)}
                          >
                            Editar
                          </Button>

                          <Button
                            variant="outline-danger"
                            size="sm"
                            disabled={usuario.rol === 'admin'}
                            onClick={() => confirmarEliminacion(usuario)}
                          >
                            Eliminar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  )
}

export default AdminUsuarios
