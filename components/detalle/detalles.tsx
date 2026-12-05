'use client'

import { Columna, rutas } from "../tabla/Tabla"
import { DetalleConfig } from "./DetalleRecurso"

// Una ficha por entidad: campos propios + cada conexión como tabla enlazada a su propia ficha.
const col = (label: string, key: string, extra: Partial<Columna> = {}): Columna => ({ label, key, ...extra })
const num = (label: string, key: string) => col(label, key, { tipo: 'num' })
const moneda = (label: string, key: string) => col(label, key, { tipo: 'moneda' })
const fecha = (label: string, key: string) => col(label, key, { tipo: 'fecha' })
const siNo = (label: string, key: string) => col(label, key, { tipo: 'siNo' })

const permisos: Columna[] = [
  col('Página', 'pagina', { href: (f) => rutas.pagina(f.id_pagina) }), col('Ruta', 'ruta'),
  siNo('Ver', 'puede_ver'), siNo('Crear', 'puede_crear'), siNo('Editar', 'puede_editar'), siNo('Eliminar', 'puede_eliminar'),
]
const productoCols: Columna[] = [
  col('Producto', 'nombre', { href: (f) => rutas.producto(f.id) }), col('SKU', 'nombre_sku'),
  num('Stock', 'stock_actual'), num('Stock mín.', 'stock_minimo'), moneda('Valor costo', 'valor_costo'),
]
const compraCols: Columna[] = [
  fecha('Fecha', 'fecha_compra'), col('Comprobante', 'numero_comprobante', { href: (f) => rutas.compra(f.id) }),
  col('Proveedor', 'proveedor', { href: (f) => rutas.proveedor(f.id_proveedor) }),
  col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }), moneda('Total', 'total'),
]
const salidaCols: Columna[] = [
  fecha('Fecha', 'fecha_salida'), col('Motivo', 'motivo', { href: (f) => rutas.salida(f.id) }), col('Destino', 'destino'),
  col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }),
  col('Usuario', 'usuario', { href: (f) => rutas.usuario(f.id_usuario) }),
]

