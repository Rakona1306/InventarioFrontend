/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { ReactNode } from "react"
import Link from "next/link"
import { FaEye, FaPencil, FaTrashCan } from "react-icons/fa6"

// Tabla única del sistema: mismo estilo, alineación y formato en listados, detalles y reportes.
export type Fila = Record<string, any>

export interface Columna {
  label: string
  key?: string
  // num/moneda se alinean a la derecha con cifras tabulares; fecha recorta la hora
  tipo?: 'texto' | 'num' | 'moneda' | 'fecha' | 'siNo'
  render?: (f: Fila) => ReactNode
  href?: (f: Fila) => string | null | undefined   // enlaza la celda a la vista de detalle de la conexión
}

const nf = new Intl.NumberFormat('es-PE', { maximumFractionDigits: 3 })
const mf = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' })

/** Valor plano (para Excel) de una celda. */
export function valorPlano(c: Columna, f: Fila): string | number {
  const v = c.key ? f[c.key] : undefined
  if (v === null || v === undefined || v === '') return ''
  if (c.tipo === 'num' || c.tipo === 'moneda') return Number(v)
  if (c.tipo === 'siNo') return Number(v) ? 'Sí' : 'No'
  if (c.tipo === 'fecha') return String(v).slice(0, 10)
  return typeof v === 'object' ? '' : v
}

function valorCelda(c: Columna, f: Fila): ReactNode {
  if (c.render) return c.render(f)
  const v = c.key ? f[c.key] : undefined
  if (v === null || v === undefined || v === '') return '-'
  if (c.tipo === 'num') return nf.format(Number(v))
  if (c.tipo === 'moneda') return mf.format(Number(v))
  if (c.tipo === 'fecha') return String(v).slice(0, 10)
  if (c.tipo === 'siNo') return Number(v) ? 'Sí' : 'No'
  return String(v)
}

const derecha = (c: Columna) => c.tipo === 'num' || c.tipo === 'moneda'

/** Valor formateado (y enlazado si la columna tiene href), para fichas fuera de la tabla. */
export function Celda({ c, f }: { c: Columna; f: Fila }) {
  const href = c.href?.(f)
  const contenido = valorCelda(c, f)
  return href ? <Link href={href} className="text-rojo_section hover:underline">{contenido}</Link> : <>{contenido}</>
}

export function AccionIcono({ tipo, onClick, href, titulo }: {
  tipo: 'ver' | 'editar' | 'eliminar'; onClick?: () => void; href?: string; titulo?: string
}) {
  const cfg = {
    ver: { icono: <FaEye />, clase: 'text-blue-600', t: 'Ver detalle' },
    editar: { icono: <FaPencil />, clase: 'text-green-600', t: 'Editar' },
    eliminar: { icono: <FaTrashCan />, clase: 'text-red-600', t: 'Eliminar' },
  }[tipo]
  const t = titulo ?? cfg.t
  return href
    ? <Link href={href} title={t} aria-label={t} className={cfg.clase}>{cfg.icono}</Link>
    : <button type="button" title={t} aria-label={t} className={cfg.clase} onClick={onClick}>{cfg.icono}</button>
}

export function Tabla({ columnas, filas, cargando = false, vacio = 'Sin registros', verHref, acciones, id }: {
  columnas: Columna[]
  filas: Fila[]
  cargando?: boolean
  vacio?: string
  verHref?: (f: Fila) => string | null | undefined
  acciones?: (f: Fila) => ReactNode
  id?: string
}) {
  const conAcciones = !!verHref || !!acciones
  return (
    <div className="w-full overflow-x-auto rounded-xl bg-white-main shadow">
      <table id={id} className="w-full text-sm">
        <thead>
          <tr className="bg-gradient-to-b from-orange-500 to-orange-600 text-white-main">
            {columnas.map((c) => (
              <th key={c.label} scope="col" className={`px-3 py-2 font-semibold whitespace-nowrap ${derecha(c) ? 'text-right' : 'text-left'}`}>{c.label}</th>
            ))}
            {conAcciones && <th scope="col" className="px-3 py-2 text-left print:hidden">Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {cargando && filas.length === 0 && (
            Array.from({ length: 6 }).map((_, i) => (
              <tr key={`skeleton-${i}`} className={i % 2 === 0 ? 'bg-gray-200/60' : ''}>
                {columnas.map((c) => (
                  <td key={c.label} className="px-3 py-3">
                    <div className="h-4 rounded bg-gray-300 animate-pulse" />
                  </td>
                ))}
                {conAcciones && <td className="px-3 py-3 print:hidden"><div className="h-4 w-12 rounded bg-gray-300 animate-pulse" /></td>}
              </tr>
            ))
          )}
          {!cargando && filas.length === 0 && (
            <tr><td colSpan={columnas.length + 1} className="px-3 py-8 text-center text-gray-500">{vacio}</td></tr>
          )}
          {filas.map((f, i) => (
            <tr key={f.id ?? i} className={`${i % 2 === 0 ? 'bg-gray-200/60' : ''} hover:bg-orange-50 transition-colors`}>
              {columnas.map((c) => (
                <td key={c.label} className={`px-3 py-2 ${derecha(c) ? 'text-right tabular-nums whitespace-nowrap' : ''} ${c.tipo === 'fecha' ? 'whitespace-nowrap' : ''}`}>
                  <Celda c={c} f={f} />
                </td>
              ))}
              {conAcciones && (
                <td className="px-3 py-2 print:hidden">
                  <div className="flex items-center gap-3">
                    {verHref?.(f) && <AccionIcono tipo="ver" href={verHref(f)!} />}
                    {acciones?.(f)}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Enlaces a las vistas de detalle (una por entidad). */
export const rutas = {
  producto: (id?: number | null) => id ? `/dashboard/productos/${id}` : null,
  variante: (id?: number | null) => id ? `/dashboard/variantes/${id}` : null,
  lote: (id?: number | null) => id ? `/dashboard/lotes/${id}` : null,
  categoria: (id?: number | null) => id ? `/dashboard/categorias/${id}` : null,
  marca: (id?: number | null) => id ? `/dashboard/marcas/${id}` : null,
  unidad: (id?: number | null) => id ? `/dashboard/unidades-medida/${id}` : null,
  atributo: (id?: number | null) => id ? `/dashboard/atributos/${id}` : null,
  atributoValor: (id?: number | null) => id ? `/dashboard/atributo-valores/${id}` : null,
  proveedor: (id?: number | null) => id ? `/dashboard/proveedores/${id}` : null,
  almacen: (id?: number | null) => id ? `/dashboard/almacenes/${id}` : null,
  ubicacion: (id?: number | null) => id ? `/dashboard/ubicaciones/${id}` : null,
  usuario: (id?: number | null) => id ? `/dashboard/usuarios/${id}` : null,
  rol: (id?: number | null) => id ? `/dashboard/roles/${id}` : null,
  pagina: (id?: number | null) => id ? `/dashboard/paginas/${id}` : null,
  compra: (id?: number | null) => id ? `/dashboard/compras/${id}` : null,
  salida: (id?: number | null) => id ? `/dashboard/salidas/${id}` : null,
}
