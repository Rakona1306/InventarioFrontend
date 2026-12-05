'use client'

import { useEffect, useState } from "react"
import Link from "next/link"
import { toast } from "sonner"
import { motion } from "framer-motion"
import { apiAuth } from "../../../../fonts/helper/global"
import { mensajeError } from "../../../../components/crud/CrudPagina"
import { Celda, Columna, Fila } from "../../../../components/tabla/Tabla"
import { reportes } from "../../../../components/reportes/reportes"

// KPIs de GET /reportes/resumen; cada uno lleva al reporte que lo explica
const kpis: (Columna & { link?: string; alerta?: boolean })[] = [
  { label: 'Productos', key: 'total_productos', tipo: 'num', link: '/dashboard/productos' },
  { label: 'Variantes activas', key: 'variantes_activas', tipo: 'num' },
  { label: 'Unidades en stock', key: 'unidades_en_stock', tipo: 'num', link: '/dashboard/stock' },
  { label: 'Inventario a costo', key: 'valor_costo', tipo: 'moneda', link: '/dashboard/reportes/valorizacion' },
  { label: 'Inventario a venta', key: 'valor_venta', tipo: 'moneda', link: '/dashboard/reportes/valorizacion' },
  { label: 'Productos con stock bajo', key: 'productos_stock_bajo', tipo: 'num', link: '/dashboard/reportes/stock-bajo', alerta: true },
  { label: 'Productos sin stock', key: 'productos_sin_stock', tipo: 'num', link: '/dashboard/reportes/rotacion?orden=menos', alerta: true },
  { label: 'Lotes por vencer (30 días)', key: 'lotes_por_vencer_30', tipo: 'num', link: '/dashboard/reportes/lotes-vencimiento?dias=30', alerta: true },
  { label: 'Lotes vencidos con stock', key: 'lotes_vencidos', tipo: 'num', link: '/dashboard/reportes/lotes-vencimiento?estado=vencidos', alerta: true },
  { label: 'Compras del mes', key: 'compras_mes', tipo: 'num', link: '/dashboard/reportes/compras-proveedor' },
  { label: 'Monto comprado del mes', key: 'monto_compras_mes', tipo: 'moneda', link: '/dashboard/reportes/compras-proveedor' },
  { label: 'Salidas del mes', key: 'salidas_mes', tipo: 'num', link: '/dashboard/reportes/movimientos' },
]

export default function ReportesPage() {
  const [resumen, setResumen] = useState<Fila | null>(null)

  useEffect(() => {
    apiAuth.get('/reportes/resumen').then((r) => setResumen(r.data)).catch((e) => toast.error(mensajeError(e, 'No se pudo cargar el resumen')))
  }, [])

  return (
    <div className="w-full mt-14 lg:mt-0 p-2 lg:p-4 space-y-8">
      <motion.h1 className="text-2xl font-bold font-logosperu" initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }}>
        Reportes
      </motion.h1>

      <section aria-label="Indicadores" className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
        {kpis.map((k) => {
          const valor = Number(resumen?.[k.key!] ?? 0)
          const contenido = (
            <>
              <p className="text-sm text-gray-500">{k.label}</p>
              <p className={`text-2xl font-bold tabular-nums ${k.alerta && valor > 0 ? 'text-red-600' : ''}`}>
                {resumen ? <Celda c={k} f={resumen} /> : '…'}
              </p>
            </>
          )
          return k.link
            ? <Link key={k.label} href={k.link} className="bg-white-main rounded-xl shadow p-4 hover:shadow-lg hover:bg-orange-50 transition-all">{contenido}</Link>
            : <div key={k.label} className="bg-white-main rounded-xl shadow p-4">{contenido}</div>
        })}
      </section>

      <section className="space-y-3">
        <h2 className="font-bold text-lg lg:text-xl">Reportes disponibles</h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
          {reportes.map((r) => (
            <Link key={r.slug} href={`/dashboard/reportes/${r.slug}`} className="bg-white-main rounded-xl shadow p-4 hover:shadow-lg hover:bg-orange-50 transition-all space-y-1">
              <h3 className="font-bold text-rojo_section">{r.titulo}</h3>
              <p className="text-sm text-gray-600">{r.descripcion}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
