'use client'

import { apiAuth } from "../../fonts/helper/global"
import { Campo, RecursoConfig } from "./CrudPagina"
import { Columna, rutas } from "../tabla/Tabla"
import {
  AlmacenSchema, AtributoValorSchema, CategoriaSchema, LoteEditarSchema, LoteSchema, NombreSchema, PaginaSchema,
  PresentacionSchema, ProductoProveedorSchema, ProveedorSchema, StockAjusteSchema, StockEditarSchema,
  UbicacionSchema, UnidadMedidaSchema, VarianteSchema,
} from "@/schemas/RecursosSchemas"
import { AccionesLote, AccionesVariante } from "./AccionesProducto"

const col = (label: string, key: string, extra: Partial<Columna> = {}): Columna => ({ label, key, ...extra })
const num = (label: string, key: string) => col(label, key, { tipo: 'num' })
const activo = col('Activo', 'activo', { tipo: 'siNo' })

// Selects reutilizables
export const sel = {
  categoria: (name = 'id_categoria', label = 'Categoría'): Campo => ({ name, label, type: 'select', opciones: { url: '/categorias', label: (r) => r.nombre } }),
  marca: (): Campo => ({ name: 'id_marca', label: 'Marca', type: 'select', opciones: { url: '/marcas', label: (r) => r.nombre } }),
  unidad: (): Campo => ({ name: 'id_unidad_medida', label: 'Unidad de medida', type: 'select', opciones: { url: '/unidades-medida', label: (r) => `${r.nombre} (${r.abreviatura})` } }),
  atributo: (): Campo => ({ name: 'id_atributo', label: 'Atributo', type: 'select', opciones: { url: '/atributos', label: (r) => r.nombre } }),
  almacen: (): Campo => ({ name: 'id_almacen', label: 'Almacén', type: 'select', opciones: { url: '/almacenes', label: (r) => r.nombre } }),
  producto: (): Campo => ({ name: 'id_producto', label: 'Producto', type: 'select', opciones: { url: '/productos', label: (r) => r.nombre } }),
  proveedor: (): Campo => ({ name: 'id_proveedor', label: 'Proveedor', type: 'select', opciones: { url: '/proveedores', label: (r) => r.nombre } }),
  activo: (): Campo => ({ name: 'activo', label: 'Estado', type: 'select', fijas: [{ value: '', label: 'Todos' }, { value: '1', label: 'Activos' }, { value: '0', label: 'Inactivos' }] }),
}

// ---- Organización ----
export const paginas: RecursoConfig = {
  titulo: 'Páginas', listUrl: '/paginas', url: '/paginas', schema: PaginaSchema, verHref: (f) => rutas.pagina(f.id),
  columnas: [num('ID', 'id'), col('Nombre', 'nombre', { href: (f) => rutas.pagina(f.id) }), col('Ruta', 'ruta')],
  campos: [{ name: 'nombre', label: 'Nombre (ej. REPORTES)' }, { name: 'ruta', label: 'Ruta (ej. reportes)' }],
}

// ---- Catálogos ----
export const categorias: RecursoConfig = {
  titulo: 'Categorías', listUrl: '/categorias', url: '/categorias', schema: CategoriaSchema, verHref: (f) => rutas.categoria(f.id),
  filtros: [sel.activo()],
  columnas: [
    col('Nombre', 'nombre', { href: (f) => rutas.categoria(f.id) }), col('Descripción', 'descripcion'),
    col('Padre', 'categoria_padre', { href: (f) => rutas.categoria(f.id_categoria_padre) }),
    num('Productos', 'total_productos'), num('Subcategorías', 'total_subcategorias'), activo,
  ],
  campos: [
    { name: 'nombre', label: 'Nombre' },
    sel.categoria('id_categoria_padre', 'Categoría padre (opcional)'),
    { name: 'descripcion', label: 'Descripción', type: 'textarea' },
    { name: 'activo', label: 'Activo', type: 'checkbox' },
  ],
}

export const marcas: RecursoConfig = {
  titulo: 'Marcas', listUrl: '/marcas', url: '/marcas', schema: NombreSchema, verHref: (f) => rutas.marca(f.id),
  columnas: [num('ID', 'id'), col('Nombre', 'nombre', { href: (f) => rutas.marca(f.id) })],
  campos: [{ name: 'nombre', label: 'Nombre' }],
}

