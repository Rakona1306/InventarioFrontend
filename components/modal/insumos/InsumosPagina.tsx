'use client'

import { ButtonOpenModal } from "../../buttons/ButtonOpenModal"
import { HeadTablePC } from "../../dashboard/table/HeadTablePC"
import { Pagination, Stack } from "@mui/material"
import { Insumo, InsumosResponse } from "@/interfaces/InsumosInterface"
import { useRouter } from "next/navigation"
import { AgregarInsumo } from "./AgregarInsumo"
import React, { useEffect, useState } from "react"
import ListInsumos from "./ListInsumos"
import { TableTitle } from "@/interfaces/TableTitle"
import { FaSearch } from "react-icons/fa"
import { ProveedorInterface } from "@/interfaces/ProveedorInterface"
import { CategoriaInterface } from "@/interfaces/CategoriaInterface"
import { motion } from "framer-motion"
import useExcel from "../../../hooks/useExcel"
import { RiFileExcel2Fill } from "react-icons/ri"
import ProductoTable from "../../tables/ProductosTable"

const ItemsInsumosTable: TableTitle[] = [
  { nombre: "Código", className: "lg:col-span-1" },
  { nombre: "Nombre", className: "lg:col-span-2" },
  { nombre: "Cantidad", className: "lg:col-span-1" },
  { nombre: "Proveedor", className: "lg:col-span-2" },
  { nombre: "Categoría", className: "lg:col-span-2" },
  { nombre: "Fecha de Registro", className: "lg:col-span-2 " },
];

const ProductoTables: TableTitle[] = [
  { nombre: "Código", className: "lg:col-span-1" },
  { nombre: "Nombre", className: "lg:col-span-2" },
  { nombre: "Descripción", className: "lg:col-span-2" },
  { nombre: "Cantidad", className: "lg:col-span-1" },
  { nombre: "Categoría", className: "lg:col-span-2" },
  { nombre: "Proveedor", className: "lg:col-span-2" },
  { nombre: "Precio", className: "lg:col-span-1" },
  { nombre: "Fecha de Registro", className: "lg:col-span-2 " },
  { nombre: "Fecha de Actualización", className: "lg:col-span-2 " },
];

