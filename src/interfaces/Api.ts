// Tipos de TODAS las rutas de InventarioBackend/routes/api.php (ver InventarioBackend/docs/api.md).
// Productos (listado/detalle) y Roles ya tienen sus tipos en ProductoInterface.ts y RolInterface.ts.
// Los decimales llegan como string ("4.50") y los booleanos de BD como 0/1.

export type Flag = 0 | 1

// ---- Contratos comunes ----
export interface Paginado<T> { data: T[]; total: number }
export interface ListarParams { buscar?: string; limite?: number; offset?: number }
export interface EliminarResponse { mensaje?: string; filas: number }
export interface ApiError { error?: string; message?: string; errors?: Record<string, string[]> }

// ---- 1. Auth ----
export interface LoginPayload { email: string; password: string }
export interface RegisterPayload {
  nombres: string; apellidos: string; edad?: number | null; celular?: string
  dni: string; email: string; password: string; password_confirmation: string
}
export interface PermisoUsuario {
  id_pagina: number; pagina: string; ruta: string
  puede_ver: Flag; puede_crear: Flag; puede_editar: Flag; puede_eliminar: Flag
}
export interface UsuarioApi {
  id: number; nombres: string; apellidos: string; edad: number | null; telefono: string | null
  dni: string; email: string; id_role: number; rol?: string; created_at?: string; updated_at?: string
}
export interface LoginResponse {
  access_token: string; token_type: 'bearer'; expires_in: number
  usuario: UsuarioApi; permisos: PermisoUsuario[]
}
export interface MeResponse { usuario: UsuarioApi; permisos: PermisoUsuario[] }

// ---- 2. Usuarios ----
export interface UsuariosParams { page?: number; limit?: number; buscar?: string; id_role?: number }
export interface UsuarioPayload {
  nombres: string; apellidos: string; edad?: number | null; telefono?: string
  dni: string; email: string; id_role: number
}
export interface UsuarioCrearPayload extends UsuarioPayload { contrasenia: string }
export interface UsuarioDetalle { usuario: UsuarioApi; permisos: PermisoUsuario[] }
export interface CambiarContraseniaPayload { password: string }
export interface VerificarPermisoPayload { ruta: string; accion: 'ver' | 'crear' | 'editar' | 'eliminar' }
export interface VerificarPermisoResponse { permitido: boolean }

// ---- 3. Roles (complementa RolInterface.ts) ----
export interface RolPayload { nombre: string; paginas?: number[] }
export interface PermisoSync {
  id_pagina: number; puede_ver: Flag; puede_crear: Flag; puede_editar: Flag; puede_eliminar: Flag
}
export interface SincronizarPermisosPayload { permisos: PermisoSync[] }

// ---- 4. Páginas ----
export interface Pagina { id: number; nombre: string; ruta: string }
export type PaginaPayload = Omit<Pagina, 'id'>

// ---- 5. Productos: escritura (lectura en ProductoInterface.ts) ----
export interface PresentacionPayload {
  nombre: string; unidades_por_presentacion?: number | null
  peso_bruto?: number | null; largo?: number | null; ancho?: number | null; alto?: number | null
}
export interface VarianteBase {
  codigo_sku: string; codigo_barras?: string | null; peso?: number | null; id_unidad_medida?: number | null
  precio_compra: number; precio_venta: number; imagen?: string | null
  stock_minimo?: number | null; stock_maximo?: number | null; activo?: boolean | Flag
}
export interface ProductoProveedorPayload {
  id_proveedor: number; precio_referencial?: number | null; codigo_proveedor?: string | null
}
export interface StockInicialPayload {
  id_almacen: number; id_ubicacion?: number | null; cantidad: number
  codigo_lote?: string | null; fecha_ingreso?: string | null; fecha_vencimiento?: string | null
}
export interface ProductoUpdatePayload {
  nombre: string; descripcion?: string | null; requiere_vencimiento?: boolean
  id_categoria: number; id_marca?: number | null; id_unidad_medida: number; nombre_sku?: string | null
}
export interface ProductoCrearPayload extends ProductoUpdatePayload {
  variantes: (VarianteBase & { atributos?: number[]; presentaciones?: PresentacionPayload[] })[]
  proveedores?: ProductoProveedorPayload[]
  stock_inicial?: StockInicialPayload[]
}
export interface ProductoEstadoResponse { id_producto: number; activo: Flag; variantes_afectadas: number }
export interface CategoriaSelector {
  id: number; nombre: string; descripcion: string | null; id_categoria_padre: number | null
  categoria_padre: string | null; activo: Flag; total_productos: number; total_subcategorias: number
}

