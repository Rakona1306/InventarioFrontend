'use client'

import { motion } from "framer-motion"
import { ButtonOpenModal } from "../../buttons/ButtonOpenModal"
import { HeadTablePC } from "../../dashboard/table/HeadTablePC"
import { Pagination, Stack } from "@mui/material"
import { Insumo, InsumosResponse } from "@/interfaces/InsumosInterface"
import { useRouter } from "next/navigation"
import { AgregarInsumo } from "./AgregarInsumo"
import React, { useState } from "react"
import ListInsumos from "./ListInsumos"
import { TableTitle } from "@/interfaces/TableTitle"
import { FaSearch } from "react-icons/fa"

const ItemsInsumosTable: TableTitle[] = [
  { nombre: "Código", className: "lg:col-span-1" },
  { nombre: "Nombre", className: "lg:col-span-2" },
  { nombre: "Cantidad", className: "lg:col-span-1" },
  { nombre: "Proveedor", className: "lg:col-span-2" },
  { nombre: "Categoría", className: "lg:col-span-2" },
  { nombre: "Fecha de Registro", className: "lg:col-span-2 " },
];

export default function InsumosPagina({ insumosData, nombreProducto }: { insumosData: InsumosResponse, nombreProducto?: string }) {
  const router = useRouter()
  const [insumos, setInsumos] = useState<Insumo[]>(insumosData.insumos)
  const [nombre, setNombre] = useState(nombreProducto || '')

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
      <div className="w-full mt-14 lg:mt-10 flex max-lg:px-2 items-center mb-6 justify-between">
        <div className="w-fit flex gap-6 flex-col">
          <motion.h2
            className="text-2xl font-bold font-logosperu"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Productos
          </motion.h2>
          <div className="space-y-2 w-full">
            <label htmlFor="search">Buscar Producto: </label>
            <div className="flex">
              <input
                type="text"
                name="search"
                id="search"
                value={nombre}
                className="px-4 py-2 border-2 rounded-s-xl border-black-main"
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setNombre(e.target.value)
                }}
              />
              <button 
                type="button" 
                title="Buscar" 
                className="px-4 py-2 border-2 rounded-e-xl border-black-main flex justify-center items-center"
                onClick={buscarProducto}
              >
                <FaSearch size={20} />
              </button>
            </div>

          </div>
        </div>
        <ButtonOpenModal modal={<AgregarInsumo />} text="Agregar Producto" />
      </div>
      <div className="w-full bg-white-main p-5 overflow-x-auto">
        <HeadTablePC
          titlesTable={ItemsInsumosTable}
          className="mb-6 flex gap-5 xl:grid-cols-12 text-gray-400 border-b pb-5 max-lg:hidden"
        />
        <div className='w-full min-h-[45dvh] bg-white-main'>
          <ListInsumos insumos={insumos} setInsumos={setInsumos} />
        </div>
        <div className="w-full flex justify-center py-5">
          <Stack spacing={2}>
            <Pagination count={insumosData?.totalPages} page={insumosData.currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </div>
    </>
  )
}