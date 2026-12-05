'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { Usuario } from '@/interfaces/Usuario';

export default function UsuarioTable({ titlesTable, usuarios }: { titlesTable: TableTitle[], usuarios: Usuario[] }) {
  return (
    <table id='tabla_usuarios' className='hidden'>
      <thead>
        <tr>
          {titlesTable.map((title: TableTitle) => (
            <th
              className={`${title.className} w-full text-center font-logosperu font-bold text-white-main`}
              key={`titleTable-${title.nombre}`}
            >
              {title.nombre}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {
          usuarios.map((usuario: Usuario) => (
            <tr key={`row-${usuario.id}`}>
              <td className='w-full text-center'>{usuario.id}</td>
              <td>{usuario.nombres}</td>
              <td>{usuario.apellidos}</td>
              <td>{usuario.dni}</td>
              <td>{usuario.telefono}</td>
              <td>{usuario.email}</td>
              <td>{usuario.rol}</td>
              <td className='w-full text-center'>{parseToLocalTime(usuario.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(usuario.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
