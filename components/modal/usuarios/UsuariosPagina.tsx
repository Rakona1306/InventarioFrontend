'use client'

import { ListUserInterface, UsersResponse } from '@/interfaces/ListUserInterface'
import { Pagination, Stack } from '@mui/material';
import React, { useState } from 'react'
import { HeadTablePC } from '../../dashboard/table/HeadTablePC';
import { ButtonOpenModal } from '../../buttons/ButtonOpenModal';
import { motion } from 'framer-motion';
import { AgregarUsuarios } from './AgregarUsuarios';
import { useRouter } from 'next/navigation';
import ListaUsuarios from './ListaUsuarios';
import { TableTitle } from '@/interfaces/TableTitle';
import { RiFileExcel2Fill } from 'react-icons/ri';
import UsuarioTable from '../../tables/UsuarioTable';
import useExcel from '../../../hooks/useExcel';

const ItemsUsuariosTable: TableTitle[] = [
  { nombre: "Nombre Completo", className: "lg:col-span-2" },
  { nombre: "Celular", className: "lg:col-span-2" },
  { nombre: "Email", className: "lg:col-span-2 " },
  { nombre: "Estado", className: "lg:col-span-2 " },
  { nombre: "Rol", className: "lg:col-span-2 " },
];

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

export default function UsuariosPagina({ usuariosData }: { usuariosData: UsersResponse }) {
  const router = useRouter()
  const { handleExcel } = useExcel()

  const [usuarios, setUsuarios] = useState<ListUserInterface[]>(usuariosData.users)
  function nextPage(e: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/usuarios/${value}`)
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
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full bg-white-main overflow-x-auto hover:shadow-xl hover:shadow-gray-400 rounded-xl duration-300 transition-all"
      >
        <HeadTablePC
          titlesTable={ItemsUsuariosTable}
          className="mb-6 flex gap-5 bg-gradient-to-b from-red-500 to-red-600 xl:grid-cols-12 text-white-main border-b py-5 max-lg:hidden rounded-t-xl"
        />
        <div className='w-full min-h-[45dvh] bg-white-main px-3'>
          <ListaUsuarios usuarios={usuarios} setUsuarios={setUsuarios} />
        </div>
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={usuariosData.totalPages} page={usuariosData.currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}
