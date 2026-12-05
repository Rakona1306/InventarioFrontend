'use client'
import { ComprasResponse } from "@/interfaces/CompraInterface";
import { Pagination, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { HeadTablePC } from "../../dashboard/table/HeadTablePC";
import { ButtonOpenModal } from "../../buttons/ButtonOpenModal";
import { AgregarCompra } from "./AgregarCompra";
import ListCompras from "./ListCompras";
import { TableTitle } from "@/interfaces/TableTitle";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useExcel from "../../../hooks/useExcel";
import { RiFileExcel2Fill } from "react-icons/ri";
import ComprasTable from "../../tables/ComprasTable";

const ItemsInsumosTable: TableTitle[] = [
  { nombre: "ID Compra", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "Producto", className: "min-w-[180px] lg:col-span-2" },
  { nombre: "Cantidad", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "Comprobante", className: "min-w-[150px] lg:col-span-2" },
  { nombre: "Dias Útiles", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "Fecha de Creación", className: "min-w-[200px] lg:col-span-2" },
  { nombre: "Fecha de Vencimiento", className: "min-w-[200px] lg:col-span-2" },
];

const CompraTable: TableTitle[] = [
  { nombre: "ID Compra", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "ID Producto", className: "min-w-[180px] lg:col-span-2" },
  { nombre: "Producto", className: "min-w-[180px] lg:col-span-2" },
  { nombre: "Cantidad", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "Comprobante", className: "min-w-[150px] lg:col-span-2" },
  { nombre: "Dias Útiles", className: "min-w-[100px] lg:col-span-1" },
  { nombre: "Fecha de Creación", className: "min-w-[200px] lg:col-span-2" },
  { nombre: "Fecha de Vencimiento", className: "min-w-[200px] lg:col-span-2" },
];

export default function CompraPagina({ comprasData, nombreProducto, nombreOrden, nombreFecha }: { comprasData: ComprasResponse, nombreProducto?: string, nombreOrden?: string, nombreFecha?: string }) {
  const router = useRouter()
  const [nombreBusqueda, setNombreBusqueda] = useState(nombreProducto || '')
  const [orden, setOrden] = useState<string>(nombreOrden || 'desc')
  const [fechaBusqueda, setFechaBusqueda] = useState<string>(nombreFecha || '')
  const [currentPage, setCurrentPage] = useState<number>(comprasData.currentPage)

  const { handleExcel } = useExcel()

  const updateQuery = (newNombre?: string, newFecha?: string, newOrden?: string) => {
    const path = '/dashboard/compras/1';
    const queryParams = new URLSearchParams();

    if (newNombre && newNombre !== 'todos' && newNombre !== '') {
      queryParams.set('nombre', newNombre);
    }

    if (newOrden && (newOrden === 'asc' || newOrden === 'desc')) {
      queryParams.set('orden', newOrden);
    }

    if (newFecha && newFecha !== 'todos' && newFecha !== '') {
      queryParams.set('fecha', newFecha);
    }

    const queryString = queryParams.toString();
    router.push(`${path}${queryString ? `?${queryString}` : ''}`);
  };

  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    setCurrentPage(value);
    updateQuery(nombreBusqueda, fechaBusqueda, orden);
  }
  function buscarProducto() {
    setCurrentPage(1);
    updateQuery(nombreBusqueda, fechaBusqueda, orden);
  }

  const handleOrdenChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nuevoOrden = e.target.value;
    setOrden(nuevoOrden);
    setCurrentPage(1);
    updateQuery(nombreBusqueda, fechaBusqueda, nuevoOrden);
  };

  function handleFechaChange(e: React.ChangeEvent<HTMLInputElement>) {
    const nuevaFecha = e.target.value;
    setFechaBusqueda(nuevaFecha);
    setCurrentPage(1);
    updateQuery(nombreBusqueda, nuevaFecha, orden);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      buscarProducto();
    }
  }

  return (
    <>
      <div className="w-full mt-14 lg:mt-0 flex max-lg:px-2 items-center mb-3 justify-between">
        <div className="w-fit flex items-center gap-6">
          <motion.h2
            className="text-2xl font-bold font-logosperu"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
          >
            Compras
          </motion.h2>
        </div>
        <div className="flex gap-2 items-center">
          <button
            type="button"
            onClick={() => handleExcel('tabla_compra', 'tabla_compra')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <ComprasTable compras={comprasData?.compras} titlesTable={CompraTable} />
          <ButtonOpenModal modal={<AgregarCompra />} text="Agregar Compra" />
        </div>
      </div>
      <div className="w-full py-4 flex gap-3 justify-evenly flex-col xl:flex-row">
        <div className="w-full flex-grow flex gap-3 md:flex-row flex-col">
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
                className="px-2 py-1 border-2 rounded-e-xl bg-rojo_section border-black-main flex justify-center items-center"
                onClick={buscarProducto}
              >
                <FaSearch size={20} />
              </button>
            </div>
          </motion.section>
        </div>
        <div className="w-full flex gap-3 md:flex-row flex-col">
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}

            transition={{ duration: 0.3 }}
            className="flex flex-col gap-2 w-full group"
          >
            <label htmlFor="date" className="group-hover:font-bold transition-all duration-300">Buscar Compras por Fecha: </label>
            <div className="flex">
              <input
                type="date"
                name="date"
                id="date"
                value={fechaBusqueda}
                className="px-2 py-2 border-2 rounded-xl border-black-main text-sm w-full"
                onChange={handleFechaChange}
              />
            </div>
          </motion.section>
          <motion.section
            className="w-full flex flex-col gap-2 group"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <label htmlFor="orden" className="group-hover:font-bold transition-all duration-300">Orden de la Lista: </label>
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
        className="w-full bg-white-main overflow-x-auto hover:shadow-xl hover:shadow-gray-400 rounded-xl duration-300 transition-all"
      >
        <HeadTablePC
          titlesTable={ItemsInsumosTable}
          className="mb-6 flex gap-5 xl:grid-cols-12 text-gray-400 border-b bg-gradient-to-b from-orange-500 to-orange-600 py-5 rounded-t-xl max-lg:hidden"
          nededActions={false}
        />
        <div className='w-full min-h-[45dvh] bg-white-main px-3'>
          <ListCompras compras={comprasData?.compras} />
        </div>
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={comprasData?.totalPages} page={currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}