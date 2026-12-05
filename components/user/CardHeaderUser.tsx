'use client'
import Link from 'next/link'
import React, { useState } from 'react'
import { FaSortDown, FaUser } from 'react-icons/fa6'
import { AnimatePresence, motion } from 'framer-motion'
import { MdLogout } from "react-icons/md";
import { useRouter } from 'next/navigation'
import { apiURL } from '../../fonts/helper/global'
import { Me } from '@/interfaces/MyInfoInterface'
import { GrUserManager } from 'react-icons/gr'
import { TbUserCode } from 'react-icons/tb'

export const CardHeaderUser = ({ me }: { me: Me }) => {
  const router = useRouter()
  const [userMenu, setUserMenu] = useState(false)
  const menuHandler = () => {
    setUserMenu(!userMenu)
  }
  const logout = () => {
    fetch(`${apiURL}/logout`, {
      method: 'POST',
      headers: {
        'Autorization': `Bearer ${localStorage.getItem('token')}`
      },
      credentials: 'include' 
    })
    router.push('/login')
  }

  return (
    <div className="w-fit flex items-center gap-3 p-1 relative">
      <Link
        href={""}
        className="flex bg-gray-500 p-3.5 rounded-main text-white-main text-xl"
      >
        <FaUser />
      </Link>
      <div className="flex flex-col gap-0.5">
        <p className="text-slate-800 ">{`${me?.usuario.nombres || 'Nombres'} ${me?.usuario.apellidos || ''}`}</p>
        <span className="text-gray-500 italic text-xs">
          {me?.usuario.rol || 'Rol'}
        </span>
      </div>
      <button title='boton' type="button" className="text-xl text-slate-800 ml-2" onClick={menuHandler}>
        <FaSortDown />
      </button>
      <AnimatePresence>
        {
          userMenu && (
            <motion.div
              exit={{ opacity: 0, x: 200 }}
              initial={{ opacity: 0, x: 200 }}
              animate={{ opacity: 1, x: 0 }}
              key={'wewcd,fmelde'}
              className='z-50 absolute right-0 border-2 border-black-main rounded-lg shadow-md shadow-black-main top-20 bg-white-main p-5 w-[270px] flex flex-col gap-3'
            >
              <h1 className='font-bold border-b-2 border-b-black-main pb-4'>Opciones del Usuario</h1>
              <a 
                href="https://api.whatsapp.com/send?phone=51987038024&text=Buenas%20%2C%20tengo%20una%20consulta%20"
                className='w-full flex gap-2 items-center hover:translate-x-1 transition-all duration-300'
              >
                <span className='text-orange-600'><GrUserManager size={29} /></span>
                <span>Ventas</span>
              </a>
              <a 
                href="https://api.whatsapp.com/send?phone=51982408652&text=Buenas%20%2C%20tengo%20una%20consulta%20"
                className='w-full flex gap-2 items-center hover:translate-x-1 transition-all duration-300'
              >
                <span className='text-orange-600'><TbUserCode size={29} /></span>
                <span>Soporte</span>
              </a>
              <button 
                onClick={logout}
                type='button' 
                className='w-full flex gap-2 items-center hover:translate-x-1 transition-all duration-300'
              >
                <span className='text-orange-600'><MdLogout size={29}/></span>
                <span>Cerrar Sesión</span>
              </button>
            </motion.div>
          )
        }
      </AnimatePresence>
    </div>
  )
}