// 5.1 Variantes
export interface VarianteListItem {
  id: number; codigo_sku: string; codigo_barras: string | null; precio_compra: string; precio_venta: string
  stock_minimo: number | null; stock_maximo: number | null; activo: Flag
  atributos: string | null; total_presentaciones: number
}
export interface VarianteApi {
  id: number; id_producto: number; producto: string; codigo_sku: string; codigo_barras: string | null
  peso: string | null; id_unidad_medida: number | null; unidad: string | null
  precio_compra: string; precio_venta: string; imagen: string | null
  stock_minimo: number | null; stock_maximo: number | null; activo: Flag
}
export interface VarianteAtributo { id_atributo: number; atributo: string; id_atributo_valor: number; valor: string }
export interface VarianteCrearPayload extends VarianteBase {
  id_producto: number; atributos?: number[]; presentaciones?: PresentacionPayload[]
}
export type VarianteUpdatePayload = VarianteBase
export interface VarianteDetalle { variante: VarianteApi; atributos: VarianteAtributo[]; presentaciones: Presentacion[] }
export interface VarianteEstadoResponse { id: number; codigo_sku: string; activo: Flag }

// 5.2 Presentaciones
export interface Presentacion {
  id: number; id_variante: number; nombre: string; unidades_por_presentacion: number
  peso_bruto: string | null; largo: string | null; ancho: string | null; alto: string | null
}
export interface PresentacionCrearPayload extends PresentacionPayload { id_variante: number }

// 5.3 Lotes
export interface Lote {
  id: number; id_producto: number; codigo_lote: string; fecha_ingreso: string | null
  fecha_vencimiento: string | null; dias_para_vencer: number | null; stock_total: string | null
}
export interface LoteUpdatePayload { codigo_lote: string; fecha_ingreso: string; fecha_vencimiento?: string | null }
export interface LoteCrearPayload extends Omit<LoteUpdatePayload, 'fecha_ingreso'> {
  id_producto: number; fecha_ingreso?: string | null
}
export interface LoteStock { id: number; id_almacen: number; almacen: string; id_ubicacion: number | null; ubicacion: string | null; cantidad: string }
export interface LoteDetalle { lote: Lote; stock: LoteStock[] }

// 5.4 Stock
export interface StockParams { id_producto?: number; id_almacen?: number; limite?: number; offset?: number }
export interface StockItem {
  id: number; id_producto: number; producto: string; id_almacen: number; almacen: string
  id_ubicacion: number | null; ubicacion: string | null; id_lote: number | null; codigo_lote: string | null
  fecha_vencimiento: string | null; cantidad: string
}
export interface StockAjustePayload {
  id_producto: number; id_almacen: number; id_ubicacion?: number | null; id_lote?: number | null; cantidad: number
}
export interface StockActualizarPayload { cantidad: number }

// ---- 6. Catálogos ----
export interface Categoria extends CategoriaSelector { activo: Flag }
export interface CategoriaPayload { nombre: string; descripcion?: string | null; id_categoria_padre?: number | null; activo?: boolean }
export interface Marca { id: number; nombre: string }
export interface MarcaPayload { nombre: string }
export interface UnidadMedida { id: number; nombre: string; abreviatura: string; total_productos?: number }
export interface UnidadMedidaPayload { nombre: string; abreviatura: string }
export interface Atributo { id: number; nombre: string }
export interface AtributoPayload { nombre: string }
export interface AtributoValor { id: number; id_atributo: number; atributo?: string; valor: string; variantes_que_lo_usan?: number }
export interface AtributoValorPayload { id_atributo: number; valor: string }
export interface AtributoDetalle { atributo: Atributo; valores: AtributoValor[] }

