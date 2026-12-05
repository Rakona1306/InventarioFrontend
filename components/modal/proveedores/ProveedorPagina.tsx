'use client'

import { ProveedoresResponse, ProveedorInterface } from "@/interfaces/ProveedorInterface"
import { motion } from "framer-motion";
import { ButtonOpenModal } from "../../buttons/ButtonOpenModal";
import { HeadTablePC } from "../../dashboard/table/HeadTablePC";
import { Pagination, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import AgregarProveedor from "./AgregarProveedor";
import { useState } from "react";
import ListProveedores from "./ListProveedores";
import { TableTitle } from "@/interfaces/TableTitle";
import useExcel from "../../../hooks/useExcel";
import { RiFileExcel2Fill } from "react-icons/ri";
import ProveedorTable from "../../tables/ProveedorTable";

const ItemsProveedorTable: TableTitle[] = [
  { nombre: "ID Proveedor", className: "min-w-[100px] xl:col-span-2" },
  { nombre: "Nombre", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Contacto", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Correo", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Ubicación", className: "min-w-[150px] xl:col-span-2" },
];

const ProveedoresTable: TableTitle[] = [
  { nombre: "ID Proveedor", className: "min-w-[100px] xl:col-span-2" },
  { nombre: "Nombre", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Contacto", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "RUC", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Ubicación", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Fecha de Creación", className: "min-w-[150px] xl:col-span-2" },
  { nombre: "Fecha de Actualización", className: "min-w-[150px] xl:col-span-2" },
];

export default function ProveedorPagina({ proveedoresData }: { proveedoresData: ProveedoresResponse }) {
  const router = useRouter()
  const { handleExcel } = useExcel()
  const [proveedores, setProveedores] = useState<ProveedorInterface[]>(proveedoresData.proveedores)
  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/proveedores/${value}`)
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
            Proveedores
          </motion.h2>
        </div>

        <div className="flex gap-2 items-center">
          <button
            type="button"
            onClick={() => handleExcel('tabla_proveedor', 'tabla_proveedor')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <ProveedorTable proveedores={proveedores} titlesTable={ProveedoresTable} />
          <ButtonOpenModal
            modal={<AgregarProveedor />}
            text="Agregar Proveedor"
          />
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full bg-white-main overflow-x-auto rounded-xl hover:shadow-xl hover:shadow-gray-400 duration-300 transition-all"
      >
        <HeadTablePC
          titlesTable={ItemsProveedorTable}
          className="mb-6 flex gap-5 xl:grid-cols-12 bg-gradient-to-b from-orange-500 to-orange-600 border-b py-5 max-lg:hidden rounded-t-xl"
        />
        <div className='w-full min-h-[45dvh] bg-white-main px-3'>
          <ListProveedores proveedores={proveedores} setProveedores={setProveedores} />
        </div>
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={proveedoresData?.totalPages} page={proveedoresData.currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}