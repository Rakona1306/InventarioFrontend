'use client'
import { useEffect, useState } from "react";
import { AxiosError } from "axios";
import { PermisoRol, RolDetalle, RolInterface } from "@/interfaces/RolInterface";
import { parseToLocalTime } from "../../../logic/parseToLocalTime";
import { apiAuth } from "../../../fonts/helper/global";

export function VerRol({ rol }: { rol: RolInterface }) {
  const [detalle, setDetalle] = useState<RolDetalle | null>(null)

  useEffect(() => {
    apiAuth.get<RolDetalle>(`/roles/${rol.id}`)
      .then((res) => setDetalle(res.data))
      .catch((error: AxiosError) => console.log(error))
  }, [rol.id])

  const rolInfo = detalle?.rol ?? rol
  const permisos = detalle?.permisos ?? []

  return (
    <div className="w-full p-4 space-y-5">
      <h1 className="text-center font-bold text-xl lg:text-3xl">Información del Rol</h1>
      <section className="w-full flex gap-5 max-md:flex-wrap">
        <div className="max-md:w-full md:w-1/2 min-w-[20rem]">
          <p className="font-bold text-lg">ID del Rol:</p>
          <p>{rolInfo.id}</p>
        </div>
        <div className="max-md:w-full md:w-1/2 min-w-[20rem]">
          <p className="font-bold text-lg">Nombre del Rol:</p>
          <p>{rolInfo.nombre}</p>
        </div>
      </section>
      <section className="w-full flex gap-5 max-md:flex-wrap">
        <div className="w-full min-w-[20rem] space-y-2">
          <p className="font-bold text-lg">Páginas:</p>
          <div className="flex gap-3 flex-wrap justify-evenly">
            {
              permisos.length === 0
                ? <p className="text-gray-500">Sin páginas asignadas</p>
                : permisos.map((permiso: PermisoRol) => (
                  <div className="w-fit" key={permiso.id_pagina}>
                    <p className="font-medium">{permiso.id_pagina} - {permiso.pagina?.toLocaleUpperCase()}</p>
                  </div>
                ))
            }
          </div>
        </div>
      </section>
      <section className="w-full flex gap-5 max-md:flex-wrap">
        <div className="max-md:w-full md:w-1/2 min-w-[20rem]">
          <p className="font-bold text-lg">Fecha de Creacion:</p>
          <p>{parseToLocalTime(rolInfo.created_at)}</p>
        </div>
        <div className="max-md:w-full md:w-1/2 min-w-[20rem]">
          <p className="font-bold text-lg">Fecha de Actualizacion:</p>
          <p>{parseToLocalTime(rolInfo.updated_at)}</p>
        </div>
      </section>
    </div>
  )
}