export const unidadesMedida: RecursoConfig = {
  titulo: 'Unidades de medida', listUrl: '/unidades-medida', url: '/unidades-medida', schema: UnidadMedidaSchema, verHref: (f) => rutas.unidad(f.id),
  columnas: [col('Nombre', 'nombre', { href: (f) => rutas.unidad(f.id) }), col('Abreviatura', 'abreviatura'), num('Productos', 'total_productos')],
  campos: [{ name: 'nombre', label: 'Nombre' }, { name: 'abreviatura', label: 'Abreviatura' }],
}

export const atributos: RecursoConfig = {
  titulo: 'Atributos', listUrl: '/atributos', url: '/atributos', schema: NombreSchema, verHref: (f) => rutas.atributo(f.id),
  columnas: [num('ID', 'id'), col('Nombre', 'nombre', { href: (f) => rutas.atributo(f.id) })],
  campos: [{ name: 'nombre', label: 'Nombre (ej. Color, Talla)' }],
}

export const atributoValores: RecursoConfig = {
  titulo: 'Valores de atributo', listUrl: '/atributo-valores', url: '/atributo-valores', schema: AtributoValorSchema, verHref: (f) => rutas.atributoValor(f.id),
  filtros: [sel.atributo()],
  columnas: [col('Atributo', 'atributo', { href: (f) => rutas.atributo(f.id_atributo) }), col('Valor', 'valor', { href: (f) => rutas.atributoValor(f.id) }), num('Variantes que lo usan', 'variantes_que_lo_usan')],
  campos: [sel.atributo(), { name: 'valor', label: 'Valor (ej. Rojo)' }],
}

// ---- Maestros ----
export const proveedores: RecursoConfig = {
  titulo: 'Proveedores', listUrl: '/proveedores', url: '/proveedores', schema: ProveedorSchema, verHref: (f) => rutas.proveedor(f.id),
  // El listado no trae la dirección
  cargarFila: async (f) => (await apiAuth.get(`/proveedores/${f.id}`)).data,
  filtros: [sel.activo()],
  columnas: [
    col('Nombre', 'nombre', { href: (f) => rutas.proveedor(f.id) }), col('RUC', 'ruc'), col('Razón social', 'razon_social'),
    col('Teléfono', 'telefono'), col('Email', 'email'), col('Contacto', 'contacto_nombre'), num('Productos', 'total_productos'), activo,
  ],
  campos: [
    { name: 'nombre', label: 'Nombre' }, { name: 'ruc', label: 'RUC' },
    { name: 'razon_social', label: 'Razón social' }, { name: 'contacto_nombre', label: 'Nombre de contacto' },
    { name: 'telefono', label: 'Teléfono' }, { name: 'email', label: 'Email', type: 'email' },
    { name: 'direccion', label: 'Dirección', type: 'textarea' }, { name: 'activo', label: 'Activo', type: 'checkbox' },
  ],
}

export const almacenes: RecursoConfig = {
  titulo: 'Almacenes', listUrl: '/almacenes', url: '/almacenes', schema: AlmacenSchema, verHref: (f) => rutas.almacen(f.id),
  filtros: [sel.activo()],
  columnas: [
    col('Nombre', 'nombre', { href: (f) => rutas.almacen(f.id) }), col('Dirección', 'direccion'),
    col('Responsable', 'responsable', { href: (f) => rutas.usuario(f.id_responsable) }), num('Ubicaciones', 'total_ubicaciones'), activo,
  ],
  campos: [
    { name: 'nombre', label: 'Nombre' },
    // Requiere permiso USUARIOS para listar; sin él el select queda vacío y se guarda sin responsable
    { name: 'id_responsable', label: 'Responsable', type: 'select', opciones: { url: '/usuarios?limit=100', lista: (d) => d?.usuarios ?? [], label: (r) => `${r.nombres} ${r.apellidos}` } },
    { name: 'direccion', label: 'Dirección', type: 'textarea' }, { name: 'activo', label: 'Activo', type: 'checkbox' },
  ],
}