// ---- 7. Maestros ----
export interface Proveedor {
  id: number; nombre: string; telefono: string | null; email: string | null; ruc: string | null
  direccion?: string | null; razon_social: string | null; contacto_nombre: string | null; activo: Flag; total_productos?: number
}
export type ProveedorPayload = Omit<Proveedor, 'id' | 'activo' | 'total_productos'> & { activo?: boolean }
export interface Almacen {
  id: number; nombre: string; direccion: string | null; id_responsable: number | null
  responsable: string | null; activo: Flag; total_ubicaciones?: number
}
export interface AlmacenPayload { nombre: string; direccion?: string | null; id_responsable?: number | null; activo?: boolean }
export interface Ubicacion { id: number; id_almacen: number; almacen?: string; codigo: string; descripcion: string | null; filas_de_stock?: number }
export interface UbicacionPayload { id_almacen: number; codigo: string; descripcion?: string | null }
export interface AlmacenDetalle { almacen: Almacen; ubicaciones: Ubicacion[] }

// ---- 8. Vistas de detalle: GET /{recurso}/{id}/detalle (entidad + conexiones) ----
// Los montos y cantidades decimales llegan como string ("120.00").
type Num = string | number
export interface PermisoPagina { id_pagina: number; pagina: string; ruta: string; puede_ver: Flag; puede_crear: Flag; puede_editar: Flag; puede_eliminar: Flag }
export interface CompraFila { id: number; fecha_compra: string; tipo_comprobante?: string; numero_comprobante: string; id_proveedor?: number; proveedor?: string; id_almacen?: number; almacen?: string; total: Num }
export interface SalidaFila { id: number; fecha_salida: string; motivo: string; destino: string | null; id_almacen?: number; almacen?: string; id_usuario?: number; usuario?: string }
export interface ProductoResumenFila { id: number; nombre: string; nombre_sku?: string | null; id_categoria?: number; categoria?: string; id_marca?: number | null; marca?: string | null; unidad?: string; stock_actual: Num; stock_minimo?: Num; valor_costo?: Num }

export interface UsuarioDetalleCompleto { usuario: UsuarioApi; permisos: PermisoPagina[]; almacenes: Pick<Almacen, 'id' | 'nombre' | 'direccion' | 'activo'>[]; compras: CompraFila[]; salidas: SalidaFila[] }
export interface RolDetalleCompleto { rol: { id: number; nombre: string }; permisos: PermisoPagina[]; usuarios: Pick<UsuarioApi, 'id' | 'nombres' | 'apellidos' | 'dni' | 'email' | 'telefono'>[] }
export interface PaginaDetalle { pagina: Pagina; roles: { id_rol: number; rol: string; puede_ver: Flag; puede_crear: Flag; puede_editar: Flag; puede_eliminar: Flag; usuarios: number }[] }
export interface CategoriaDetalle { categoria: Pick<Categoria, 'id' | 'nombre' | 'descripcion' | 'activo' | 'id_categoria_padre' | 'categoria_padre'>; subcategorias: { id: number; nombre: string; activo: Flag; total_productos: number }[]; productos: ProductoResumenFila[] }
export interface MarcaDetalle { marca: Marca; productos: ProductoResumenFila[] }
export interface UnidadMedidaDetalle { unidad: UnidadMedida; productos: ProductoResumenFila[]; variantes: { id: number; codigo_sku: string; id_producto: number; producto: string; peso: Num | null; activo: Flag }[] }
export interface AtributoDetalleCompleto { atributo: Atributo; valores: { id: number; valor: string; variantes: number }[] }
export interface AtributoValorDetalle { valor: AtributoValor; variantes: { id: number; codigo_sku: string; id_producto: number; producto: string; precio_venta: Num; activo: Flag }[] }
export interface ProveedorDetalle { proveedor: Proveedor & { total_comprado: Num }; productos: { id_producto: number; producto: string; categoria: string; codigo_proveedor: string | null; precio_referencial: Num | null }[]; compras: CompraFila[] }
export interface AlmacenDetalleCompleto {
  almacen: Almacen; ubicaciones: { id: number; codigo: string; descripcion: string | null; productos: number; unidades: Num }[]
  stock: { id_producto: number; producto: string; categoria: string; unidad: string; unidades: Num; valor_costo: Num }[]
  compras: CompraFila[]; salidas: SalidaFila[]
}
export interface UbicacionDetalle { ubicacion: Ubicacion; stock: { id: number; id_producto: number; producto: string; id_lote: number | null; codigo_lote: string | null; fecha_vencimiento: string | null; cantidad: Num }[] }
export interface LoteDetalleCompleto {
  lote: { id: number; codigo_lote: string; fecha_ingreso: string; fecha_vencimiento: string | null; dias_para_vencer: number | null; id_producto: number; producto: string; id_compra: number | null; numero_comprobante: string | null; id_proveedor: number | null; proveedor: string | null }
  stock: LoteStock[]
}
// GET /productos/{id}/movimientos (paginado)
export interface MovimientoProducto { tipo: 'ENTRADA' | 'SALIDA'; id_documento: number; fecha: string; referencia: string; tercero: string | null; id_almacen: number; almacen: string; cantidad: Num; precio_unitario: Num | null }

