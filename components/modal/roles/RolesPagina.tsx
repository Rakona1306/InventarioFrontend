'use client'

import { RolesResponse, RolInterface } from "@/interfaces/RolInterface";
import { useState } from "react";
import { motion } from "framer-motion";
import { ButtonOpenModal } from "../../buttons/ButtonOpenModal";
import AgregarRol from "./AgregarRol";
import { HeadTablePC } from "../../dashboard/table/HeadTablePC";
import { Pagination, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import ListRoles from "./ListaRoles";
import { TableTitle } from "@/interfaces/TableTitle";
import useExcel from "../../../hooks/useExcel";
import { RiFileExcel2Fill } from "react-icons/ri";
import RoleTable from "../../tables/RolesTable";

const ItemsRolesTable: TableTitle[] = [
  { nombre: "ID Rol", className: "min-w-[100px] xl:col-span-2" },
  { nombre: "Nombre", className: "min-w-[200px] xl:col-span-2" },
  { nombre: "Fecha de Creación", className: "min-w-[200px] xl:col-span-2" },
  { nombre: "Fecha de Actualización", className: "min-w-[200px] xl:col-span-3" }
]

const RoleTables: TableTitle[] = [
  { nombre: "ID Rol", className: "min-w-[100px] xl:col-span-2" },
  { nombre: "Nombre", className: "min-w-[200px] xl:col-span-2" },
  { nombre: "Paginas", className: "min-w-[200px] xl:col-span-2" },
  { nombre: "Fecha de Creación", className: "min-w-[200px] xl:col-span-2" },
  { nombre: "Fecha de Actualización", className: "min-w-[200px] xl:col-span-3" }
]

export default function RolesPagina({ rolesData }: { rolesData: RolesResponse }) {
  const router = useRouter()
  const [roles, setRoles] = useState<RolInterface[]>(rolesData.roles)
  const { handleExcel } = useExcel()

  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/roles/${value}`)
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
            Roles
          </motion.h2>
        </div>
        <div className="flex gap-2 items-center">
          <button
            type="button"
            onClick={() => handleExcel('tabla_roles', 'tabla_roles')}
            className="cursor-pointer text-white-main hover:bg-green-600 font-bol px-3 py-2 rounded-lg bg-green-500 flex gap-2 items-center duration-300 transition-all"
          >
            <RiFileExcel2Fill />
            Exportar
          </button>
          <RoleTable roles={roles} titlesTable={RoleTables} />
          <ButtonOpenModal modal={<AgregarRol />} text="Agregar Rol" />
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full bg-white-main overflow-x-auto hover:shadow-xl hover:shadow-gray-400 rounded-xl duration-300 transition-all"
      >
        <HeadTablePC
          titlesTable={ItemsRolesTable}
          className="mb-6 flex gap-5 xl:grid-cols-12 bg-gradient-to-b from-red-500 to-red-600 py-5 rounded-t-xl text-gray-400 border-b  max-lg:hidden"
        />
        <div className='w-full min-h-[45dvh] bg-white-main px-3'>
          <ListRoles roles={roles} setRoles={setRoles} />
        </div>
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={rolesData?.totalPages} page={rolesData.currentPage} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}