export const ubicaciones: RecursoConfig = {
  titulo: 'Ubicaciones', listUrl: '/ubicaciones', url: '/ubicaciones', schema: UbicacionSchema, verHref: (f) => rutas.ubicacion(f.id),
  filtros: [sel.almacen()],
  columnas: [col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }), col('Código', 'codigo', { href: (f) => rutas.ubicacion(f.id) }), col('Descripción', 'descripcion'), num('Filas de stock', 'filas_de_stock')],
  campos: [sel.almacen(), { name: 'codigo', label: 'Código (ej. A-02)' }, { name: 'descripcion', label: 'Descripción', type: 'textarea' }],
}

// ---- Stock (página PRODUCTOS) ----
const camposStock = (conProducto: boolean): Campo[] => [
  ...(conProducto ? [{ ...sel.producto(), soloCrear: true }] : []),
  { ...sel.almacen(), soloCrear: true },
  { name: 'id_ubicacion', label: 'Ubicación (opcional)', type: 'select', soloCrear: true,
    opciones: { url: (v) => v.id_almacen ? `/ubicaciones?id_almacen=${v.id_almacen}` : null, label: (r) => r.codigo } },
  { name: 'id_lote', label: 'Lote (opcional)', type: 'select', soloCrear: true,
    opciones: { url: (v) => v.id_producto ? `/productos/${v.id_producto}/lotes` : null, label: (r) => r.codigo_lote } },
  { name: 'cantidad', label: 'Cantidad (al crear: + suma / − resta; al editar: conteo exacto)', type: 'number', step: 0.001 },
]

const stockBase = (conProducto: boolean): RecursoConfig => ({
  titulo: 'Stock', listUrl: '/stock', url: '/stock', buscar: false,
  schema: StockAjusteSchema, schemaEditar: StockEditarSchema,
  filtros: conProducto ? [sel.producto(), sel.almacen()] : [sel.almacen()],
  columnas: [
    ...(conProducto ? [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) })] : []),
    col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }),
    col('Ubicación', 'ubicacion', { href: (f) => rutas.ubicacion(f.id_ubicacion) }),
    col('Lote', 'codigo_lote', { href: (f) => rutas.lote(f.id_lote) }),
    col('Vencimiento', 'fecha_vencimiento', { tipo: 'fecha' }), num('Cantidad', 'cantidad'),
  ],
  campos: camposStock(conProducto),
  guardar: (v, fila) => fila ? apiAuth.put(`/stock/${fila.id}`, { cantidad: v.cantidad }) : apiAuth.post('/stock/ajustar', v),
})
export const stock = stockBase(true)
export const stockProducto = (idProducto: number): RecursoConfig => ({
  ...stockBase(false),
  query: { id_producto: idProducto }, fijos: { id_producto: idProducto },
  // El select de lote depende de id_producto, que aquí es fijo
  campos: camposStock(false).map((c) => c.name === 'id_lote'
    ? { ...c, opciones: { ...c.opciones!, url: `/productos/${idProducto}/lotes` } } : c),
})

// ---- Sub-recursos de un producto ----
export const variantes = (idProducto: number): RecursoConfig => ({
  titulo: 'Variantes', listUrl: `/productos/${idProducto}/variantes`, url: '/variantes', buscar: false,
  schema: VarianteSchema, fijos: { id_producto: idProducto }, verHref: (f) => rutas.variante(f.id),
  cargarFila: async (f) => (await apiAuth.get(`/variantes/${f.id}`)).data.variante,
  columnas: [
    col('SKU', 'codigo_sku', { href: (f) => rutas.variante(f.id) }), col('Cód. barras', 'codigo_barras'),
    col('P. compra', 'precio_compra', { tipo: 'moneda' }), col('P. venta', 'precio_venta', { tipo: 'moneda' }),
    num('Stock mín.', 'stock_minimo'), num('Stock máx.', 'stock_maximo'),
    col('Atributos', 'atributos'), num('Presentaciones', 'total_presentaciones'), activo,
  ],
  campos: [
    { name: 'codigo_sku', label: 'SKU' }, { name: 'codigo_barras', label: 'Código de barras' },
    { name: 'precio_compra', label: 'Precio compra', type: 'number', step: 0.01 },
    { name: 'precio_venta', label: 'Precio venta', type: 'number', step: 0.01 },
    { name: 'stock_minimo', label: 'Stock mínimo', type: 'number' }, { name: 'stock_maximo', label: 'Stock máximo', type: 'number' },
    { name: 'peso', label: 'Peso', type: 'number', step: 0.001 }, sel.unidad(),
    { name: 'imagen', label: 'Imagen (ruta o URL)' }, { name: 'activo', label: 'Activo', type: 'checkbox' },
  ],
  acciones: (f, recargar) => <AccionesVariante fila={f} recargar={recargar} />,
})