// ---- 9. Reportes (página REPORTES) ----
export interface RangoFechas { desde?: string; hasta?: string }   // YYYY-MM-DD
export interface Agregado<T, K> { data: T[]; totales: K }
export interface ReporteResumen {
  total_productos: number; total_variantes: number; variantes_activas: number; almacenes_activos: number; proveedores_activos: number
  unidades_en_stock: Num; valor_costo: Num; valor_venta: Num; productos_stock_bajo: number; productos_sin_stock: number
  lotes_por_vencer_30: number; lotes_vencidos: number; compras_mes: number; monto_compras_mes: Num; salidas_mes: number
}
export interface StockBajoParams extends ListarParams { id_categoria?: number }
export interface StockBajoFila {
  id_producto: number; producto: string; nombre_sku: string | null; id_categoria: number; categoria: string; id_marca: number | null; marca: string | null
  unidad: string; stock_actual: Num; stock_minimo: Num; stock_maximo: Num | null; faltante: Num; sugerido_reponer: Num; costo_reposicion: Num
}
export interface LotesVencimientoParams { dias?: number; estado?: 'por_vencer' | 'vencidos' | 'todos'; id_almacen?: number; limite?: number; offset?: number }
export interface LoteVencimientoFila {
  id_lote: number; codigo_lote: string; id_producto: number; producto: string; categoria: string; fecha_ingreso: string
  fecha_vencimiento: string; dias_para_vencer: number; stock: Num; valor_costo: Num; estado: 'VENCIDO' | 'CRITICO' | 'POR VENCER'
}
export interface ValorizacionParams { agrupar?: 'almacen' | 'categoria' | 'marca' }
export interface ValorizacionFila { id: number | null; nombre: string; productos: number; unidades: Num; valor_costo: Num; valor_venta: Num; margen: Num; porcentaje: Num | null }
export type ValorizacionResponse = Agregado<ValorizacionFila, Omit<ValorizacionFila, 'id' | 'nombre' | 'porcentaje'>>
export interface MovimientosParams extends RangoFechas { id_almacen?: number }
export interface MovimientoMesFila { mes: string; compras: Num; monto_compras: Num; unidades_entrada: Num; salidas: Num; unidades_salida: Num; variacion: Num }
export type MovimientosResponse = Agregado<MovimientoMesFila, Omit<MovimientoMesFila, 'mes'>>
export interface RotacionParams extends RangoFechas { orden?: 'mas' | 'menos'; id_categoria?: number; limite?: number; offset?: number }
export interface RotacionFila {
  id_producto: number; producto: string; id_categoria: number; categoria: string; unidad: string; stock_actual: Num
  unidades_entrada: Num; unidades_salida: Num; num_salidas: number; ultima_salida: string | null; consumo_diario: Num; dias_cobertura: Num | null
}
export interface ComprasProveedorFila {
  id_proveedor: number; proveedor: string; ruc: string | null; num_compras: number; total_comprado: Num
  ticket_promedio: Num; ultima_compra: string; productos_distintos: number
}
// GET /reportes/compras/{id} y /reportes/salidas/{id}
export interface CompraDocumento {
  compra: { id: number; id_proveedor: number; proveedor: string; proveedor_ruc: string | null; id_usuario: number; usuario: string; id_almacen: number; almacen: string; tipo_comprobante: string; numero_comprobante: string; fecha_compra: string; subtotal: Num; igv: Num; total: Num; observaciones: string | null }
  detalle: { id: number; id_producto: number; producto: string; unidad: string; cantidad: Num; precio_unitario: Num; subtotal: Num; id_lote: number | null; codigo_lote: string | null; fecha_vencimiento: string | null }[]
}
export interface SalidaDocumento {
  salida: { id: number; id_usuario: number; usuario: string; id_almacen: number; almacen: string; id_motivo_salida: number; motivo: string; id_cliente: number | null; cliente: string; destino: string | null; fecha_salida: string; observaciones: string | null }
  detalle: { id: number; id_producto: number; producto: string; unidad: string; cantidad: Num }[]
}
