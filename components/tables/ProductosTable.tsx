'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { Insumo } from '@/interfaces/InsumosInterface';

export default function ProductoTable({ titlesTable, productos }: { titlesTable: TableTitle[], productos: Insumo[] }) {
  return (
    <table id='tabla_producto' className='hidden'>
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
          productos.map((producto: Insumo) => (
            <tr key={`row-${producto.id}`}>
              <td className='w-full text-center'>{producto.id}</td>
              <td className='w-full text-center'>{producto.nombre}</td>
              <td className='w-full text-center'>{producto.descripcion}</td>
              <td>{producto.cantidad}</td>
              <td>{producto.categorias?.nombre}</td>
              <td>{producto.proveedor?.name}</td>
              <td>{producto.precio}</td>
              <td className='w-full text-center'>{parseToLocalTime(producto.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(producto.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
