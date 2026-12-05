'use client'

import { Campo } from "../crud/CrudPagina"
import { sel } from "../crud/recursos"
import { Columna, Fila, rutas } from "../tabla/Tabla"
import { ReporteConfig } from "./ReportePagina"
import { ReporteBuscarSchema, ReporteLotesSchema, ReporteRangoSchema, ReporteSinFiltrosSchema } from "@/schemas/RecursosSchemas"

const col = (label: string, key: string, extra: Partial<Columna> = {}): Columna => ({ label, key, ...extra })
const num = (label: string, key: string) => col(label, key, { tipo: 'num' })
const moneda = (label: string, key: string) => col(label, key, { tipo: 'moneda' })
const fecha = (label: string, key: string) => col(label, key, { tipo: 'fecha' })

// Fechas en hora local (toISOString usa UTC y de noche en Perú daría el día siguiente)
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const hoy = () => iso(new Date())
const inicioMes = (mesesAtras: number) => {
  const d = new Date()
  return iso(new Date(d.getFullYear(), d.getMonth() - mesesAtras, 1))
}
const finMes = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return iso(new Date(y, m, 0))
}

const rango: Campo[] = [{ name: 'desde', label: 'Desde', type: 'date' }, { name: 'hasta', label: 'Hasta', type: 'date' }]

const colorEstado: Record<string, string> = { VENCIDO: 'bg-red-100 text-red-700', CRITICO: 'bg-orange-100 text-orange-700', 'POR VENCER': 'bg-yellow-100 text-yellow-800' }

const rutaGrupo = (agrupar: string) => (f: Fila) =>
  agrupar === 'categoria' ? rutas.categoria(f.id) : agrupar === 'marca' ? rutas.marca(f.id) : rutas.almacen(f.id)

