'use client'
import { Suspense } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ReportePagina } from "../../../../../components/reportes/ReportePagina"
import { reportes } from "../../../../../components/reportes/reportes"

export default function Page() {
  const { tipo } = useParams<{ tipo: string }>()
  const config = reportes.find((r) => r.slug === tipo)
  if (!config) {
    return <div className="p-4 space-y-2"><p>Reporte no encontrado.</p><Link href="/dashboard/reportes" className="text-rojo_section underline">Ver reportes</Link></div>
  }
  // useSearchParams (filtros en la URL) requiere un Suspense boundary
  return <Suspense fallback={<p className="p-4">Cargando...</p>}><ReportePagina key={config.slug} config={config} /></Suspense>
}