export default function InsumosPagina({ insumosData, nombreProducto, proveedoresData, categoriasData, nombreCategoria, nombreProveedor, nombreOrden }: { insumosData: InsumosResponse, nombreProducto?: string, proveedoresData: ProveedorInterface[], categoriasData: CategoriaInterface[], nombreCategoria?: string, nombreProveedor?: string, nombreOrden?: string }) {
  const router = useRouter()
  const [insumos, setInsumos] = useState<Insumo[]>(insumosData.insumos)
  const [orden, setOrden] = useState<string>(nombreOrden || 'desc')
  const [nombreBusqueda, setNombreBusqueda] = useState(nombreProducto || '')
  const [categoriaBusqueda, setCategoriaBusqueda] = useState<string>(nombreCategoria || '')
  const [proveedorBusqueda, setProveedorBusqueda] = useState<string>(nombreProveedor || '')
  const [currentPage, setCurrentPage] = useState<number>(insumosData.currentPage)

  const { handleExcel } = useExcel()

  useEffect(() => {
    setInsumos(insumosData.insumos);
    setCurrentPage(insumosData.currentPage);
  }, [insumosData]);


  const updateQuery = (newPage?: number, newNombre?: string, newProveedor?: string, newCategoria?: string, newOrden?: string) => {
    const path = '/dashboard/productos/1';
    const queryParams = new URLSearchParams();

    if (newPage && newPage > 1) {
      queryParams.set('page', newPage.toString());
    } else if (newPage === 1) {
      // No need to add page=1
    }

    if (newNombre && newNombre !== 'todos' && newNombre !== '') {
      queryParams.set('nombre', newNombre);
    }

    if (newProveedor && newProveedor !== 'todos' && newProveedor !== '') {
      queryParams.set('proveedor', newProveedor);
    }

    if (newCategoria && newCategoria !== 'todos' && newCategoria !== '') {
      queryParams.set('categoria', newCategoria);
    }

    if (newOrden && (newOrden === 'asc' || newOrden === 'desc')) {
      queryParams.set('orden', newOrden);
    }

    const queryString = queryParams.toString();
    router.push(`${path}${queryString ? `?${queryString}` : ''}`);
  };

  const handleCategoriaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevaCategoria = e.target.value;
    setCategoriaBusqueda(nuevaCategoria);
    setCurrentPage(1);
    updateQuery(1, nombreBusqueda, proveedorBusqueda, nuevaCategoria, orden);
  };

  const handleProveedorChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoProveedor = e.target.value;
    setProveedorBusqueda(nuevoProveedor);
    setCurrentPage(1);
    updateQuery(1, nombreBusqueda, nuevoProveedor, categoriaBusqueda, orden);
  };

  const handleOrdenChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoOrden = e.target.value;
    setOrden(nuevoOrden);
    setCurrentPage(1);
    updateQuery(1, nombreBusqueda, proveedorBusqueda, categoriaBusqueda, nuevoOrden);
  };

  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    setCurrentPage(value);
    updateQuery(value, nombreBusqueda, proveedorBusqueda, categoriaBusqueda, orden);
  }

  function buscarProducto() {
    setCurrentPage(1);
    updateQuery(1, nombreBusqueda, proveedorBusqueda, categoriaBusqueda, orden);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      buscarProducto();
    }
  }

  /*
  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/insumos/${value}`)
  }
  function buscarProducto() {
    if (nombre === '') {
      router.push(`/dashboard/productos/1`)
    }
    router.push(`/dashboard/productos/1/${nombre}`)
  }
  /*
  async function handleSearch () {
    apiAuth.get
  }
  */
  return (
    <>
      <div className="w-full mt-14 lg:mt-0 flex max-lg:px-2 items-center mb-3 justify-between">
        <div className="w-fit flex gap-6 flex-col">
          <motion.h2
            className="text-2xl font-bold font-logosperu"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Productos
          </motion.h2>
        </div>
        <div className="flex gap-3 items-center">
          <button
            type="button"
            onClick={() => handleExcel('tabla_producto', 'tabla_producto')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <ProductoTable productos={insumos} titlesTable={ProductoTables} />
          <ButtonOpenModal modal={<AgregarInsumo />} text="Agregar Producto" />
        </div>
      </div>
      <div className="w-full py-4 flex gap-3 justify-evenly flex-col xl:flex-row">
        <div className="w-full flex gap-3 md:flex-row flex-col">
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-2 w-full group"
          >
            <label htmlFor="search" className="group-hover:font-bold transition-all duration-300">Buscar Producto: </label>
            <div className="flex">
              <input
                type="text"
                name="search"
                id="search"
                value={nombreBusqueda}
                className="px-2 py-2 border-2 rounded-s-xl border-black-main text-sm w-full"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setNombreBusqueda(e.target.value);
                }}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button"
                title="Buscar"
                className="px-2 py-1 border-2 border-s-0 rounded-e-xl bg-rojo_section border-black-main flex justify-center items-center"
                onClick={buscarProducto}
              >
                <FaSearch size={20} color="white" />
              </button>
            </div>
          </motion.section>
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label htmlFor="" className="group-hover:font-bold transition-all duration-300">Buscar por Categorías</label>
            <select
              name="categoria"
              id="categoria"
              className="py-2 px-2 rounded-lg border-2 border-black-800"
              title="Buscar por categoría"
              value={categoriaBusqueda}
              onChange={handleCategoriaChange}
            >
              <option value="">Elija una categoría</option>
              {
                categoriasData?.map((categoria) => (
                  <option key={categoria.id} value={categoria.nombre}>
                    {categoria.nombre}
                  </option>
                ))
              }
            </select>
          </motion.section>
        </div>

        <div className="flex w-full gap-3 md:flex-row flex-col">
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label htmlFor="" className="group-hover:font-bold transition-all duration-300">Buscar por Proveedores</label>
            <select
              name="proveedor"
              id="proveedor"
              title="Buscar por proveedor"
              className="py-2 px-2 rounded-lg border-2 border-black-800"
              value={proveedorBusqueda}
              onChange={handleProveedorChange}
            >
              <option value="">Elija un proveedor</option>
              {
                proveedoresData?.map((proveedor) => (
                  <option key={proveedor.id} value={proveedor.name}>
                    {proveedor.name}
                  </option>
                ))
              }
            </select>
          </motion.section>

          <motion.section
            className="w-full flex flex-col gap-2 group"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{ duration: 0.3 }}
          >
            <label htmlFor="orden" className="group-hover:font-bold transition-all duration-300">Orden de la Cantidad: </label>
            <select
              name="orden"
              id="orden"
              className="py-2 px-2 rounded-lg border-2 border-black-800"
              value={orden}
              onChange={handleOrdenChange}
            >
              <option value="asc">Ascendente</option>
              <option value="desc">Descendente</option>
            </select>
          </motion.section>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full bg-white-main overflow-x-auto hover:shadow-xl hover:shadow-gray-400 rounded-xl transition-all duration-300"
      >
        <HeadTablePC
          titlesTable={ItemsInsumosTable}
          className="mb-6 flex gap-5 xl:grid-cols-12 text-gray-400 border-b max-lg:hidden bg-gradient-to-b from-orange-500 to-orange-600 py-5 rounded-t-xl"
        />
        <div className='w-full min-h-[45dvh] bg-white-main px-3'>
          <ListInsumos insumos={insumos} setInsumos={setInsumos} />
        </div>
        <div className="w-full flex justify-center py-5">
          <Stack spacing={2}>
            <Pagination
              count={insumosData?.totalPages}
              page={currentPage}
              onChange={nextPage}
              sx={{ ".MuiPaginationItem-root": { color: "black", ".css-1l5xwdx-MuiButtonBase-root-MuiPaginationItem-root.Mui-selected": { backgroundColor: "black" } } }}
            />
          </Stack>
        </div>
      </motion.div>
    </>
  )
}