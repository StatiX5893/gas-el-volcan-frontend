import { useCallback, useEffect, useState } from 'react'
import * as datos from '../data/usuarios.js'

export function useUsuarios(habilitado) {
  const [usuarios, setUsuarios] = useState([])

  const recargar = useCallback(() => {
    if (!habilitado) {
      setUsuarios([])
      return Promise.resolve()
    }
    return datos.listarUsuarios()
      .then(setUsuarios)
      .catch((error) => console.error('Error al cargar usuarios:', error))
  }, [habilitado])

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

  const idDe = (run) => usuarios.find((usuario) => usuario.run === run)?.id

  return {
    usuarios,
    crearUsuario: (nuevo) => ejecutar(() => datos.crearUsuario(nuevo), 'Cuenta creada correctamente.'),
    editarUsuario: (run, cambios) =>
      ejecutar(() => datos.actualizarUsuario(idDe(run), cambios), 'Cuenta actualizada correctamente.'),
    eliminarUsuario: (run) => ejecutar(() => datos.eliminarUsuario(idDe(run)), 'Cuenta eliminada correctamente.')
  }
}
