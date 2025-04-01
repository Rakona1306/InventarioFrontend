'use client'

import { TableTitle } from '@/interfaces/TableTitle';
import React from 'react'
import { parseToLocalTime } from '../../logic/parseToLocalTime';
import { ProveedorInterface } from '@/interfaces/ProveedorInterface';

export default function ProveedorTable({ titlesTable, proveedores }: { titlesTable: TableTitle[], proveedores: ProveedorInterface[] }) {
  return (
    <table id='tabla_proveedor' className='hidden'>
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
          proveedores.map((proveedor: ProveedorInterface) => (
            <tr key={`row-${proveedor.id}`}>
              <td className='w-full text-center'>{proveedor.id}</td>
              <td>{proveedor.name}</td>
              <td>{proveedor.phone}</td>
              <td>{proveedor.ruc}</td>
              <td>{proveedor.address}</td>
              <td className='w-full text-center'>{parseToLocalTime(proveedor.created_at)}</td>
              <td className='w-full text-center'>{parseToLocalTime(proveedor.updated_at)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}
