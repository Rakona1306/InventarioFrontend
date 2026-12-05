'use client'

import React from 'react'
import { useAdmin } from '../../../context/AdminContext';
import { ListUserInterface } from '@/interfaces/ListUserInterface';
import EliminarUsuario from './EliminarUsuario';
import { EditarUsuario } from './EditarUsuario';
import { Usuario } from '@/interfaces/Usuario';
import { AccionIcono, Columna, rutas, Tabla } from '../../tabla/Tabla';

const columnas: Columna[] = [
  { label: 'Nombre completo', render: (u) => `${u.nombres} ${u.apellidos}`, href: (u) => rutas.usuario(u.id) },
  { label: 'DNI', key: 'dni' },
  { label: 'Celular', key: 'telefono' },
  { label: 'Email', key: 'email' },
  { label: 'Edad', key: 'edad', tipo: 'num' },
  { label: 'Rol', key: 'rol', href: (u) => rutas.rol(u.id_role) },
]

export default function ListaUsuarios({ usuarios, setUsuarios }: { usuarios: Usuario[], setUsuarios: React.Dispatch<React.SetStateAction<Usuario[]>> }) {
  const { setModalContent, openModal } = useAdmin()
  const abrir = (c: React.ReactNode) => { setModalContent(c); openModal() }

  return (
    <Tabla
      columnas={columnas}
      filas={usuarios}
      vacio="Aún no hay usuarios. Usa “Agregar usuario” para registrar el primero."
      verHref={(u) => rutas.usuario(u.id)}
      acciones={(u) => (
        <>
          <AccionIcono tipo="editar" onClick={() => abrir(<EditarUsuario usuario={u as ListUserInterface} setUsuarios={setUsuarios as unknown as React.Dispatch<React.SetStateAction<ListUserInterface[]>>} />)} />
          <AccionIcono tipo="eliminar" onClick={() => abrir(<EliminarUsuario id={u.id} />)} />
        </>
      )}
    />
  )
}