export const presentaciones = (idVariante: number): RecursoConfig => ({
  titulo: 'Presentaciones', listUrl: `/variantes/${idVariante}/presentaciones`, url: '/presentaciones', buscar: false,
  schema: PresentacionSchema, fijos: { id_variante: idVariante },
  columnas: [col('Nombre', 'nombre'), num('Unidades', 'unidades_por_presentacion'), num('Peso bruto', 'peso_bruto'), num('Largo', 'largo'), num('Ancho', 'ancho'), num('Alto', 'alto')],
  campos: [
    { name: 'nombre', label: 'Nombre (ej. Caja x12)' },
    { name: 'unidades_por_presentacion', label: 'Unidades por presentación', type: 'number' },
    { name: 'peso_bruto', label: 'Peso bruto', type: 'number', step: 0.001 },
    { name: 'largo', label: 'Largo', type: 'number', step: 0.01 },
    { name: 'ancho', label: 'Ancho', type: 'number', step: 0.01 },
    { name: 'alto', label: 'Alto', type: 'number', step: 0.01 },
  ],
})

export const lotes = (idProducto: number): RecursoConfig => ({
  titulo: 'Lotes', listUrl: `/productos/${idProducto}/lotes`, url: '/lotes', buscar: false,
  schema: LoteSchema, schemaEditar: LoteEditarSchema, fijos: { id_producto: idProducto }, verHref: (f) => rutas.lote(f.id),
  columnas: [
    col('Código', 'codigo_lote', { href: (f) => rutas.lote(f.id) }), col('Ingreso', 'fecha_ingreso', { tipo: 'fecha' }),
    col('Vencimiento', 'fecha_vencimiento', { tipo: 'fecha' }), num('Días p/ vencer', 'dias_para_vencer'), num('Stock', 'stock_total'),
  ],
  campos: [
    { name: 'codigo_lote', label: 'Código de lote' },
    { name: 'fecha_ingreso', label: 'Fecha de ingreso', type: 'date' },
    { name: 'fecha_vencimiento', label: 'Fecha de vencimiento', type: 'date' },
  ],
  acciones: (f) => <AccionesLote fila={f} />,
})

export const proveedoresProducto = (idProducto: number): RecursoConfig => {
  const url = `/productos/${idProducto}/proveedores`
  return {
    titulo: 'Proveedores del producto', listUrl: url, url, buscar: false, schema: ProductoProveedorSchema,
    rutaFila: (f) => `${url}/${f.id_proveedor}`, verHref: (f) => rutas.proveedor(f.id_proveedor),
    guardar: (v) => apiAuth.post(url, v), // el POST asigna o actualiza
    columnas: [col('Proveedor', 'proveedor', { href: (f) => rutas.proveedor(f.id_proveedor) }), col('RUC', 'ruc'), col('Código', 'codigo_proveedor'), col('Precio ref.', 'precio_referencial', { tipo: 'moneda' })],
    campos: [
      sel.proveedor(),
      { name: 'precio_referencial', label: 'Precio referencial', type: 'number', step: 0.01 },
      { name: 'codigo_proveedor', label: 'Código del proveedor' },
    ],
  }
}

// Entradas (compras) y salidas del producto, solo lectura
export const movimientosProducto = (idProducto: number): RecursoConfig => ({
  titulo: 'Movimientos', listUrl: `/productos/${idProducto}/movimientos`, url: '', buscar: false,
  crear: false, editar: false, eliminar: false, schema: NombreSchema, campos: [],
  verHref: (f) => (f.tipo === 'ENTRADA' ? rutas.compra(f.id_documento) : rutas.salida(f.id_documento)),
  columnas: [
    col('Fecha', 'fecha', { tipo: 'fecha' }), col('Tipo', 'tipo'),
    col('Documento', 'referencia', { href: (f) => f.tipo === 'ENTRADA' ? rutas.compra(f.id_documento) : rutas.salida(f.id_documento) }),
    col('Proveedor / destino', 'tercero'), col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }),
    num('Cantidad', 'cantidad'), col('P. unitario', 'precio_unitario', { tipo: 'moneda' }),
  ],
})
