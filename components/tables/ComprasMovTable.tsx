'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { CompraInterface } from '@/interfaces/CompraInterface';

export default function ComprasMovTable({ titlesTable, compras }: { titlesTable: TableTitle[], compras: CompraInterface[] }) {
  return (
    <table id='tabla_compra' className='hidden'>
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
          compras.map((compra: CompraInterface) => (
            <tr key={`row-${compra.id}`}>
              <td className='w-full text-center'>{compra.id}</td>
              <td>{compra.id_producto}</td>
              <td>{compra.producto?.nombre}</td>
              <td>{compra.cantidad}</td>
              <td>{compra.total}</td>
              <td>{compra.comprobante}</td>
              <td>{parseToLocalTime(compra.fecha_ingreso)}</td>
              <td>{parseToLocalTime(compra.fecha_vencimiento)}</td>
              <td>{compra.vida_utiles_dias}</td>
              <td className='w-full text-center'>{parseToLocalTime(compra.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(compra.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
