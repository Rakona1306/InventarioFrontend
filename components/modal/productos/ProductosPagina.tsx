'use client'

import { Pagination, Stack } from "@mui/material"
import { useRouter } from "next/navigation"
import React, { useState } from "react"
import { motion } from "framer-motion"
import { FaSearch } from "react-icons/fa"
import { CategoriaInterface } from "@/interfaces/CategoriaInterface"
import { ProductoListItem } from "@/interfaces/ProductoInterface"
import ListaProductos from "./ListaProductos"
import BuscadorCategoria from "./BuscadorCategoria"
import AgregarProducto from "./AgregarProducto"
import { claseInput } from "../../crud/CrudPagina"

const ordenOpciones = [
  { value: 'nombre', label: 'Nombre' },
  { value: 'sku', label: 'SKU' },
  { value: 'categoria', label: 'Categoría' },
  { value: 'stock', label: 'Stock' },
  { value: 'precio', label: 'Precio' },
  { value: 'creado', label: 'Fecha de creación' },
  { value: 'actualizado', label: 'Última actualización' },
]

export default function ProductosPagina({
  productos, totalPages, currentPage, categorias, marcas, buscar, categoria, marca, orden, direccion
}: {
  productos: ProductoListItem[]
  totalPages: number
  currentPage: number
  categorias: CategoriaInterface[]
  marcas: { id: number, nombre: string }[]
  buscar?: string
  categoria?: string
  marca?: string
  orden?: string
  direccion?: string
}) {
  const router = useRouter()
  const [nombreBusqueda, setNombreBusqueda] = useState(buscar || '')
  const [mostrarForm, setMostrarForm] = useState(false)

  // Rearma la query y navega (re-ejecuta el fetch del server page). page vuelve a 1 al filtrar.
  const updateQuery = (cambios: Record<string, string>) => {
    const params = new URLSearchParams()
    const estado = {
      buscar: nombreBusqueda,
      categoria: categoria || '',
      marca: marca || '',
      orden: orden || '',
      direccion: direccion || '',
      page: String(currentPage),
      ...cambios,
    }
    if (estado.buscar) params.set('buscar', estado.buscar)
    if (estado.categoria) params.set('categoria', estado.categoria)
    if (estado.marca) params.set('marca', estado.marca)
    if (estado.orden) params.set('orden', estado.orden)
    if (estado.direccion) params.set('direccion', estado.direccion)
    if (estado.page && estado.page !== '1') params.set('page', estado.page)
    const qs = params.toString()
    router.push(`/dashboard/productos${qs ? `?${qs}` : ''}`)
  }

  const buscarProducto = () => updateQuery({ page: '1' })
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') buscarProducto()
  }

  return (
    <>
      <div className="w-full mt-14 lg:mt-0 flex max-lg:px-2 items-center mb-3 justify-between">
        <motion.h2
          className="text-2xl font-bold font-logosperu"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Productos
        </motion.h2>
        <button
          type="button"
          onClick={() => setMostrarForm((v) => !v)}
          className="rounded-main bg-black-main text-white-main py-2 px-5 text-sm hover:bg-black-900 transition-all"
        >
          {mostrarForm ? 'Cancelar' : 'Agregar producto'}
        </button>
      </div>

      {mostrarForm && <AgregarProducto onCancel={() => setMostrarForm(false)} />}

      <div className="w-full py-4 flex gap-3 justify-evenly flex-col xl:flex-row">
        <div className="w-full flex gap-3 md:flex-row flex-col">
          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            className="flex flex-col gap-2 w-full group"
          >
            <label htmlFor="search" className="group-hover:font-bold transition-all duration-300">Buscar Producto: </label>
            <div className="flex">
              <input
                type="text" name="search" id="search" value={nombreBusqueda}
                className="px-2 py-2 border-2 rounded-s-xl border-black-main text-sm w-full"
                placeholder="Nombre, SKU o código de barras"
                onChange={(e) => setNombreBusqueda(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                type="button" title="Buscar"
                className="px-2 py-1 border-2 border-s-0 rounded-e-xl bg-rojo_section border-black-main flex justify-center items-center"
                onClick={buscarProducto}
              >
                <FaSearch size={20} color="white" />
              </button>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label className="group-hover:font-bold transition-all duration-300">Categoría</label>
            <BuscadorCategoria
              nombreInicial={categorias?.find((c) => String(c.id) === categoria)?.nombre}
              onSelect={(id) => updateQuery({ categoria: id, page: '1' })}
            />
          </motion.section>

          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label htmlFor="marca" className="group-hover:font-bold transition-all duration-300">Marca</label>
            <select
              name="marca" id="marca"
              className={claseInput}
              value={marca || ''}
              onChange={(e) => updateQuery({ marca: e.target.value, page: '1' })}
            >
              <option value="">Todas</option>
              {marcas?.map((m) => (
                <option key={m.id} value={m.id}>{m.nombre}</option>
              ))}
            </select>
          </motion.section>
        </div>

        <div className="flex w-full gap-3 md:flex-row flex-col">
          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label htmlFor="orden" className="group-hover:font-bold transition-all duration-300">Ordenar por</label>
            <select
              name="orden" id="orden"
              className={claseInput}
              value={orden || 'nombre'}
              onChange={(e) => updateQuery({ orden: e.target.value, page: '1' })}
            >
              {ordenOpciones.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </motion.section>

          <motion.section
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
            className="w-full flex flex-col gap-2 group"
          >
            <label htmlFor="direccion" className="group-hover:font-bold transition-all duration-300">Dirección</label>
            <select
              name="direccion" id="direccion"
              className={claseInput}
              value={direccion || 'asc'}
              onChange={(e) => updateQuery({ direccion: e.target.value, page: '1' })}
            >
              <option value="asc">Ascendente</option>
              <option value="desc">Descendente</option>
            </select>
          </motion.section>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}
        className="w-full space-y-4"
      >
        <div className='w-full min-h-[45dvh]'>
          <ListaProductos productos={productos} />
        </div>
        <div className="w-full flex justify-center py-5">
          <Stack spacing={2}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(_, value) => updateQuery({ page: String(value) })}
              sx={{ ".MuiPaginationItem-root": { color: "black" } }}
            />
          </Stack>
        </div>
      </motion.div>
    </>
  )
}
