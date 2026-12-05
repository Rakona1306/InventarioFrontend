'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AiFillBank } from "react-icons/ai"
import { BsAwardFill } from "react-icons/bs"
import { FaShoppingBag } from "react-icons/fa"
import { FaArrowRightArrowLeft, FaUsers } from "react-icons/fa6"
import { GiFruitBowl } from "react-icons/gi"
import { MdSell } from "react-icons/md"
import { TbCategoryFilled } from "react-icons/tb"

export function LinkDinamic(name: string) {
  const pathname = usePathname()

  if (name === 'USUARIOS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/usuarios"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} px-12 py-4 transition-all duration-500 `}
        >
          <span className={` ${pathname.includes(name) ? 'text-orange-600' : ''} text-2xl transition-colors duration-300`}>
            <FaUsers />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Usuarios</p>
        </Link>
      </li>
    )
  }
  else if (name === 'PRODUCTOS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/productos"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} transition-all duration-500 `}
          
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <GiFruitBowl />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Productos</p>
        </Link>
      </li>
    )
  }
  else if (name === 'ROLES') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/roles"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} transition-all duration-500 `}
          
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <BsAwardFill />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Roles</p>
        </Link>
      </li>
    )
  }
  else if (name === 'CATEGORIAS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/categorias"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} transition-all duration-500 `}
          
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <TbCategoryFilled />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Categorias</p>
        </Link>
      </li>
    )
  }
  else if (name === 'PROVEEDORES') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/proveedores"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} transition-all duration-500 `}
          
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <AiFillBank />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Proveedores</p>
        </Link>
      </li>
    )
  }
  else if (name === 'MOVIMIENTOS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/movimientos/compras"}
          className={`w-full flex items-center gap-3 group-hover:gap-5 px-12 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent' } py-4 transition-all duration-500 `}
          
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <FaArrowRightArrowLeft />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Movimientos</p>
        </Link>
      </li>
    )
  }
  else if (name === 'COMPRAS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/compras"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) && !pathname.includes('movimientos') ? 'bg-gray-100' : 'bg-transparent' } transition-all duration-500 `}          
        >
          <span className={` ${pathname.includes(name) && !pathname.includes('movimientos') ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <FaShoppingBag />
          </span>
          <p className={`${pathname.includes(name) && !pathname.includes('movimientos') ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Compras</p>
        </Link>
      </li>
    )
  }
  else if (name === 'SALIDAS') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/salidas"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 px-12 py-4 ${pathname.includes(name) && !pathname.includes('movimientos') ? 'bg-gray-100' : 'bg-transparent' } transition-all duration-500 `}
        
        >
          <span className={` ${pathname.includes(name) && !pathname.includes('movimientos') ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <MdSell />
          </span>
          <p className={`${pathname.includes(name) && !pathname.includes('movimientos') ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Salidas</p>
        </Link>
      </li>
    )
  }
}