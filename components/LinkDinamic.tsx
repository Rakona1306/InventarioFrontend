'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import { AiFillBank } from "react-icons/ai"
import { BsAwardFill } from "react-icons/bs"
import { FaShoppingBag } from "react-icons/fa"
import { FaArrowRightArrowLeft, FaUsers } from "react-icons/fa6"
import { GiFruitBowl } from "react-icons/gi"
import { MdSell } from "react-icons/md"
import { TbCategoryFilled } from "react-icons/tb"

export function LinkDinamic(name: string) {
  const initialValues = {
    productos: false,
    usuarios: false,
    roles: false,
    proveedores: false,
    categorias: false,
    compras: false,
    salidas: false,
    movimientos: false
  }

  let defualtValues = initialValues

  const handleColor = (section: string) => {
    if (section === 'movimientos') {
      defualtValues = initialValues
      defualtValues.movimientos = true
    } else if (section === 'productos') {
      defualtValues = initialValues
      defualtValues.productos = true
    } else if (section === 'roles') {
      defualtValues = initialValues
      defualtValues.roles = true
    } else if (section === 'categorias') {
      defualtValues = initialValues
      defualtValues.categorias = true
    } else if (section === 'proveedores') {
      defualtValues = initialValues
      defualtValues.proveedores = true
    } else if (section === 'compras') {
      defualtValues = initialValues
      defualtValues.compras = true
    } else if (section === 'salidas') {
      defualtValues = initialValues
      defualtValues.salidas = true
    } else if (section === 'usuarios') {
      defualtValues = initialValues
      defualtValues.usuarios = true
    }
  }

  useEffect(() => {
    if (window.location.pathname.includes('movimientos')) {
      defualtValues = initialValues
      defualtValues.movimientos = true
    } else if (window.location.pathname.includes('productos')) {
      defualtValues = initialValues
      defualtValues.productos = true
    } else if (window.location.pathname.includes('roles')) {
      defualtValues = initialValues
      defualtValues.roles = true
    } else if (window.location.pathname.includes('categorias')) {
      defualtValues = initialValues
      defualtValues.categorias = true
    } else if (window.location.pathname.includes('proveedores')) {
      defualtValues = initialValues
      defualtValues.proveedores = true
    } else if (window.location.pathname.includes('compras')) {
      defualtValues = initialValues
      defualtValues.compras = true
    } else if (window.location.pathname.includes('salidas')) {
      defualtValues = initialValues
      defualtValues.salidas = true
    } else if (window.location.pathname.includes('usuarios')) {
      defualtValues = initialValues
      defualtValues.usuarios = true
    }
  }, [location.pathname])

  if (name === 'usuarios') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/usuarios/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.usuarios ? 'text-rojo_section' : ''}`}
          onClick={() => { handleColor('usuarios') }}
        >
          <span className="text-2xl">
            <FaUsers />
          </span>
          <p className="text-lg font-bold">Usuarios</p>
        </Link>
      </li>
    )
  }
  if (name === 'productos') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/productos/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.productos ? 'text-rojo_section' : ''}`}
          onClick={() => { handleColor('productos') }}
        >
          <span className="text-2xl">
            <GiFruitBowl />
          </span>
          <p className="text-lg font-bold">Productos</p>
        </Link>
      </li>
    )
  }
  if (name === 'roles') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/roles/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.roles ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('roles') }}
        >
          <span className="text-2xl">
            <BsAwardFill />
          </span>
          <p className="text-lg font-bold">Roles</p>
        </Link>
      </li>
    )
  }
  if (name === 'categorias') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/categorias/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.categorias ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('categorias') }}
        >
          <span className="text-2xl">
            <TbCategoryFilled />
          </span>
          <p className="text-lg font-bold">Categorias</p>
        </Link>
      </li>
    )
  }
  if (name === 'proveedores') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/proveedores/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.proveedores ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('proveedores') }}
        >
          <span className="text-2xl">
            <AiFillBank />
          </span>
          <p className="text-lg font-bold">Proveedores</p>
        </Link>
      </li>
    )
  }
  if (name === 'compras') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/compras/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.compras ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('compras') }}
        >
          <span className="text-2xl">
            <FaShoppingBag />
          </span>
          <p className="text-lg font-bold">Compras</p>
        </Link>
      </li>
    )
  }
  if (name === 'salidas') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/salidas/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.salidas ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('salidas') }}
        >
          <span className="text-2xl">
            <MdSell />
          </span>
          <p className="text-lg font-bold">Salidas</p>
        </Link>
      </li>
    )
  }
  if (name === 'movimientos') {
    return (
      <li key={name}>
        <Link
          href={"/dashboard/movimientos/compras/1"}
          className={`w-full flex items-center gap-3 px-12 py-4 hover:bg-gray-600 transition-colors duration-500 ${defualtValues.movimientos ? 'text-rojo_section' : ''} `}
          onClick={() => { handleColor('movimientos') }}
        >
          <span className="text-2xl">
            <FaArrowRightArrowLeft />
          </span>
          <p className="text-lg font-bold">Movimientos</p>
        </Link>
      </li>
    )
  }
}