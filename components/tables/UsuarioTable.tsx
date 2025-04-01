'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { ListUserInterface } from '@/interfaces/ListUserInterface';

export default function UsuarioTable({ titlesTable, usuarios }: { titlesTable: TableTitle[], usuarios: ListUserInterface[] }) {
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
          usuarios.map((usuario: ListUserInterface) => (
            <tr key={`row-${usuario.id}`}>
              <td className='w-full text-center'>{usuario.id}</td>
              <td>{usuario.names}</td>
              <td>{usuario.last_names}</td>
              <td>{usuario.dni}</td>
              <td>{usuario.tel}</td>
              <td>{usuario.email}</td>
              <td>{usuario.roles?.name}</td>
              <td className='w-full text-center'>{parseToLocalTime(usuario.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(usuario.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
