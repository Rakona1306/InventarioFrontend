'use client'

import { Pagination, Stack } from "@mui/material";
import { ButtonOpenModal } from "../../buttons/ButtonOpenModal";
import { HeadTablePC } from "../../dashboard/table/HeadTablePC";
import AgregarCategoria from "./AgregarCategoria";
import { motion } from "framer-motion"
import { CategoriaInterface, CategoriasResponse } from "@/interfaces/CategoriaInterface";
import { useRouter } from "next/navigation";
import ListCategorias from "./ListCategorias";
import { useState } from "react";
import { TableTitle } from "@/interfaces/TableTitle";
import useExcel from "../../../hooks/useExcel";
import CategoriaTable from "../../tables/CategoriaTable";
import { RiFileExcel2Fill } from "react-icons/ri";

const ItemsTipoInsumoTable: TableTitle[] = [
  { nombre: "ID", className: "lg:col-span-1" },
  { nombre: "Nombre", className: "lg:col-span-3" },
  { nombre: "Fecha de Creación", className: "lg:col-span-3" },
  { nombre: "Fecha de Actualización", className: "lg:col-span-3" },
];

const CategoriaTables: TableTitle[] = [
  { nombre: "ID", className: "lg:col-span-1" },
  { nombre: "Nombre", className: "lg:col-span-3" },
  { nombre: "Descripción", className: "lg:col-span-3" },
  { nombre: "Fecha de Creación", className: "lg:col-span-3" },
  { nombre: "Fecha de Actualización", className: "lg:col-span-3" },
];

export function CategoriaPagina({ categoriasData }: { categoriasData: CategoriasResponse }) {
  const router = useRouter()
  const { handleExcel } = useExcel()
  const [categorias, setCategorias] = useState<CategoriaInterface[]>(categoriasData.categorias)
  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/categorias/${value}`)
  }


  return (
    <>
      <div className="w-full mt-14 lg:mt-0 flex max-lg:px-2 items-center mb-3 justify-between gap-3">
        <div className="w-full flex items-center gap-6">
          <motion.h2
            className="text-2xl font-bold font-logosperu"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Categorias
          </motion.h2>
        </div>
        <div>
          <button 
            type="button"
            onClick={() => handleExcel('tabla_categoria', 'tabla_categoria')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <CategoriaTable categorias={categorias} titlesTable={CategoriaTables} />
        </div>
        <ButtonOpenModal modal={<AgregarCategoria />} text="Agregar Categoria" />
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full min-h-[45dvh] bg-white-main overflow-x-auto"
      >
        <div>
          <HeadTablePC
            titlesTable={ItemsTipoInsumoTable}
            className="mb-6 flex gap-5 xl:grid-cols-12 text-gray-400 border-b bg-gradient-to-b from-orange-500 to-orange-600 py-5 rounded-t-xl max-lg:hidden"
          />

          <div className='w-full min-h-[45dvh] bg-white-main px-3'>
            <ListCategorias categorias={categorias} setCategorias={setCategorias} />
          </div>
        </div>
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination
              count={categoriasData.totalPages} page={categoriasData.currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}