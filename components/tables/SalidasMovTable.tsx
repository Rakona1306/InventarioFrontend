'use client'

import { SalidaInterface } from '@/interfaces/SalidaInterface';
import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';

export default function SalidaMovTable({ titlesTable, salidas }: { titlesTable: TableTitle[], salidas: SalidaInterface[] }) {
  return (
    <table id='tabla_salida' className='hidden'>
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
          salidas.map((salida: SalidaInterface) => (
            <tr key={`row-${salida.id}`}>
              <td className='w-full text-center'>{salida.id}</td>
              <td>{salida.id_producto}</td>
              <td>{salida.producto?.nombre}</td>
              <td>{salida.cantidad}</td>
              <td className='w-full text-center'>{parseToLocalTime(salida.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(salida.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
