'use client'

import { CategoriaInterface } from '@/interfaces/CategoriaInterface';
import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';

export default function CategoriaTable({ titlesTable, categorias }: { titlesTable: TableTitle[], categorias: CategoriaInterface[] }) {
  return (
    <table id='tabla_categoria' className='hidden'>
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
          categorias.map((categoria: CategoriaInterface) => (
            <tr key={`row-${categoria.id}`}>
              <td className='w-full text-center'>{categoria.id}</td>
              <td className='w-full text-center'>{categoria.nombre}</td>
              <td className='w-full text-center'>{categoria.descripcion}</td>
              <td className='w-full text-center'>{parseToLocalTime(categoria.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(categoria.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
