'use client'

import React from 'react'
import { EditAndDeleteButtons } from '../../buttons/EditAndDeleteButtons';
import { useAdmin } from '../../../context/AdminContext';
import { ListUserInterface } from '@/interfaces/ListUserInterface';
import EliminarUsuario from './EliminarUsuario';
import { EditarUsuario } from './EditarUsuario';
import { VerUsuario } from './VerUsuario';

export default function ListaUsuarios({ usuarios, setUsuarios }: { usuarios: ListUserInterface[], setUsuarios: React.Dispatch<React.SetStateAction<ListUserInterface[]>> }) {
  const { setModalContent, openModal } = useAdmin()

  const handleEditarUsuario = (usuario: ListUserInterface) => {
    setModalContent(<EditarUsuario usuario={usuario} setUsuarios={setUsuarios} />);
    openModal();
  };
  const handleEliminarUsuario = (id: number) => {
    setModalContent(<EliminarUsuario id={id} />);
    openModal()
  }
  const handleViewUsuario = (usuario: ListUserInterface) => {
    setModalContent(<VerUsuario usuario={usuario} />)
    openModal()
  }


  return (
    <div className="w-full space-y-3 h-auto">
      {usuarios?.map((usuario: ListUserInterface, index: number) => (
        <div
        className={`w-full min-h-12 ${index % 2 === 0 ? 'bg-gray-200' : '' } hover:bg-gray-300 hover:font-bold transition-all duration-300 max-lg:flex max-lg:p-8 rounded-xl max-lg:mx-auto max-lg:bg-white-100/70 max-lg:shadow-lg max-lg:shadow-gray-400 max-lg:flex-col gap-5  lg:grid lg:grid-cols-12 text-black-main lg:text-black-700`}
          key={usuario.id}
        >
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center">
            <p className='lg:hidden font-bold'>Nombres Completos: </p>
            <p className="line-clamp-1 text-ellipsis lg:text-center text-sm">{`${usuario.names} ${usuario.last_names
              }`}</p>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Celular: </p>
            <p className="line-clamp-1 text-ellipsis truncate lg:text-center text-sm">{usuario.tel}</p>
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Email: </p>
            <p className="line-clamp-1 text-ellipsis truncate lg:text-center text-sm">{usuario.email}</p>
          </div>
          <div className="w-full lg:col-span-2 gap-3 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Estado: </p>
            {usuario.estado?.nombre === "Activo" ? (
              <p className="block rounded-full w-[102px] bg-green-100 px-5 py-1  font-medium text-center text-green-500">
                Activo
              </p>
            ) : (
              <p className="block rounded-full w-[102px] bg-red-100 px-5 py-1  font-medium text-center text-red-500">
                Inactivo
              </p>
            )}
          </div>
          <div className="w-full lg:col-span-2 flex max-lg:flex-col lg:items-center text-sm justify-center ">
            <p className='lg:hidden font-bold'>Rol: </p>
            <p className="line-clamp-1 text-ellipsis truncate lg:text-center text-sm">{usuario.roles?.name}</p>
          </div>
          <EditAndDeleteButtons
            onView={() => handleViewUsuario(usuario)}
            onEdit={() => handleEditarUsuario(usuario)}
            onDelete={() => handleEliminarUsuario(usuario.id || 0)}
          />
        </div>
      ))}
    </div>
  )
}
