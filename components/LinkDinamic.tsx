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

  if (name === 'usuarios') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/usuarios/1"}
          className={`w-full flex items-center group-hover:gap-5 gap-3 ${pathname.includes(name) ? 'bg-gray-100' : 'bg-transparent'} px-12 py-4 transition-all duration-500 `}
        >
          <span className={` ${pathname.includes(name) ? 'text-red-600' : ''} text-2xl transition-colors duration-300`}>
            <FaUsers />
          </span>
          <p className={`${pathname.includes(name) ? 'text-black-900' : ''} text-lg font-bold transition-colors duration-300`}>Usuarios</p>
        </Link>
      </li>
    )
  }
  else if (name === 'productos') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/productos/1"}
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
  else if (name === 'roles') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/roles/1"}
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
  else if (name === 'categorias') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/categorias/1"}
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
  else if (name === 'proveedores') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/proveedores/1"}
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
  else if (name === 'movimientos') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/movimientos/compras/1"}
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
  else if (name === 'compras') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/compras/1"}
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
  else if (name === 'salidas') {
    return (
      <li key={name} className="group">
        <Link
          href={"/dashboard/salidas/1"}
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