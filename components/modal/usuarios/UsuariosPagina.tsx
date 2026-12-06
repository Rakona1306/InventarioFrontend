'use client'

import { UsersResponse } from '@/interfaces/ListUserInterface'
import { Pagination, Stack } from '@mui/material';
import React, { useEffect, useState } from 'react'
import { ButtonOpenModal } from '../../buttons/ButtonOpenModal';
import { motion } from 'framer-motion';
import { AgregarUsuarios } from './AgregarUsuarios';
import { useRouter } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';
import ListaUsuarios from './ListaUsuarios';
import { TableTitle } from '@/interfaces/TableTitle';
import { RiFileExcel2Fill } from 'react-icons/ri';
import UsuarioTable from '../../tables/UsuarioTable';
import useExcel from '../../../hooks/useExcel';
import { Usuario } from '@/interfaces/Usuario';
import { claseInput } from '../../crud/CrudPagina';

const RolesTable: TableTitle[] = [
  { nombre: "ID Usuario", className: "lg:col-span-1" },
  { nombre: "Nombres", className: "lg:col-span-2" },
  { nombre: "Apellidos", className: "lg:col-span-2" },
  { nombre: "DNI", className: "lg:col-span-2" },
  { nombre: "Celular", className: "lg:col-span-2" },
  { nombre: "Email", className: "lg:col-span-2 " },
  { nombre: "Rol", className: "lg:col-span-2 " },
  { nombre: "Fecha de Creación", className: "lg:col-span-2 " },
  { nombre: "Fecha de Actualización", className: "lg:col-span-2 " },
];

export default function UsuariosPagina({ usuariosData, roles, buscar, idRole }: {
  usuariosData: UsersResponse
  roles?: { id: number, nombre: string }[]
  buscar?: string
  idRole?: string
}) {
  const router = useRouter()
  const { handleExcel } = useExcel()

  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosData.usuarios || [])
  const [texto, setTexto] = useState(buscar || '')
  // Al cambiar de página el server page trae datos nuevos: resincroniza el estado local
  useEffect(() => { setUsuarios(usuariosData.usuarios || []) }, [usuariosData])
  function nextPage(e: React.ChangeEvent<unknown>, value: number) {
    // /dashboard/usuarios/{id} es la ficha del usuario; la página va por query
    const params = new URLSearchParams()
    params.set('page', String(value))
    if (buscar) params.set('buscar', buscar)
    if (idRole) params.set('id_role', idRole)
    router.push(`/dashboard/usuarios?${params.toString()}`)
  }
  function updateFiltro(cambios: Record<string, string>) {
    const params = new URLSearchParams()
    const estado = { buscar: texto, id_role: idRole || '', ...cambios }
    if (estado.buscar) params.set('buscar', estado.buscar)
    if (estado.id_role) params.set('id_role', estado.id_role)
    router.push(`/dashboard/usuarios${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <>
      <div className="w-full mt-14 lg:mt-0 flex max-lg:px-2 items-center mb-3 justify-between">
        <div className="w-fit flex items-center gap-6">
          <motion.h2
            className="text-2xl font-bold font-logosperu"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Usuarios
          </motion.h2>
        </div>
        <div className='flex gap-2 items-center'>
          <button
            type="button"
            onClick={() => handleExcel('tabla_usuarios', 'tabla_usuarios')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <UsuarioTable usuarios={usuarios} titlesTable={RolesTable} />
          <ButtonOpenModal modal={<AgregarUsuarios />} text="Agregar usuario" />
        </div>
      </div>
      <div className="w-full flex gap-3 max-lg:px-2 mb-3 md:flex-row flex-col">
        <form className="flex w-full" onSubmit={(e) => { e.preventDefault(); updateFiltro({ buscar: texto }) }}>
          <input
            type="text" value={texto} onChange={(e) => setTexto(e.target.value)}
            placeholder="Nombre, apellido, DNI o email"
            className="px-2 py-2 border-2 rounded-s-xl border-black-main text-sm w-full"
          />
          <button type="submit" title="Buscar" className="px-3 border-2 border-s-0 rounded-e-xl bg-rojo_section border-black-main flex items-center">
            <FaSearch color="white" />
          </button>
        </form>
        <select
          value={idRole || ''}
          onChange={(e) => updateFiltro({ id_role: e.target.value })}
          className={`${claseInput} md:w-64`}
        >
          <option value="">Todos los roles</option>
          {roles?.map((r) => <option key={r.id} value={r.id}>{r.nombre}</option>)}
        </select>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full space-y-4"
      >
        <ListaUsuarios usuarios={usuarios} setUsuarios={setUsuarios} />
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={usuariosData.pagination.totalPages} page={usuariosData.pagination.page} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}
