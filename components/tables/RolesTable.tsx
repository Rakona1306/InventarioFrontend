'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { RolInterface } from '@/interfaces/RolInterface';

export default function RoleTable({ titlesTable, roles }: { titlesTable: TableTitle[], roles: RolInterface[] }) {
  return (
    <table id='tabla_roles' className='hidden'>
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
          roles.map((rol: RolInterface) => (
            <tr key={`row-${rol.id}`}>
              <td className='w-full text-center'>{rol.id}</td>
              <td className='w-full text-center'>{rol.nombre}</td>
              <td className='w-full text-center'>{rol.total_usuarios ?? 0}</td>
              <td className='w-full text-center'>{rol.total_permisos ?? 0}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
