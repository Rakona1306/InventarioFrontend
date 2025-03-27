'use client'

import { useEffect, useState } from "react"
import { HiMenu } from "react-icons/hi"
import { Me } from "@/interfaces/MyInfoInterface"
import { Pagina } from "@/interfaces/MyInfoInterface";
import { LinkDinamic } from "../LinkDinamic";
import { GrUserManager } from "react-icons/gr";
import { TbUserCode } from "react-icons/tb";
import { FaPowerOff } from "react-icons/fa6";
import { apiAuth } from "../../fonts/helper/global";
import { config } from "@/config/config";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function SectionsRender({ me }: { me: Me }) {
  const [openMenu, setOpenMenu] = useState(false)
  const router = useRouter()

  const handlerMenu = () => {
    setOpenMenu(!openMenu)
  }

  const logout = async () => {
    const response = await apiAuth.post(`${config.apiUrl}/logout`)
    if (response.status === 200) {
      toast.success(response.data.message)
      router.push('/login')
    }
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
      <div className={`w-[280px] bg-menu h-full lg:relative lg:top-0 fixed top-20 ${openMenu ? '-left-[280px]' : 'left-0'} transition-all duration-600 overflow-y-auto`}>
        <ul className="mb-5 text-white-main">
          {
            me?.roles.list_paginas?.map((pagina: Pagina) => {
              return LinkDinamic(pagina.nombre || '')
            })
          }
        </ul>
        <div
          onClick={() => {
            logout()
          }}
          className="text-rojo_section w-full px-12 flex gap-2 items-center cursor-pointer"
        >
          <FaPowerOff size={22} />
          <span className="text-lg font-medium text-white-100 hover:text-white-300 transition-colors duration-200">Cerrar Sesión</span>
        </div>
        <div className="w-full h-[200px] p-3">
          <section className="w-full h-full bg-rojo_section text-white-main rounded-xl p-3 space-y-3">
            <div className="space-y-3">
              <div className="text-menu flex gap-2 items-center font-bold font-logosperu">
                <GrUserManager size={29} /> <span>Ventas:</span>
              </div>
              <div className="font-medium">
                +51 987 038 024
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-menu flex gap-2 items-center font-bold font-logosperu">
                <TbUserCode size={29} /> <span>Soporte: </span>
              </div>
              <div className="font-medium">
                +51 982 408 652
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}