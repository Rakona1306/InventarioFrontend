'use client'

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import * as XLSX from "xlsx"
import { AnyObject, ObjectSchema } from "yup"
import { Pagination, Stack } from "@mui/material"
import { BarChart } from "@mui/x-charts/BarChart"
import { LineChart } from "@mui/x-charts/LineChart"
import { RiFileExcel2Fill } from "react-icons/ri"
import { FaPrint } from "react-icons/fa6"
import { IoArrowBack } from "react-icons/io5"
import { apiAuth } from "../../fonts/helper/global"
import { Campo, FormularioRecurso, mensajeError } from "../crud/CrudPagina"
import { Celda, Columna, Fila, Tabla, valorPlano } from "../tabla/Tabla"

export interface ReporteConfig {
  slug: string
  titulo: string
  descripcion: string
  url: string
  paginado: boolean                                   // { data, total } o { data, totales }
  filtros: Campo[]
  schema: ObjectSchema<AnyObject>
  inicial: Fila
  columnas: (filtros: Fila) => Columna[]
  verHref?: (filtros: Fila) => ((f: Fila) => string | null | undefined) | undefined
  totales?: Columna[]
  grafico?: { tipo: 'barras' | 'lineas'; x: string; series: { key: string; label: string }[] }
}

const LIMITE = 15
const EXPORT_MAX = 500 // tope del backend por petición

const limpiar = (f: Fila) => Object.fromEntries(Object.entries(f).filter(([, v]) => v !== '' && v != null))

export function ReportePagina({ config }: { config: ReporteConfig }) {
  const router = useRouter()
  const pathname = usePathname()
  const sp = useSearchParams()
  // Los filtros viven en la URL: el reporte filtrado se puede compartir y enlazar desde otros reportes
  const filtros = useMemo(() => ({ ...config.inicial, ...Object.fromEntries(sp.entries()) }), [config.inicial, sp])
  const pagina = Math.max(1, Number(sp.get('page')) || 1)

  const [filas, setFilas] = useState<Fila[]>([])
  const [total, setTotal] = useState(0)
  const [totales, setTotales] = useState<Fila | null>(null)
  const [cargando, setCargando] = useState(true)

  const params = useMemo(() => {
    const { page: _omit, ...resto } = limpiar(filtros)
    void _omit
    return resto
  }, [filtros])

  useEffect(() => {
    setCargando(true)
    const paginacion = config.paginado ? { limite: LIMITE, offset: (pagina - 1) * LIMITE } : {}
    apiAuth.get(config.url, { params: { ...params, ...paginacion } })
      .then(({ data }) => {
        setFilas(data?.data ?? [])
        setTotal(data?.total ?? data?.data?.length ?? 0)
        setTotales(data?.totales ?? null)
      })
      .catch((e) => { setFilas([]); toast.error(mensajeError(e, 'No se pudo generar el reporte')) })
      .finally(() => setCargando(false))
  }, [config.url, config.paginado, params, pagina])

  const navegar = (nuevos: Fila, page = 1) => {
    const q = new URLSearchParams(limpiar({ ...nuevos, page: page > 1 ? page : '' }) as Record<string, string>)
    router.push(`${pathname}${q.size ? `?${q}` : ''}`)
  }

  const columnas = config.columnas(filtros)

  const exportar = async () => {
    try {
      let rows = filas
      if (config.paginado) {
        const { data } = await apiAuth.get(config.url, { params: { ...params, limite: EXPORT_MAX, offset: 0 } })
        rows = data?.data ?? []
        if ((data?.total ?? 0) > EXPORT_MAX) toast.warning(`Se exportaron las primeras ${EXPORT_MAX} filas de ${data.total}`)
      }
      const hoja = XLSX.utils.json_to_sheet(rows.map((f) => Object.fromEntries(columnas.map((c) => [c.label, valorPlano(c, f)]))))
      const libro = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(libro, hoja, config.titulo.slice(0, 31))
      XLSX.writeFile(libro, `reporte_${config.slug}_${new Date().toISOString().slice(0, 10)}.xlsx`)
    } catch (e) {
      toast.error(mensajeError(e, 'No se pudo exportar'))
    }
  }

  const dataset = useMemo(() => config.grafico
    ? filas.map((f) => ({ ...f, ...Object.fromEntries(config.grafico!.series.map((s) => [s.key, Number(f[s.key] ?? 0)])) }))
    : [], [filas, config.grafico])

  return (
    <div className="w-full mt-14 lg:mt-0 p-2 lg:p-4 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500 uppercase tracking-wide">Reporte</p>
          <h1 className="font-bold text-xl lg:text-3xl">{config.titulo}</h1>
          <p className="text-gray-600 max-w-2xl">{config.descripcion}</p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button type="button" onClick={exportar} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-600 text-white-main hover:opacity-80">
            <RiFileExcel2Fill /> Excel
          </button>
          <button type="button" onClick={() => window.print()} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-700 text-white-main hover:opacity-80">
            <FaPrint /> Imprimir / PDF
          </button>
          <Link href="/dashboard/reportes" className="flex items-center gap-1 px-3 py-2 rounded-lg bg-rojo_section text-white-main hover:opacity-80">
            <IoArrowBack /> Reportes
          </Link>
        </div>
      </div>

      {config.filtros.length > 0 && (
        <div className="print:hidden">
          <FormularioRecurso
            campos={config.filtros}
            schema={config.schema}
            inicial={filtros}
            textoBoton="Aplicar filtros"
            onCancel={() => navegar({})}
            onSubmit={async (v) => navegar(v)}
          />
        </div>
      )}

      {config.totales && totales && (
        <dl className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {config.totales.map((c) => (
            <div key={c.label} className="bg-white-main rounded-xl shadow p-4">
              <dt className="text-sm text-gray-500">{c.label}</dt>
              <dd className="text-xl font-bold tabular-nums"><Celda c={c} f={totales} /></dd>
            </div>
          ))}
        </dl>
      )}

      {config.grafico && dataset.length > 0 && (
        <section className="bg-white-main rounded-xl shadow p-4" aria-label={`Gráfico: ${config.titulo}`}>
          {config.grafico.tipo === 'lineas' ? (
            <LineChart
              dataset={dataset}
              xAxis={[{ scaleType: 'point', dataKey: config.grafico.x }]}
              series={config.grafico.series.map((s) => ({ dataKey: s.key, label: s.label }))}
              height={300}
            />
          ) : (
            <BarChart
              dataset={dataset}
              xAxis={[{ scaleType: 'band', dataKey: config.grafico.x }]}
              series={config.grafico.series.map((s) => ({ dataKey: s.key, label: s.label }))}
              height={300}
            />
          )}
        </section>
      )}

      <section className="space-y-2">
        <p className="text-sm text-gray-500">{cargando ? 'Generando...' : `${total} resultado(s)`}</p>
        <Tabla columnas={columnas} filas={filas} cargando={cargando} vacio="Sin resultados para estos filtros" verHref={config.verHref?.(filtros)} />
      </section>

      {config.paginado && total > LIMITE && (
        <div className="w-full flex justify-center print:hidden">
          <Stack spacing={2}>
            <Pagination count={Math.ceil(total / LIMITE)} page={pagina} onChange={(_, v) => navegar(filtros, v)} />
          </Stack>
        </div>
      )}
    </div>
  )
}
