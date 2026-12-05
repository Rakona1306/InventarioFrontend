'use client'

import { IoWarning } from "react-icons/io5"
import { ProductoListItem } from "@/interfaces/ProductoInterface"
import { Columna, rutas, Tabla } from "../../tabla/Tabla"

const precio = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' })
const precioRango = (min: string | null, max: string | null) => {
  if (!min && !max) return '-'
  if (min === max || !max) return precio.format(Number(min))
  return `${precio.format(Number(min))} – ${precio.format(Number(max))}`
}

const columnas: Columna[] = [
  { label: 'Código', key: 'id', tipo: 'num' },
  { label: 'Nombre', key: 'nombre', href: (f) => rutas.producto(f.id) },
  { label: 'SKU', key: 'nombre_sku' },
  { label: 'Categoría', key: 'categoria', href: (f) => rutas.categoria(f.id_categoria) },
  { label: 'Marca', key: 'marca', href: (f) => rutas.marca(f.id_marca) },
  {
    label: 'Stock', key: 'stock_total', tipo: 'num',
    render: (f) => (
      <span className="inline-flex items-center gap-1 justify-end">
        {Number(f.stock_total ?? 0) < 20 && <IoWarning className="text-red-500" title="Hay poco stock" />}
        {Number(f.stock_total ?? 0).toLocaleString('es-PE')}
      </span>
    ),
  },
  { label: 'Variantes', key: 'variantes_activas', tipo: 'num', render: (f) => `${f.variantes_activas}/${f.total_variantes}` },
  { label: 'Precio', tipo: 'moneda', render: (f) => precioRango(f.precio_venta_min, f.precio_venta_max) },
]

export default function ListaProductos({ productos }: { productos: ProductoListItem[] }) {
  return <Tabla columnas={columnas} filas={productos} vacio="No hay productos" verHref={(f) => rutas.producto(f.id)} />
}
