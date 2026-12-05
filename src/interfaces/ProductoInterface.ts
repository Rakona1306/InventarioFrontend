// Tipos de la API de Productos (GET /productos y GET /productos/{id}).
// Los campos decimales llegan como string desde el backend ("4.50", "120.000").

export interface ProductoListItem {
  id: number;
  nombre: string;
  nombre_sku: string | null;
  requiere_vencimiento: number;
  id_categoria: number;
  categoria: string | null;
  id_marca: number | null;
  marca: string | null;
  unidad: string | null;
  total_variantes: number;
  variantes_activas: number;
  precio_venta_min: string | null;
  precio_venta_max: string | null;
  stock_total: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductosResponse {
  data: ProductoListItem[];
  total: number;
}

// Filtros y orden aceptados por GET /productos
export type ProductoOrden =
  | 'nombre' | 'sku' | 'categoria' | 'marca'
  | 'stock' | 'precio' | 'creado' | 'actualizado';
export type ProductoDireccion = 'asc' | 'desc';

export interface ProductoFiltros {
  buscar?: string;
  id_categoria?: string;
  orden?: ProductoOrden;
  direccion?: ProductoDireccion;
  page?: string;
}

// ---- Detalle: GET /productos/{id} ----

export interface ProductoCabecera {
  id: number;
  nombre: string;
  descripcion: string | null;
  requiere_vencimiento: number;
  nombre_sku: string | null;
  id_categoria: number;
  categoria: string | null;
  id_marca: number | null;
  marca: string | null;
  id_unidad_medida: number;
  unidad_medida: string | null;
  abreviatura: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductoProveedor {
  id: number;
  id_producto?: number;
  id_proveedor: number;
  proveedor: string;
  ruc: string | null;
  activo?: number;
  precio_referencial: string | null;
  codigo_proveedor: string | null;
}

export interface ProductoVariante {
  id: number;
  codigo_sku: string;
  codigo_barras: string | null;
  peso: string | null;
  id_unidad_medida: number;
  unidad: string | null;
  precio_compra: string;
  precio_venta: string;
  imagen: string | null;
  stock_minimo: number | null;
  stock_maximo: number | null;
  activo: number;
}

export interface ProductoAtributo {
  id_variante: number;
  codigo_sku: string;
  id_atributo: number;
  atributo: string;
  id_atributo_valor: number;
  valor: string;
}

export interface ProductoPresentacion {
  id: number;
  id_variante: number;
  codigo_sku: string;
  nombre: string;
  unidades_por_presentacion: number;
  peso_bruto: string | null;
  largo: string | null;
  ancho: string | null;
  alto: string | null;
}

export interface ProductoStock {
  id: number;
  id_almacen: number;
  almacen: string | null;
  id_ubicacion: number | null;
  ubicacion: string | null;
  id_lote: number | null;
  codigo_lote: string | null;
  fecha_ingreso: string | null;
  fecha_vencimiento: string | null;
  cantidad: string;
}

export interface ProductoDetalleResponse {
  producto: ProductoCabecera;
  proveedores: ProductoProveedor[];
  variantes: ProductoVariante[];
  atributos: ProductoAtributo[];
  presentaciones: ProductoPresentacion[];
  stock: ProductoStock[];
}