export const reportes: ReporteConfig[] = [
  {
    slug: 'stock-bajo', titulo: 'Stock bajo mínimo', url: '/reportes/stock-bajo', paginado: true,
    descripcion: 'Productos cuyo stock actual está en o por debajo del mínimo (suma de mínimos de sus variantes activas), con la cantidad sugerida para reponer hasta el máximo.',
    filtros: [{ name: 'buscar', label: 'Buscar producto o SKU' }, sel.categoria()],
    schema: ReporteBuscarSchema, inicial: {},
    columnas: () => [
      col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('SKU', 'nombre_sku'),
      col('Categoría', 'categoria', { href: (f) => rutas.categoria(f.id_categoria) }),
      col('Marca', 'marca', { href: (f) => rutas.marca(f.id_marca) }), col('Unidad', 'unidad'),
      num('Stock actual', 'stock_actual'), num('Mínimo', 'stock_minimo'), num('Máximo', 'stock_maximo'),
      num('Faltante', 'faltante'), num('Sugerido reponer', 'sugerido_reponer'), moneda('Costo reposición', 'costo_reposicion'),
    ],
    verHref: () => (f) => rutas.producto(f.id_producto),
    grafico: { tipo: 'barras', x: 'producto', series: [{ key: 'stock_actual', label: 'Stock actual' }, { key: 'stock_minimo', label: 'Mínimo' }] },
  },
  {
    slug: 'lotes-vencimiento', titulo: 'Lotes por vencer', url: '/reportes/lotes-vencimiento', paginado: true,
    descripcion: 'Lotes con stock que vencen dentro del plazo indicado o que ya vencieron, con su valor a costo en riesgo.',
    filtros: [
      { name: 'dias', label: 'Días hacia adelante', type: 'number' },
      { name: 'estado', label: 'Estado', type: 'select', fijas: [
        { value: 'por_vencer', label: 'Por vencer' }, { value: 'vencidos', label: 'Vencidos' }, { value: 'todos', label: 'Todos' }] },
      sel.almacen(),
    ],
    schema: ReporteLotesSchema, inicial: { dias: '30', estado: 'por_vencer' },
    columnas: () => [
      col('Lote', 'codigo_lote', { href: (f) => rutas.lote(f.id_lote) }),
      col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('Categoría', 'categoria'),
      fecha('Ingreso', 'fecha_ingreso'), fecha('Vencimiento', 'fecha_vencimiento'), num('Días', 'dias_para_vencer'),
      num('Stock', 'stock'), moneda('Valor en riesgo', 'valor_costo'),
      col('Estado', 'estado', { render: (f) => <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colorEstado[f.estado] ?? ''}`}>{f.estado}</span> }),
    ],
    verHref: () => (f) => rutas.lote(f.id_lote),
  },
  {
    slug: 'valorizacion', titulo: 'Valorización del inventario', url: '/reportes/valorizacion', paginado: false,
    descripcion: 'Valor del stock a precio de costo y de venta (promedio de las variantes de cada producto), con su margen y participación.',
    filtros: [{ name: 'agrupar', label: 'Agrupar por', type: 'select', fijas: [
      { value: 'almacen', label: 'Almacén' }, { value: 'categoria', label: 'Categoría' }, { value: 'marca', label: 'Marca' }] }],
    schema: ReporteSinFiltrosSchema, inicial: { agrupar: 'almacen' },
    columnas: (f) => [
      col(f.agrupar === 'categoria' ? 'Categoría' : f.agrupar === 'marca' ? 'Marca' : 'Almacén', 'nombre', { href: rutaGrupo(f.agrupar) }),
      num('Productos', 'productos'), num('Unidades', 'unidades'), moneda('Valor costo', 'valor_costo'),
      moneda('Valor venta', 'valor_venta'), moneda('Margen', 'margen'), num('% del total', 'porcentaje'),
    ],
    verHref: (f) => rutaGrupo(f.agrupar),
    totales: [num('Productos', 'productos'), num('Unidades', 'unidades'), moneda('Valor costo', 'valor_costo'), moneda('Valor venta', 'valor_venta'), moneda('Margen', 'margen')],
    grafico: { tipo: 'barras', x: 'nombre', series: [{ key: 'valor_costo', label: 'Costo' }, { key: 'valor_venta', label: 'Venta' }] },
  },
  {
    slug: 'movimientos', titulo: 'Entradas y salidas por mes', url: '/reportes/movimientos', paginado: false,
    descripcion: 'Compras (entradas) y salidas agrupadas por mes. Cada mes enlaza a la rotación de productos de ese mes.',
    filtros: [...rango, sel.almacen()],
    schema: ReporteRangoSchema, inicial: { desde: inicioMes(5), hasta: hoy() },
    columnas: () => [
      col('Mes', 'mes', { href: (f) => `/dashboard/reportes/rotacion?desde=${f.mes}-01&hasta=${finMes(f.mes)}` }),
      num('Compras', 'compras'), moneda('Monto compras', 'monto_compras'), num('Unid. entrada', 'unidades_entrada'),
      num('Salidas', 'salidas'), num('Unid. salida', 'unidades_salida'), num('Variación', 'variacion'),
    ],
    verHref: () => (f) => `/dashboard/reportes/rotacion?desde=${f.mes}-01&hasta=${finMes(f.mes)}`,
    totales: [num('Compras', 'compras'), moneda('Monto compras', 'monto_compras'), num('Unid. entrada', 'unidades_entrada'), num('Unid. salida', 'unidades_salida'), num('Variación', 'variacion')],
    grafico: { tipo: 'lineas', x: 'mes', series: [{ key: 'unidades_entrada', label: 'Entradas' }, { key: 'unidades_salida', label: 'Salidas' }] },
  },
  {
    slug: 'rotacion', titulo: 'Rotación de productos', url: '/reportes/rotacion', paginado: true,
    descripcion: 'Unidades que entraron y salieron por producto en el rango, consumo diario y días que alcanza el stock actual. Ordena por "menos" para ver productos sin movimiento.',
    filtros: [...rango, { name: 'orden', label: 'Orden', type: 'select', fijas: [
      { value: 'mas', label: 'Más salidas primero' }, { value: 'menos', label: 'Menos salidas primero (sin movimiento)' }] }, sel.categoria()],
    schema: ReporteRangoSchema, inicial: { desde: inicioMes(1), hasta: hoy(), orden: 'mas' },
    columnas: () => [
      col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }),
      col('Categoría', 'categoria', { href: (f) => rutas.categoria(f.id_categoria) }), col('Unidad', 'unidad'),
      num('Stock', 'stock_actual'), num('Entradas', 'unidades_entrada'), num('Salidas', 'unidades_salida'),
      num('N° salidas', 'num_salidas'), fecha('Última salida', 'ultima_salida'),
      num('Consumo diario', 'consumo_diario'), num('Días de cobertura', 'dias_cobertura'),
    ],
    verHref: () => (f) => rutas.producto(f.id_producto),
    grafico: { tipo: 'barras', x: 'producto', series: [{ key: 'unidades_entrada', label: 'Entradas' }, { key: 'unidades_salida', label: 'Salidas' }] },
  },
  {
    slug: 'compras-proveedor', titulo: 'Compras por proveedor', url: '/reportes/compras-proveedor', paginado: true,
    descripcion: 'Ranking de proveedores por monto comprado en el rango, con número de compras, ticket promedio y productos distintos.',
    filtros: rango, schema: ReporteRangoSchema, inicial: { desde: inicioMes(5), hasta: hoy() },
    columnas: () => [
      col('Proveedor', 'proveedor', { href: (f) => rutas.proveedor(f.id_proveedor) }), col('RUC', 'ruc'),
      num('Compras', 'num_compras'), moneda('Total comprado', 'total_comprado'), moneda('Ticket promedio', 'ticket_promedio'),
      fecha('Última compra', 'ultima_compra'), num('Productos distintos', 'productos_distintos'),
    ],
    verHref: () => (f) => rutas.proveedor(f.id_proveedor),
    grafico: { tipo: 'barras', x: 'proveedor', series: [{ key: 'total_comprado', label: 'Total comprado (S/)' }] },
  },
]
