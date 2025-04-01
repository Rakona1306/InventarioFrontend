'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { RolInterface } from '@/interfaces/RolInterface';
import { Pagina } from '@/interfaces/MyInfoInterface';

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
              <td className='w-full text-center'>{rol.name}</td>
              <td className='w-full text-center'>
                [ {
                  rol.list_paginas?.map((pagina: Pagina, index: number) => (
                    <p key={`page-${pagina.id}`}>{pagina.nombre} { rol.list_paginas && rol.list_paginas.length - 1 !== index && ' | '}</p>
                  ))
                  
                } ]
              </td>
              <td className='w-full text-center'>{parseToLocalTime(rol.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(rol.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
