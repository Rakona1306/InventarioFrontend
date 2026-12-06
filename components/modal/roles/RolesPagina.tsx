'use client'

import { useState } from "react";
import { RolesResponse, RolInterface } from "@/interfaces/RolInterface";
import { motion } from "framer-motion";
import AgregarRol from "./AgregarRol";
import EditarRoles from "./EditarRol";
import { Pagination, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import ListRoles from "./ListaRoles";
import { TableTitle } from "@/interfaces/TableTitle";
import useExcel from "../../../hooks/useExcel";
import { RiFileExcel2Fill } from "react-icons/ri";
import RoleTable from "../../tables/RolesTable";

const RoleTables: TableTitle[] = [
  { nombre: "ID Rol", className: "min-w-[100px] xl:col-span-3" },
  { nombre: "Nombre", className: "min-w-[200px] xl:col-span-3" },
  { nombre: "Usuarios", className: "min-w-[150px] xl:col-span-3" },
  { nombre: "Páginas", className: "min-w-[150px] xl:col-span-3" }
]

export default function RolesPagina({ rolesData }: { rolesData: RolesResponse }) {
  const router = useRouter()
  const roles: RolInterface[] = rolesData.roles || []
  const { handleExcel } = useExcel()
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editando, setEditando] = useState<RolInterface | null>(null)

  function nextPage(event: React.ChangeEvent<unknown>, value: number) {
    router.push(`/dashboard/roles?page=${value}`)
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
          <button
            type="button"
            onClick={() => { setEditando(null); setMostrarForm((v) => !v) }}
            className="cursor-pointer rounded-main bg-black-main text-white-main py-2 px-5 text-sm hover:bg-black-900 transition-all"
          >
            {mostrarForm ? 'Cancelar' : 'Agregar Rol'}
          </button>
        </div>
      </div>

      {mostrarForm && <AgregarRol onCancel={() => setMostrarForm(false)} />}
      {editando && <EditarRoles rol={editando} onCancel={() => setEditando(null)} />}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full space-y-4"
      >
        <ListRoles roles={roles} onEditar={(r) => { setMostrarForm(false); setEditando(r) }} />
        <div className='w-full flex justify-center py-5'>
          <Stack spacing={2}>
            <Pagination count={rolesData.pagination.totalPages} page={rolesData.pagination.page} onChange={nextPage} />
          </Stack>
        </div>
      </motion.div>
    </>
  );
}