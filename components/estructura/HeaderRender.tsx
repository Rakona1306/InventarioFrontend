'use client'

import { useEffect, useState } from "react"
import { HiMenu } from "react-icons/hi"
import { Me } from "@/interfaces/MyInfoInterface"
import { Pagina } from "@/interfaces/MyInfoInterface";
import { LinkDinamic } from "../LinkDinamic";
import { FaPowerOff } from "react-icons/fa6";
import { apiURL } from "../../fonts/helper/global";
import { useRouter } from "next/navigation";

export function SectionsRender({ me }: { me: Me }) {
  const [openMenu, setOpenMenu] = useState(false)
  const router = useRouter()

  const handlerMenu = () => {
    setOpenMenu(!openMenu)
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

  useEffect(() => {
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024) {
        if (openMenu == false) return
        setOpenMenu(false)
      }
    })
  })
  // bg-gradient-to-t from-slate-500 to-slate-900
  return (
    <>
      <button
        title="Abrir menú"
        type="button"
        className="absolute p-1 bg-slate-900 z-50 top-0 -right-12 lg:hidden"
        onClick={handlerMenu}
      >
        <HiMenu size={40} color="white" />
      </button>
      <div className={`w-[280px] space-y-10 bg-menu h-full lg:relative lg:top-0 fixed top-20 ${openMenu ? '-left-[280px]' : 'left-0'} transition-all duration-600 overflow-y-auto`}>
        <ul className="mb-5 text-white-main">
          {
            me?.roles.list_paginas?.map((pagina: Pagina) => {
              return LinkDinamic(pagina.nombre || '')
            })
          }
        </ul>
        <div 
          onClick={logout}
          className="h-[100px] w-full  text-white-main flex items-center ps-12 text-lg hover:ps-14 transition-all duration-300 cursor-pointer group"
        >
          <span className="group-hover:text-rojo_section duration-300 transition-all"><FaPowerOff /></span>
          <p className="text-white-main ml-2 font-bold">Cerrar Sesión</p>
        </div>
      </div>
    </>
  )
}