export const detalles: Record<string, DetalleConfig> = {
  usuario: {
    tipo: 'Usuario', url: (id) => `/usuarios/${id}/detalle`, entidad: 'usuario',
    titulo: (e) => `${e.nombres} ${e.apellidos}`, volver: { href: '/dashboard/usuarios', label: 'Usuarios' },
    campos: [col('DNI', 'dni'), col('Email', 'email'), col('Teléfono', 'telefono'), num('Edad', 'edad'),
      col('Rol', 'rol', { href: (e) => rutas.rol(e.id_role) })],
    secciones: [
      { titulo: 'Permisos (heredados del rol)', key: 'permisos', columnas: permisos },
      { titulo: 'Almacenes a cargo', key: 'almacenes', verHref: (f) => rutas.almacen(f.id),
        columnas: [col('Almacén', 'nombre', { href: (f) => rutas.almacen(f.id) }), col('Dirección', 'direccion'), siNo('Activo', 'activo')] },
      { titulo: 'Compras registradas (últimas 50)', key: 'compras', columnas: compraCols, verHref: (f) => rutas.compra(f.id) },
      { titulo: 'Salidas registradas (últimas 50)', key: 'salidas', columnas: salidaCols.filter((c) => c.key !== 'usuario'), verHref: (f) => rutas.salida(f.id) },
    ],
  },
  rol: {
    tipo: 'Rol', url: (id) => `/roles/${id}/detalle`, entidad: 'rol',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/roles', label: 'Roles' },
    campos: [num('ID', 'id')],
    secciones: [
      { titulo: 'Permisos por página', key: 'permisos', columnas: permisos },
      { titulo: 'Usuarios con este rol', key: 'usuarios', verHref: (f) => rutas.usuario(f.id),
        columnas: [col('Nombres', 'nombres', { href: (f) => rutas.usuario(f.id) }), col('Apellidos', 'apellidos'), col('DNI', 'dni'), col('Email', 'email'), col('Teléfono', 'telefono')] },
    ],
  },
  pagina: {
    tipo: 'Página', url: (id) => `/paginas/${id}/detalle`, entidad: 'pagina',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/paginas', label: 'Páginas' },
    campos: [num('ID', 'id'), col('Ruta', 'ruta')],
    secciones: [
      { titulo: 'Roles con acceso', key: 'roles', verHref: (f) => rutas.rol(f.id_rol),
        columnas: [col('Rol', 'rol', { href: (f) => rutas.rol(f.id_rol) }), siNo('Ver', 'puede_ver'), siNo('Crear', 'puede_crear'),
          siNo('Editar', 'puede_editar'), siNo('Eliminar', 'puede_eliminar'), num('Usuarios', 'usuarios')] },
    ],
  },
  categoria: {
    tipo: 'Categoría', url: (id) => `/categorias/${id}/detalle`, entidad: 'categoria',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/categorias', label: 'Categorías' },
    campos: [col('Categoría padre', 'categoria_padre', { href: (e) => rutas.categoria(e.id_categoria_padre) }),
      siNo('Activa', 'activo'), col('Descripción', 'descripcion')],
    secciones: [
      { titulo: 'Subcategorías', key: 'subcategorias', verHref: (f) => rutas.categoria(f.id),
        columnas: [col('Nombre', 'nombre', { href: (f) => rutas.categoria(f.id) }), num('Productos', 'total_productos'), siNo('Activa', 'activo')] },
      { titulo: 'Productos', key: 'productos', verHref: (f) => rutas.producto(f.id),
        columnas: [...productoCols.slice(0, 2), col('Marca', 'marca', { href: (f) => rutas.marca(f.id_marca) }), ...productoCols.slice(2)] },
    ],
  },
  marca: {
    tipo: 'Marca', url: (id) => `/marcas/${id}/detalle`, entidad: 'marca',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/marcas', label: 'Marcas' },
    campos: [num('ID', 'id')],
    secciones: [
      { titulo: 'Productos', key: 'productos', verHref: (f) => rutas.producto(f.id),
        columnas: [...productoCols.slice(0, 2), col('Categoría', 'categoria', { href: (f) => rutas.categoria(f.id_categoria) }), ...productoCols.slice(2)] },
    ],
  },
  unidad: {
    tipo: 'Unidad de medida', url: (id) => `/unidades-medida/${id}/detalle`, entidad: 'unidad',
    titulo: (e) => `${e.nombre} (${e.abreviatura})`, volver: { href: '/dashboard/unidades-medida', label: 'Unidades' },
    campos: [col('Abreviatura', 'abreviatura')],
    secciones: [
      { titulo: 'Productos', key: 'productos', verHref: (f) => rutas.producto(f.id),
        columnas: [col('Producto', 'nombre', { href: (f) => rutas.producto(f.id) }),
          col('Categoría', 'categoria', { href: (f) => rutas.categoria(f.id_categoria) }),
          col('Marca', 'marca', { href: (f) => rutas.marca(f.id_marca) }), num('Stock', 'stock_actual')] },
      { titulo: 'Variantes', key: 'variantes', verHref: (f) => rutas.variante(f.id),
        columnas: [col('SKU', 'codigo_sku', { href: (f) => rutas.variante(f.id) }),
          col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), num('Peso', 'peso'), siNo('Activa', 'activo')] },
    ],
  },
  atributo: {
    tipo: 'Atributo', url: (id) => `/atributos/${id}/detalle`, entidad: 'atributo',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/atributos', label: 'Atributos' },
    campos: [num('ID', 'id')],
    secciones: [
      { titulo: 'Valores', key: 'valores', verHref: (f) => rutas.atributoValor(f.id),
        columnas: [col('Valor', 'valor', { href: (f) => rutas.atributoValor(f.id) }), num('Variantes que lo usan', 'variantes')] },
    ],
  },
  atributoValor: {
    tipo: 'Valor de atributo', url: (id) => `/atributo-valores/${id}/detalle`, entidad: 'valor',
    titulo: (e) => `${e.atributo}: ${e.valor}`, volver: { href: '/dashboard/atributo-valores', label: 'Valores' },
    campos: [col('Atributo', 'atributo', { href: (e) => rutas.atributo(e.id_atributo) }), col('Valor', 'valor')],
    secciones: [
      { titulo: 'Variantes con este valor', key: 'variantes', verHref: (f) => rutas.variante(f.id),
        columnas: [col('SKU', 'codigo_sku', { href: (f) => rutas.variante(f.id) }),
          col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), moneda('P. venta', 'precio_venta'), siNo('Activa', 'activo')] },
    ],
  },
  proveedor: {
    tipo: 'Proveedor', url: (id) => `/proveedores/${id}/detalle`, entidad: 'proveedor',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/proveedores', label: 'Proveedores' },
    campos: [col('RUC', 'ruc'), col('Razón social', 'razon_social'), col('Contacto', 'contacto_nombre'), col('Teléfono', 'telefono'),
      col('Email', 'email'), col('Dirección', 'direccion'), siNo('Activo', 'activo'), moneda('Total comprado', 'total_comprado')],
    secciones: [
      { titulo: 'Productos que suministra', key: 'productos', verHref: (f) => rutas.producto(f.id_producto),
        columnas: [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('Categoría', 'categoria'),
          col('Código proveedor', 'codigo_proveedor'), moneda('Precio ref.', 'precio_referencial')] },
      { titulo: 'Compras (últimas 50)', key: 'compras', columnas: compraCols.filter((c) => c.key !== 'proveedor'), verHref: (f) => rutas.compra(f.id) },
    ],
  },
  almacen: {
    tipo: 'Almacén', url: (id) => `/almacenes/${id}/detalle`, entidad: 'almacen',
    titulo: (e) => e.nombre, volver: { href: '/dashboard/almacenes', label: 'Almacenes' },
    campos: [col('Dirección', 'direccion'), col('Responsable', 'responsable', { href: (e) => rutas.usuario(e.id_responsable) }), siNo('Activo', 'activo')],
    secciones: [
      { titulo: 'Ubicaciones', key: 'ubicaciones', verHref: (f) => rutas.ubicacion(f.id),
        columnas: [col('Código', 'codigo', { href: (f) => rutas.ubicacion(f.id) }), col('Descripción', 'descripcion'), num('Productos', 'productos'), num('Unidades', 'unidades')] },
      { titulo: 'Stock por producto', key: 'stock', verHref: (f) => rutas.producto(f.id_producto),
        columnas: [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('Categoría', 'categoria'),
          col('Unidad', 'unidad'), num('Unidades', 'unidades'), moneda('Valor costo', 'valor_costo')] },
      { titulo: 'Compras recibidas (últimas 50)', key: 'compras', columnas: compraCols.filter((c) => c.key !== 'almacen'), verHref: (f) => rutas.compra(f.id) },
      { titulo: 'Salidas despachadas (últimas 50)', key: 'salidas', columnas: salidaCols.filter((c) => c.key !== 'almacen'), verHref: (f) => rutas.salida(f.id) },
    ],
  },
  ubicacion: {
    tipo: 'Ubicación', url: (id) => `/ubicaciones/${id}/detalle`, entidad: 'ubicacion',
    titulo: (e) => e.codigo, volver: { href: '/dashboard/ubicaciones', label: 'Ubicaciones' },
    campos: [col('Almacén', 'almacen', { href: (e) => rutas.almacen(e.id_almacen) }), col('Descripción', 'descripcion')],
    secciones: [
      { titulo: 'Stock en la ubicación', key: 'stock', verHref: (f) => rutas.producto(f.id_producto),
        columnas: [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }),
          col('Lote', 'codigo_lote', { href: (f) => rutas.lote(f.id_lote) }), fecha('Vencimiento', 'fecha_vencimiento'), num('Cantidad', 'cantidad')] },
    ],
  },
  variante: {
    tipo: 'Variante', url: (id) => `/variantes/${id}`, entidad: 'variante',
    titulo: (e) => e.codigo_sku, volver: { href: '/dashboard/productos', label: 'Productos' },
    campos: [col('Producto', 'producto', { href: (e) => rutas.producto(e.id_producto) }), col('Código de barras', 'codigo_barras'),
      moneda('Precio compra', 'precio_compra'), moneda('Precio venta', 'precio_venta'), num('Stock mínimo', 'stock_minimo'),
      num('Stock máximo', 'stock_maximo'), num('Peso', 'peso'), col('Unidad', 'unidad', { href: (e) => rutas.unidad(e.id_unidad_medida) }),
      siNo('Activa', 'activo'), col('Imagen', 'imagen')],
    secciones: [
      { titulo: 'Atributos', key: 'atributos', verHref: (f) => rutas.atributoValor(f.id_atributo_valor),
        columnas: [col('Atributo', 'atributo', { href: (f) => rutas.atributo(f.id_atributo) }),
          col('Valor', 'valor', { href: (f) => rutas.atributoValor(f.id_atributo_valor) })] },
      { titulo: 'Presentaciones', key: 'presentaciones',
        columnas: [col('Nombre', 'nombre'), num('Unidades', 'unidades_por_presentacion'), num('Peso bruto', 'peso_bruto'),
          num('Largo', 'largo'), num('Ancho', 'ancho'), num('Alto', 'alto')] },
    ],
  },
  lote: {
    tipo: 'Lote', url: (id) => `/lotes/${id}/detalle`, entidad: 'lote',
    titulo: (e) => e.codigo_lote, volver: { href: '/dashboard/reportes/lotes-vencimiento', label: 'Lotes por vencer' },
    campos: [col('Producto', 'producto', { href: (e) => rutas.producto(e.id_producto) }), fecha('Ingreso', 'fecha_ingreso'),
      fecha('Vencimiento', 'fecha_vencimiento'), num('Días para vencer', 'dias_para_vencer'),
      col('Compra de origen', 'numero_comprobante', { href: (e) => rutas.compra(e.id_compra) }),
      col('Proveedor', 'proveedor', { href: (e) => rutas.proveedor(e.id_proveedor) })],
    secciones: [
      { titulo: 'Stock del lote', key: 'stock', verHref: (f) => rutas.almacen(f.id_almacen),
        columnas: [col('Almacén', 'almacen', { href: (f) => rutas.almacen(f.id_almacen) }),
          col('Ubicación', 'ubicacion', { href: (f) => rutas.ubicacion(f.id_ubicacion) }), num('Cantidad', 'cantidad')] },
    ],
  },
  compra: {
    tipo: 'Compra', url: (id) => `/reportes/compras/${id}`, entidad: 'compra',
    titulo: (e) => `${e.tipo_comprobante} ${e.numero_comprobante}`, volver: { href: '/dashboard/reportes/compras-proveedor', label: 'Compras por proveedor' },
    campos: [fecha('Fecha', 'fecha_compra'), col('Proveedor', 'proveedor', { href: (e) => rutas.proveedor(e.id_proveedor) }),
      col('RUC', 'proveedor_ruc'), col('Almacén', 'almacen', { href: (e) => rutas.almacen(e.id_almacen) }),
      col('Registrado por', 'usuario', { href: (e) => rutas.usuario(e.id_usuario) }),
      moneda('Subtotal', 'subtotal'), moneda('IGV', 'igv'), moneda('Total', 'total'), col('Observaciones', 'observaciones')],
    secciones: [
      { titulo: 'Detalle', key: 'detalle', verHref: (f) => rutas.producto(f.id_producto),
        columnas: [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('Unidad', 'unidad'),
          num('Cantidad', 'cantidad'), moneda('P. unitario', 'precio_unitario'), moneda('Subtotal', 'subtotal'),
          col('Lote', 'codigo_lote', { href: (f) => rutas.lote(f.id_lote) }), fecha('Vencimiento', 'fecha_vencimiento')] },
    ],
  },
  salida: {
    tipo: 'Salida', url: (id) => `/reportes/salidas/${id}`, entidad: 'salida',
    titulo: (e) => `Salida #${e.id}`, volver: { href: '/dashboard/reportes/movimientos', label: 'Movimientos' },
    campos: [fecha('Fecha', 'fecha_salida'), col('Motivo', 'motivo'), col('Almacén', 'almacen', { href: (e) => rutas.almacen(e.id_almacen) }),
      col('Cliente', 'cliente'), col('Destino', 'destino'), col('Registrado por', 'usuario', { href: (e) => rutas.usuario(e.id_usuario) }),
      col('Observaciones', 'observaciones')],
    secciones: [
      { titulo: 'Detalle', key: 'detalle', verHref: (f) => rutas.producto(f.id_producto),
        columnas: [col('Producto', 'producto', { href: (f) => rutas.producto(f.id_producto) }), col('Unidad', 'unidad'), num('Cantidad', 'cantidad')] },
    ],
  },
}
