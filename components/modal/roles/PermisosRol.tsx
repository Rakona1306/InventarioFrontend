'use client'

import { useEffect, useState } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { toast } from "sonner"
import { apiAuth } from "../../../fonts/helper/global"
import { mensajeError } from "../../crud/CrudPagina"
import { RolDetalle, RolInterface } from "@/interfaces/RolInterface"
import { Pagina, PermisoSync } from "@/interfaces/Api"

const ACCIONES = ['puede_ver', 'puede_crear', 'puede_editar', 'puede_eliminar'] as const

// Una acción de escritura sin "ver" no sirve: el menú y los listados exigen puede_ver
const PermisosSchema = Yup.object({
  permisos: Yup.array().of(Yup.object({
    puede_ver: Yup.boolean(),
  }).test('ver-requerido', 'Para crear/editar/eliminar debe marcar "ver"', (p: Record<string, boolean>) =>
    p.puede_ver || !(p.puede_crear || p.puede_editar || p.puede_eliminar))),
})

// POST /roles/{id}/permisos — reemplaza TODOS los permisos del rol (control fino por acción)
export default function PermisosRol({ rol }: { rol: RolInterface }) {
  const [paginas, setPaginas] = useState<Pagina[]>([])
  const [actuales, setActuales] = useState<RolDetalle['permisos']>([])

  useEffect(() => {
    Promise.all([
      apiAuth.get(`/paginas`, { params: { limite: 500 } }),
      apiAuth.get<RolDetalle>(`/roles/${rol.id}`),
    ]).then(([p, r]) => {
      setPaginas(p.data?.data ?? [])
      setActuales(r.data.permisos)
    }).catch((e) => toast.error(mensajeError(e, 'No se pudieron cargar los permisos')))
  }, [rol.id])

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      permisos: paginas.map((pg) => {
        const a = actuales.find((x) => x.id_pagina === pg.id)
        return { id_pagina: pg.id, ...Object.fromEntries(ACCIONES.map((k) => [k, !!Number(a?.[k])])) } as Record<string, number | boolean>
      }),
    },
    validationSchema: PermisosSchema,
    onSubmit: async ({ permisos }) => {
      const payload: PermisoSync[] = permisos
        .filter((p) => ACCIONES.some((k) => p[k]))
        .map((p) => ({ id_pagina: Number(p.id_pagina), ...Object.fromEntries(ACCIONES.map((k) => [k, p[k] ? 1 : 0])) }) as PermisoSync)
      try {
        await apiAuth.post(`/roles/${rol.id}/permisos`, { permisos: payload })
        toast.success('Permisos sincronizados correctamente')
        window.location.reload()
      } catch (error) {
        toast.error(mensajeError(error))
      }
    },
  })

  const errores = formik.errors.permisos as (string | undefined)[] | undefined

  return (
    <form onSubmit={formik.handleSubmit} className="p-4 space-y-4">
      <h2 className="text-2xl font-semibold text-center">Permisos de {rol.nombre}</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-orange-500 text-white-main">
              <th className="px-3 py-2 text-left">Página</th>
              {['Ver', 'Crear', 'Editar', 'Eliminar'].map((t) => <th key={t} className="px-3 py-2">{t}</th>)}
            </tr>
          </thead>
          <tbody>
            {paginas.map((pg, i) => (
              <tr key={pg.id} className={i % 2 === 0 ? 'bg-gray-200/60' : ''}>
                <td className="px-3 py-2">
                  {pg.nombre}
                  {typeof errores?.[i] === 'string' && <p className="text-red-500 text-xs">{errores[i]}</p>}
                </td>
                {ACCIONES.map((k) => (
                  <td key={k} className="px-3 py-2 text-center">
                    <input type="checkbox" aria-label={`${pg.nombre} ${k}`} className="w-5 h-5"
                      name={`permisos.${i}.${k}`} checked={!!formik.values.permisos[i]?.[k]} onChange={formik.handleChange} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="submit" disabled={formik.isSubmitting} className="mx-auto flex px-5 py-2 rounded-main bg-rojo_section text-white-main hover:opacity-80 disabled:opacity-50">
        {formik.isSubmitting ? 'Guardando...' : 'Guardar permisos'}
      </button>
    </form>
  )
}
