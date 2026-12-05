'use client'

import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { AxiosError } from "axios"
import { toast } from "sonner"
import { IoArrowBack } from "react-icons/io5"
import { FaPrint } from "react-icons/fa6"
import { apiAuth } from "../../fonts/helper/global"
import { mensajeError } from "../crud/CrudPagina"
import { Celda, Columna, Fila, Tabla } from "../tabla/Tabla"

export interface SeccionDetalle {
  titulo: string
  key: string                     // clave del arreglo en la respuesta
  columnas: Columna[]
  verHref?: (f: Fila) => string | null | undefined
}

export interface DetalleConfig {
  tipo: string                    // "Categoría", "Almacén"...
  url: (id: string) => string     // GET que devuelve { <entidad>, ...conexiones }
  entidad: string                 // clave de la entidad en la respuesta
  titulo: (e: Fila) => string
  volver: { href: string; label: string }
  campos: Columna[]
  secciones: SeccionDetalle[]
}

/** Vista aparte de un registro con todas sus conexiones; cada conexión enlaza a su propia vista. */
export function DetalleRecurso({ config }: { config: DetalleConfig }) {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<Fila | null>(null)
  const [estado, setEstado] = useState<'cargando' | 'ok' | 'no-existe' | 'error'>('cargando')

  useEffect(() => {
    setEstado('cargando')
    apiAuth.get(config.url(id))
      .then((r) => { setData(r.data); setEstado(r.data?.[config.entidad] ? 'ok' : 'no-existe') })
      .catch((e) => {
        const s = e instanceof AxiosError ? e.response?.status : 0
        setEstado(s === 404 || s === 422 ? 'no-existe' : 'error')
        if (s !== 404 && s !== 422) toast.error(mensajeError(e, 'No se pudo cargar el detalle'))
      })
  }, [config, id])

  const volver = (
    <Link href={config.volver.href} className="flex items-center gap-1 px-3 py-2 rounded-lg bg-rojo_section text-white-main hover:opacity-80 print:hidden">
      <IoArrowBack /> {config.volver.label}
    </Link>
  )

  if (estado !== 'ok' || !data) {
    return (
      <div className="w-full mt-14 lg:mt-0 p-4 space-y-4">
        <p className="text-lg">{estado === 'cargando' ? 'Cargando...' : estado === 'no-existe' ? `${config.tipo} no encontrado(a)` : 'Ocurrió un error'}</p>
        <div className="w-fit">{volver}</div>
      </div>
    )
  }

  const e = data[config.entidad] as Fila

  return (
    <div className="w-full mt-14 lg:mt-0 p-2 lg:p-4 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 uppercase tracking-wide">{config.tipo}</p>
          <h1 className="font-bold text-xl lg:text-3xl">{config.titulo(e)}</h1>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => window.print()} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-700 text-white-main hover:opacity-80 print:hidden">
            <FaPrint /> Imprimir
          </button>
          {volver}
        </div>
      </div>

      <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-white-main rounded-xl shadow p-4">
        {config.campos.map((c) => (
          <div key={c.label}>
            <dt className="text-sm text-gray-500">{c.label}</dt>
            <dd className={`font-semibold ${c.tipo === 'num' || c.tipo === 'moneda' ? 'tabular-nums' : ''}`}><Celda c={c} f={e} /></dd>
          </div>
        ))}
      </dl>

      {config.secciones.map((s) => {
        const filas = (data[s.key] as Fila[]) ?? []
        return (
          <section key={s.key} className="space-y-2">
            <h2 className="font-bold text-lg lg:text-xl">{s.titulo} <span className="text-gray-500 font-normal">({filas.length})</span></h2>
            <Tabla columnas={s.columnas} filas={filas} verHref={s.verHref} />
          </section>
        )
      })}
    </div>
  )
}
