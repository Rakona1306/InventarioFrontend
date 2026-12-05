import * as Yup from 'yup'

// Reglas tomadas de las validaciones de los controllers del backend.
// Los inputs vacíos llegan como '' → se convierten a null para los campos opcionales.
const num = () => Yup.number().transform((v, o) => (o === '' || o === null ? null : v)).typeError('Debe ser un número')
const req = (max: number) => Yup.string().trim().required('Campo obligatorio').max(max, `Máximo ${max} caracteres`)
const opt = (max: number) => Yup.string().nullable().max(max, `Máximo ${max} caracteres`)
const idReq = () => num().required('Seleccione una opción')
const idOpt = () => num().nullable()
const medida = () => num().nullable().min(0, 'No puede ser negativo')

export const PaginaSchema = Yup.object({ nombre: req(100), ruta: req(255) })

export const CategoriaSchema = Yup.object({ nombre: req(100), descripcion: Yup.string().nullable(), id_categoria_padre: idOpt() })
export const NombreSchema = Yup.object({ nombre: req(100) })
export const UnidadMedidaSchema = Yup.object({ nombre: req(50), abreviatura: req(10) })
export const AtributoValorSchema = Yup.object({ id_atributo: idReq(), valor: req(100) })

export const ProveedorSchema = Yup.object({
  nombre: req(150),
  email: Yup.string().nullable().email('Email inválido'),
  ruc: Yup.string().nullable().matches(/^\d{11}$/, { message: 'El RUC tiene 11 dígitos', excludeEmptyString: true }),
  telefono: opt(20),
})
export const AlmacenSchema = Yup.object({ nombre: req(100), id_responsable: idOpt() })
export const UbicacionSchema = Yup.object({ id_almacen: idReq(), codigo: req(50) })

export const ProductoSchema = Yup.object({
  nombre: req(150),
  nombre_sku: opt(100),
  id_categoria: idReq(),
  id_marca: idOpt(),
  id_unidad_medida: idReq(),
})
// Alta: cabecera + la primera variante (las demás se agregan desde el detalle)
export const ProductoCrearSchema = ProductoSchema.shape({
  codigo_sku: req(60),
  precio_compra: num().required('Campo obligatorio').min(0, 'No puede ser negativo'),
  precio_venta: num().required('Campo obligatorio').min(0, 'No puede ser negativo'),
})

export const VarianteSchema = Yup.object({
  codigo_sku: req(60),
  precio_compra: num().required('Campo obligatorio').min(0, 'No puede ser negativo'),
  precio_venta: num().required('Campo obligatorio').min(0, 'No puede ser negativo'),
  peso: medida(),
  stock_minimo: medida().integer('Debe ser entero'),
  stock_maximo: medida().integer('Debe ser entero')
    .test('max>=min', 'Debe ser mayor o igual al stock mínimo', function (v) {
      const min = this.parent.stock_minimo
      return v == null || min == null || min === '' || v >= min
    }),
})

export const PresentacionSchema = Yup.object({
  nombre: req(100),
  unidades_por_presentacion: num().nullable().integer('Debe ser entero').min(1, 'Mínimo 1'),
  peso_bruto: medida(), largo: medida(), ancho: medida(), alto: medida(),
})

export const LoteSchema = Yup.object({
  codigo_lote: req(50),
  fecha_ingreso: Yup.string().nullable(),
  fecha_vencimiento: Yup.string().nullable()
    .test('venc>=ingreso', 'No puede ser anterior al ingreso', function (v) {
      return !v || !this.parent.fecha_ingreso || v >= this.parent.fecha_ingreso
    }),
})
export const LoteEditarSchema = LoteSchema.shape({ fecha_ingreso: Yup.string().required('Campo obligatorio') })

export const ProductoProveedorSchema = Yup.object({
  id_proveedor: idReq(),
  precio_referencial: medida(),
  codigo_proveedor: opt(50),
})

export const StockAjusteSchema = Yup.object({
  id_producto: idReq(),
  id_almacen: idReq(),
  cantidad: num().required('Campo obligatorio').notOneOf([0], 'Debe ser distinta de 0'),
})
export const StockEditarSchema = Yup.object({
  cantidad: num().required('Campo obligatorio').min(0, 'No puede ser negativa'),
})

export const CambiarContraseniaSchema = Yup.object({
  password: Yup.string().required('Campo obligatorio').min(8, 'Mínimo 8 caracteres'),
})

export const RegisterSchema = Yup.object({
  nombres: req(100),
  apellidos: req(100),
  edad: num().nullable().integer('Debe ser entero').min(18, 'La edad mínima es 18'),
  celular: opt(20),
  dni: req(15),
  email: Yup.string().required('Campo obligatorio').email('Email inválido').max(150),
  password: Yup.string().required('Campo obligatorio').min(8, 'Mínimo 8 caracteres'),
  password_confirmation: Yup.string().required('Campo obligatorio').oneOf([Yup.ref('password')], 'Las contraseñas no coinciden'),
})

// ---- Filtros de reportes (mismas reglas que ReporteController) ----
const fechaOpt = () => Yup.string().nullable().matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'Fecha inválida', excludeEmptyString: true })
export const ReporteRangoSchema = Yup.object({
  desde: fechaOpt(),
  hasta: fechaOpt().test('hasta>=desde', 'Debe ser igual o posterior a "desde"', function (v) {
    return !v || !this.parent.desde || v >= this.parent.desde
  }),
})
export const ReporteLotesSchema = Yup.object({
  dias: num().nullable().integer('Debe ser entero').min(0, 'No puede ser negativo').max(3650, 'Máximo 3650 días'),
})
export const ReporteBuscarSchema = Yup.object({ buscar: opt(100) })
export const ReporteSinFiltrosSchema = Yup.object({})
